/**
 * Smoke test runtime — memverifikasi halaman dirender tanpa error,
 * interaksi modal/filter berfungsi, dan tidak ada console error.
 */
import { chromium } from 'playwright-core'

const URL = process.env.TEST_URL || 'http://127.0.0.1:5173/'
const results = []
const errors = []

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
  (await page.getByText('Tersedia untuk Proyek & Kolaborasi').count()) > 0,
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
const allCards = await page.locator('#projects article').count()
check('Grid proyek menampilkan 4 kartu', allCards === 4, `ditemukan ${allCards}`)

await page.getByRole('tab', { name: /Mobile App/i }).click()
await page.waitForTimeout(700)
const mobileCards = await page.locator('#projects article').count()
check('Filter Mobile App → 1 kartu', mobileCards === 1, `ditemukan ${mobileCards}`)

await page.getByRole('tab', { name: /Semua/i }).click()
await page.waitForTimeout(700)
check(
  'Filter Semua → kembali 4 kartu',
  (await page.locator('#projects article').count()) === 4,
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
