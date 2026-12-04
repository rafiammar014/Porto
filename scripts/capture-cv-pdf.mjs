/**
 * Cetak CV ke PDF untuk verifikasi muat 1 halaman A4.
 */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'

const URL = process.env.TEST_URL || 'http://127.0.0.1:5173/'
const OUT = 'screenshots'
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })

await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(2200)

// Buka modal CV
await page.getByRole('button', { name: /Pratinjau CV/i }).first().click()
await page.waitForTimeout(1000)

// Cetak ke PDF
await page.pdf({
  path: `${OUT}/cv-a4.pdf`,
  format: 'A4',
  printBackground: true,
  margin: { top: '10mm', right: '11mm', bottom: '9mm', left: '11mm' },
})

console.log('saved screenshots/cv-a4.pdf')
await browser.close()
console.log('DONE')
