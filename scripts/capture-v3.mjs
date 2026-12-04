/**
 * Capture layar fitur baru: command palette & modal Kirim Pesan.
 */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'

const URL = process.env.TEST_URL || 'http://127.0.0.1:5173/'
const OUT = 'screenshots'
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })

const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text())
})

await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(2500)

// Command Palette
await page.keyboard.press('Control+k')
await page.waitForTimeout(700)
await page.screenshot({ path: `${OUT}/v3-01-command-palette.png` })
console.log('saved v3-01-command-palette')

// Command palette dengan query
await page.getByPlaceholder(/Cari section/i).fill('pro')
await page.waitForTimeout(500)
await page.screenshot({ path: `${OUT}/v3-02-command-palette-search.png` })
console.log('saved v3-02-command-palette-search')

await page.keyboard.press('Escape')
await page.waitForTimeout(500)

// Modal Kirim Pesan
await page.locator('#contact').scrollIntoViewIfNeeded()
await page.waitForTimeout(800)
await page.getByRole('button', { name: /Kirim Pesan/i }).first().click()
await page.waitForTimeout(800)
await page.locator('#msg-name').fill('Budi Santoso')
await page.locator('#msg-email').fill('budi@contoh.com')
await page.locator('#msg-body').fill(
  'Halo Rafi, saya sedang membangun aplikasi kasir Android dan ingin berdiskusi soal arsitektur backend.',
)
await page.waitForTimeout(400)
await page.screenshot({ path: `${OUT}/v3-03-contact-modal.png` })
console.log('saved v3-03-contact-modal')

await page.keyboard.press('Escape')
await page.waitForTimeout(600)

// Mobile: command palette & modal
await page.setViewportSize({ width: 390, height: 844 })
await page.evaluate(() => window.scrollTo(0, 0))
await page.waitForTimeout(1000)
await page.screenshot({ path: `${OUT}/v3-04-mobile-hero.png` })
console.log('saved v3-04-mobile-hero')

await page.locator('#contact').scrollIntoViewIfNeeded()
await page.waitForTimeout(900)
await page.screenshot({ path: `${OUT}/v3-05-mobile-contact.png` })
console.log('saved v3-05-mobile-contact')

await page.getByRole('button', { name: /Kirim Pesan/i }).first().click()
await page.waitForTimeout(800)
await page.screenshot({ path: `${OUT}/v3-06-mobile-modal.png` })
console.log('saved v3-06-mobile-modal')

console.log('ERRORS:', errors.length === 0 ? 'none' : errors.join(' | '))
await browser.close()
console.log('DONE')
