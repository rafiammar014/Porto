/**
 * Smoke test runtime — memverifikasi halaman dirender tanpa error,
 * interaksi modal/filter berfungsi, dan tidak ada console error.
 */
import { chromium } from 'playwright-core'
import { projects, profile } from '../src/data/portfolioData.js'

const URL = process.env.TEST_URL || 'http://127.0.0.1:5173/'
const results = []
const errors = []

const TOTAL_PROJECTS = projects.length
const MOBILE_COUNT = projects.filter((p) => p.category === 'mobile').length

function check(name, pass, detail = '') {
  results.push({ name, pass, detail })
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`)
}

const browser = await chromium.launch()
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  permissions: ['clipboard-read', 'clipboard-write'],
})
const page = await context.newPage()

page.on('console', (m) => {
  if (m.type() === 'error') errors.push(`console: ${m.text()}`)
})
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))

await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(2500)

// ---------- Hero ----------
check('Judul hero tampil', (await page.locator('#home h1').count()) > 0)
check(
  'Badge status Mint tampil',
  (await page.getByText(profile.availability.status).count()) > 0,
)
check(
  'CTA Amber "Hubungi Saya" ada',
  (await page.getByRole('button', { name: /Hubungi Saya/i }).count()) > 0,
)
check('Canvas langit malam ada', (await page.locator('canvas').count()) > 0)

// ---------- Section ----------
for (const id of ['about', 'projects', 'experience', 'contact']) {
  check(`Section #${id} ada`, (await page.locator(`#${id}`).count()) > 0)
}

// ---------- Filter proyek ----------
// Catatan: AnimatePresence (mode="popLayout") mempertahankan kartu yang sedang
// keluar di DOM selama animasi (opacity menuju 0). Jadi kita hitung hanya
// kartu yang benar-benar terlihat — opacity di atas ambang kecil.
const VISIBLE_OPACITY = 0.05

const countVisibleCards = () =>
  page
    .locator('#projects article')
    .evaluateAll((els, threshold) =>
      els.filter((el) => {
        const style = window.getComputedStyle(el)
        return (
          Number(style.opacity) > threshold &&
          style.visibility !== 'hidden' &&
          style.display !== 'none'
        )
      }).length,
    VISIBLE_OPACITY,
    )

const allCards = await countVisibleCards()
check(
  `Grid proyek menampilkan ${TOTAL_PROJECTS} kartu`,
  allCards === TOTAL_PROJECTS,
  `ditemukan ${allCards}`,
)

await page.getByRole('tab', { name: /Mobile App/i }).click()
await page.waitForTimeout(1600)
const mobileCards = await countVisibleCards()
check(
  `Filter Mobile App → ${MOBILE_COUNT} kartu`,
  mobileCards === MOBILE_COUNT,
  `ditemukan ${mobileCards}`,
)

await page.getByRole('tab', { name: /Semua/i }).click()
await page.waitForTimeout(1600)
const backCards = await countVisibleCards()
check(
  `Filter Semua → kembali ${TOTAL_PROJECTS} kartu`,
  backCards === TOTAL_PROJECTS,
  `ditemukan ${backCards}`,
)

// ---------- Modal proyek ----------
await page.locator('#projects article').first().getByText('Lihat Detail').click()
await page.waitForTimeout(800)
check('Modal proyek terbuka', (await page.getByRole('dialog').count()) > 0)
check(
  'Modal berisi bagian Tantangan',
  (await page.getByText('Tantangan').count()) > 0,
)
await page.keyboard.press('Escape')
await page.waitForTimeout(600)
check('Modal proyek tertutup via ESC', (await page.getByRole('dialog').count()) === 0)

// ---------- Modal CV ----------
await page.getByRole('button', { name: /Pratinjau CV/i }).first().click()
await page.waitForTimeout(800)
check('Modal CV terbuka', (await page.getByRole('dialog').count()) > 0)
check('#cv-print-root ada', (await page.locator('#cv-print-root').count()) > 0)
check(
  'CV berisi bagian Pengalaman Kerja',
  (await page.getByText('Pengalaman Kerja').count()) > 0,
)
await page.keyboard.press('Escape')
await page.waitForTimeout(600)

// ---------- Copy email ----------
await page.locator('#contact').scrollIntoViewIfNeeded()
await page.waitForTimeout(600)
await page.getByRole('button', { name: /Salin Email/i }).click()
await page.waitForTimeout(700)
check(
  'Toast Emerald Mint muncul',
  (await page.getByText('Email berhasil disalin').count()) > 0,
)

const clip = await page.evaluate(() =>
  navigator.clipboard.readText().catch(() => ''),
)
check('Email tersalin ke clipboard', clip.includes('@'), clip)

// ---------- Scroll spy ----------
await page.evaluate(() => window.scrollTo(0, 0))
await page.waitForTimeout(1200)
const navActive = await page
  .locator('nav button', { hasText: 'Beranda' })
  .first()
  .evaluate((el) => el.className)
check('Scroll spy aktif di Beranda', navActive.includes('text-cyan-light'), navActive)

// ---------- Mode switcher latar ----------
const switcher = page.getByRole('button', { name: /Beralih ke latar/i }).first()
check('Tombol mode switcher ada', (await switcher.count()) > 0)

if ((await switcher.count()) > 0) {
  const labelBefore = await switcher.getAttribute('aria-label')
  await switcher.click()
  await page.waitForTimeout(1200)
  const labelAfter = await switcher.getAttribute('aria-label')
  check(
    'Mode switcher mengganti label',
    labelBefore !== labelAfter,
    `${labelBefore} → ${labelAfter}`,
  )
  const stored = await page.evaluate(() =>
    window.localStorage.getItem('porto-bg-mode'),
  )
  check('Mode tersimpan di localStorage', stored === 'wallpaper', String(stored))
  // kembalikan ke cosmic
  await switcher.click()
  await page.waitForTimeout(800)
}

// ---------- Count-up statistik ----------
await page.locator('#about').scrollIntoViewIfNeeded()
await page.waitForTimeout(2200)
const statValue = await page
  .locator('#about .grid.grid-cols-3 > div > p')
  .first()
  .textContent()
check(
  'Count-up stat menunjukkan nilai akhir',
  /\d/.test(statValue ?? ''),
  (statValue ?? '').trim(),
)

// ---------- Glass edge highlight (specular top border) ----------
const edgeCount = await page.locator('#about span.border-t-white\\/25').count()
const specularCount = await page.locator('#about span.via-white\\/25').count()
check(
  'GlassCard memiliki pantulan tepi atas',
  edgeCount + specularCount > 0,
  `border=${edgeCount} specular=${specularCount}`,
)

// ---------- Mockup kartu proyek ----------
const mockupPhone = await page.locator('#projects .rounded-\\[13px\\]').count()
check('Mockup mobile (frame smartphone) ada', mockupPhone > 0, `${mockupPhone}`)
const mockupTerm = await page.getByText('200 OK').count()
check('Mockup web (terminal 200 OK) ada', mockupTerm > 0, `${mockupTerm}`)

// ---------- Responsive ----------
await page.setViewportSize({ width: 390, height: 844 })
await page.waitForTimeout(800)
const bodyW = await page.evaluate(() => document.body.scrollWidth)
const winW = await page.evaluate(() => window.innerWidth)
check(
  'Mobile: tidak ada horizontal overflow',
  bodyW <= winW + 2,
  `scrollWidth=${bodyW} innerWidth=${winW}`,
)

// ---------- Console errors ----------
check('Tidak ada console/page error', errors.length === 0, errors.join(' | '))

await browser.close()

const failed = results.filter((r) => !r.pass)
console.log(
  `\n=== ${results.length - failed.length}/${results.length} checks passed ===`,
)
if (failed.length) {
  console.log('GAGAL:')
  for (const f of failed) console.log(` - ${f.name} ${f.detail}`)
  process.exit(1)
}
