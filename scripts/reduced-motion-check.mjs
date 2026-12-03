/**
 * Verifikasi prefers-reduced-motion — memastikan situs tetap berfungsi
 * dan animasi berat dinonaktifkan.
 */
import { chromium } from 'playwright-core'

const URL = process.env.TEST_URL || 'http://127.0.0.1:5173/'
const browser = await chromium.launch()

// --- 1. Reduced motion aktif ---
const ctx = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  reducedMotion: 'reduce',
  permissions: ['clipboard-read', 'clipboard-write'],
})
const page = await ctx.newPage()
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text())
})

await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(2500)

console.log('--- prefers-reduced-motion: reduce ---')
console.log('Hero tampil      :', (await page.locator('#home h1').count()) > 0)
console.log('Canvas tampil    :', (await page.locator('canvas').count()) > 0)
console.log('Proyek tampil    :', (await page.locator('#projects article').count()))
console.log('Error            :', errors.length === 0 ? 'tidak ada' : errors.join(' | '))

// Tekan "Lihat Detail" — modal harus tetap terbuka
await page.locator('#projects article').first().getByText('Lihat Detail').click()
await page.waitForTimeout(700)
console.log('Modal tetap buka :', (await page.getByRole('dialog').count()) > 0)
await page.keyboard.press('Escape')
await page.waitForTimeout(400)

// Copy email tetap berfungsi
await page.locator('#contact').scrollIntoViewIfNeeded()
await page.waitForTimeout(500)
await page.getByRole('button', { name: /Salin Email/i }).click()
await page.waitForTimeout(700)
console.log('Toast muncul     :', (await page.getByText('Email berhasil disalin').count()) > 0)

// Cek animasi shimmer dimatikan
const shimmer = await page.evaluate(() => {
  const el = document.querySelector('.shimmer')
  if (!el) return 'no-shimmer-el'
  const s = getComputedStyle(el, '::before')
  return s.display
})
console.log('Shimmer ::before :', shimmer)

await ctx.close()

// --- 2. Reduced motion tidak aktif (normal) ---
const ctx2 = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  reducedMotion: 'no-preference',
})
const page2 = await ctx2.newPage()
await page2.goto(URL, { waitUntil: 'networkidle' })
await page2.waitForTimeout(2000)
const shimmer2 = await page2.evaluate(() => {
  const el = document.querySelector('.shimmer')
  if (!el) return 'no-shimmer-el'
  return getComputedStyle(el, '::before').display
})
console.log('\n--- no-preference ---')
console.log('Shimmer ::before :', shimmer2)
console.log('Canvas animasi   :', await page2.evaluate(() => !!document.querySelector('canvas')))

await browser.close()
