/**
 * Verifikasi fitur baru: command palette, modal Kirim Pesan, cetak CV 1 halaman.
 */
import { chromium } from 'playwright-core'

const URL = process.env.TEST_URL || 'http://127.0.0.1:5173/'
const results = []
const errors = []

function check(name, pass, detail = '') {
  results.push({ name, pass })
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`)
}

const browser = await chromium.launch()
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  permissions: ['clipboard-read', 'clipboard-write'],
})
const page = await ctx.newPage()
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(`console: ${m.text()}`)
})
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))

await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(2500)

// ---------- Latar: ilustrasi kartun dihapus ----------
const html = await page.locator('body').innerHTML()
check('Tidak ada MountainSilhouette', !html.includes('MountainSilhouette'))
check('Tidak ada PineForest', !html.includes('PineForest'))
check('Background tanpa prop showForest', !html.includes('showForest'))

// ---------- Command palette ----------
await page.keyboard.press('Control+k')
await page.waitForTimeout(500)
const palette = page.getByRole('dialog', { name: /Command Palette/i })
check('Ctrl+K membuka Command Palette', (await palette.count()) > 0)

if (await palette.count()) {
  const input = page.getByPlaceholder(/Cari section/i)
  check('Input pencarian ada', (await input.count()) > 0)

  // Cari "Pratinjau CV"
  await input.fill('cv')
  await page.waitForTimeout(400)
  const cvItem = page.getByRole('option', { name: /Pratinjau CV/i })
  check('Perintah "Buka Pratinjau CV" muncul', (await cvItem.count()) > 0)

  // Tekan Enter → harus membuka modal CV
  await page.keyboard.press('Enter')
  await page.waitForTimeout(900)
  const cvModal = page.getByRole('dialog', { name: /Pratinjau CV/i })
  check('Enter menjalankan perintah → modal CV terbuka', (await cvModal.count()) > 0)

  await page.keyboard.press('Escape')
  await page.waitForTimeout(600)

  // Uji filter proyek dari palette
  await page.keyboard.press('Control+k')
  await page.waitForTimeout(500)
  await page.getByPlaceholder(/Cari section/i).fill('Mobile')
  await page.waitForTimeout(400)
  const mobItem = page.getByRole('option', { name: /Mobile App/i })
  check('Perintah filter "Mobile App" muncul', (await mobItem.count()) > 0)
  await mobItem.click()
  await page.waitForTimeout(1400)

  const visibleCards = await page
    .locator('#projects article')
    .evaluateAll((els) =>
      els.filter((el) => {
        const s = window.getComputedStyle(el)
        return s.opacity !== '0' && s.visibility !== 'hidden'
      }).length,
    )
  check(
    'Filter dari palette → 1 kartu mobile',
    visibleCards === 1,
    `ditemukan ${visibleCards}`,
  )
}

// ---------- Modal Kirim Pesan ----------
await page.locator('#contact').scrollIntoViewIfNeeded()
await page.waitForTimeout(800)

const mailtoLinks = await page
  .locator('#contact a[href^="mailto:"]')
  .count()
check('Tidak ada mailto: langsung di section Kontak', mailtoLinks === 0, `${mailtoLinks}`)

const sendBtn = page.getByRole('button', { name: /Kirim Pesan/i }).first()
check('Tombol "Kirim Pesan" ada', (await sendBtn.count()) > 0)

if (await sendBtn.count()) {
  await sendBtn.click()
  await page.waitForTimeout(700)
  const msgModal = page.getByRole('dialog', { name: /Kirim Pesan/i })
  check('Modal "Kirim Pesan" terbuka', (await msgModal.count()) > 0)

  if (await msgModal.count()) {
    check('Field Nama ada', (await page.locator('#msg-name').count()) > 0)
    check('Field Email ada', (await page.locator('#msg-email').count()) > 0)
    check('Field Pesan ada', (await page.locator('#msg-body').count()) > 0)

    await page.locator('#msg-name').fill('Budi Santoso')
    await page.locator('#msg-email').fill('budi@contoh.com')
    await page.locator('#msg-body').fill('Halo, saya ingin berdiskusi tentang proyek Android.')
    await page.waitForTimeout(300)

    // Link Gmail di dalam modal (yang ikut terisi form)
    const gmailHref = await page
      .locator('[role="dialog"] a[href*="mail.google.com"]')
      .first()
      .getAttribute('href')
    check(
      'Link Gmail web memuat data form',
      Boolean(
        gmailHref &&
          gmailHref.includes('Budi') &&
          gmailHref.includes('budi%40contoh.com'),
      ),
      gmailHref ? gmailHref.slice(0, 100) : 'tidak ada',
    )

    // Salin draf
    await page.getByRole('button', { name: /Salin Draf/i }).click()
    await page.waitForTimeout(700)
    const clip = await page.evaluate(() =>
      navigator.clipboard.readText().catch(() => ''),
    )
    check('Draf tersalin ke clipboard', clip.includes('Budi'), clip.slice(0, 60))

    await page.keyboard.press('Escape')
    await page.waitForTimeout(500)
  }
}

// ---------- Cetak CV 1 halaman A4 ----------
await page.getByRole('button', { name: /Pratinjau CV/i }).first().click()
await page.waitForTimeout(900)

await page.emulateMedia({ media: 'print' })
await page.waitForTimeout(700)

const metrics = await page.evaluate(() => {
  const root = document.getElementById('cv-print-root')
  if (!root) return null
  const rect = root.getBoundingClientRect()
  return { height: rect.height, scrollHeight: root.scrollHeight }
})

// A4 usable height @96dpi ≈ 1123px (297mm) dikurangi margin 10mm+9mm ≈ 1052px
const A4_MAX = 1052
check(
  'CV muat 1 halaman A4',
  metrics !== null && metrics.height <= A4_MAX,
  `tinggi=${metrics ? Math.round(metrics.height) : 'n/a'}px, batas=${A4_MAX}px`,
)

const pages = await page.evaluate(() => {
  const body = document.body
  return Math.max(1, Math.ceil(body.scrollHeight / 1123))
})
check('Dokumen cetak = 1 halaman', pages === 1, `${pages} halaman`)

await page.emulateMedia({ media: 'screen' })

console.log('')
console.log('ERRORS:', errors.length === 0 ? 'none' : errors.join(' | '))
await browser.close()

const failed = results.filter((r) => !r.pass)
console.log(
  failed.length === 0
    ? `=== ${results.length}/${results.length} checks passed ===`
    : `=== ${results.length - failed.length}/${results.length} checks passed ===`,
)
process.exit(failed.length === 0 && errors.length === 0 ? 0 : 1)
