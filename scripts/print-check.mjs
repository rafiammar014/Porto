import { chromium } from 'playwright-core'
const URL = process.env.TEST_URL || 'http://127.0.0.1:5173/'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
await p.goto(URL, { waitUntil: 'networkidle' })
await p.waitForTimeout(2000)
await p.getByRole('button', { name: /Pratinjau CV/i }).first().click()
await p.waitForTimeout(1200)
await p.emulateMedia({ media: 'print' })
await p.waitForTimeout(800)
await p.screenshot({ path: 'screenshots/08-cv-print-preview.png', fullPage: true })
// Ukur tinggi & posisi elemen CV saat print
const box = await p.locator('#cv-print-root').boundingBox()
console.log('CV box:', JSON.stringify(box))
const bodyH = await p.evaluate(()=>document.body.scrollHeight)
console.log('body scrollHeight (print):', bodyH)
await b.close()
