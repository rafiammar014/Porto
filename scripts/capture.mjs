/**
 * Visual capture — menyimpan screenshot untuk verifikasi tampilan.
 */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'

const URL = process.env.TEST_URL || 'http://127.0.0.1:5173/'
const OUT = 'screenshots'
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
})

await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(3000)

const shots = [
  { name: '01-hero', sel: '#home' },
  { name: '02-about', sel: '#about' },
  { name: '03-projects', sel: '#projects' },
  { name: '04-experience', sel: '#experience' },
  { name: '05-contact', sel: '#contact' },
]

for (const s of shots) {
  await page.locator(s.sel).scrollIntoViewIfNeeded()
  await page.waitForTimeout(1600)
  await page.screenshot({ path: `${OUT}/${s.name}.png` })
  console.log('saved', s.name)
}

// Modal proyek
await page.locator('#projects article').first().getByText('Lihat Detail').click()
await page.waitForTimeout(1200)
await page.screenshot({ path: `${OUT}/06-modal-project.png` })
console.log('saved 06-modal-project')
await page.keyboard.press('Escape')
await page.waitForTimeout(700)

// Modal CV
await page.getByRole('button', { name: /Pratinjau CV/i }).first().click()
await page.waitForTimeout(1200)
await page.screenshot({ path: `${OUT}/07-modal-cv.png` })
console.log('saved 07-modal-cv')

// Versi cetak (PDF) untuk memeriksa @media print
await page.emulateMedia({ media: 'print' })
await page.waitForTimeout(600)
await page.screenshot({
  path: `${OUT}/08-cv-print-preview.png`,
  fullPage: true,
})
console.log('saved 08-cv-print-preview')
await page.emulateMedia({ media: 'screen' })
await page.keyboard.press('Escape')
await page.waitForTimeout(600)

// Mobile
await page.setViewportSize({ width: 390, height: 844 })
await page.evaluate(() => window.scrollTo(0, 0))
await page.waitForTimeout(1800)
await page.screenshot({ path: `${OUT}/09-mobile-hero.png` })
console.log('saved 09-mobile-hero')

await page.locator('#projects').scrollIntoViewIfNeeded()
await page.waitForTimeout(1400)
await page.screenshot({ path: `${OUT}/10-mobile-projects.png` })
console.log('saved 10-mobile-projects')

// Tablet
await page.setViewportSize({ width: 820, height: 1180 })
await page.evaluate(() => window.scrollTo(0, 0))
await page.waitForTimeout(1600)
await page.screenshot({ path: `${OUT}/11-tablet-hero.png` })
console.log('saved 11-tablet-hero')

await browser.close()
console.log('DONE')
