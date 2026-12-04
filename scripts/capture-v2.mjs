/**
 * Capture — screenshot untuk verifikasi peningkatan visual.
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

const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text())
})

await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(3000)

const shots = [
  { name: 'v2-01-hero', sel: '#home' },
  { name: 'v2-02-about', sel: '#about' },
  { name: 'v2-03-projects', sel: '#projects' },
  { name: 'v2-04-experience', sel: '#experience' },
  { name: 'v2-05-contact', sel: '#contact' },
]

for (const s of shots) {
  await page.locator(s.sel).scrollIntoViewIfNeeded()
  await page.waitForTimeout(1700)
  await page.screenshot({ path: `${OUT}/${s.name}.png` })
  console.log('saved', s.name)
}

// Kursor di area langit (kanan atas) untuk menguji konstelasi
await page.evaluate(() => window.scrollTo(0, 0))
await page.waitForTimeout(1200)
for (const [x, y] of [
  [1100, 200],
  [1120, 220],
  [1140, 240],
  [1150, 250],
]) {
  await page.mouse.move(x, y)
  await page.waitForTimeout(250)
}
await page.waitForTimeout(700)
await page.screenshot({ path: `${OUT}/v2-06-constellation.png` })
console.log('saved v2-06-constellation')

// Mode switcher → wallpaper
const switcher = page.getByRole('button', { name: /Beralih ke latar Midnight Wallpaper/i })
if (await switcher.count()) {
  await switcher.click()
  await page.waitForTimeout(2500)
  await page.screenshot({ path: `${OUT}/v2-07-wallpaper-mode.png` })
  console.log('saved v2-07-wallpaper-mode')
} else {
  console.log('WARN: switcher tidak ditemukan')
}

// Mobile
await page.setViewportSize({ width: 390, height: 844 })
await page.evaluate(() => window.scrollTo(0, 0))
await page.waitForTimeout(1800)
await page.screenshot({ path: `${OUT}/v2-08-mobile-hero.png` })
console.log('saved v2-08-mobile-hero')

await page.locator('#projects').scrollIntoViewIfNeeded()
await page.waitForTimeout(1500)
await page.screenshot({ path: `${OUT}/v2-09-mobile-projects.png` })
console.log('saved v2-09-mobile-projects')

console.log('ERRORS:', errors.length === 0 ? 'none' : errors.join(' | '))
await browser.close()
console.log('DONE')
