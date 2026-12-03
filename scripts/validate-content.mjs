/**
 * Validator konten — memastikan seluruh string data bebas dari karakter
 * acak/non-ASCII yang tidak lazim (indikasi teks rusak).
 */
import { readFileSync } from 'node:fs'

const files = ['src/data/portfolioData.js']
const allowedPunct = new Set([
  '—', '–', '·', '→', '≤', '≥', '’', '‘', '“', '”', '•', '…', '×', '©', '●', '▸', '±', '×',
])
// Rentang yang sah: latin-1 aksen, tanda baca umum, CJK (dipakai di zh), simbol
const safeRanges = [
  /[\u00C0-\u024F]/, // aksen latin
  /[\u2000-\u206F]/, // tanda baca umum
  /[\u20A0-\u20BF]/, // simbol mata uang
  /[\u2190-\u21FF]/, // panah
  /[\u2200-\u22FF]/, // operator matematika
  /[\u2500-\u27BF]/, // bentuk & simbol
  /[\u3000-\u9FFF]/, // CJK
  /[\uFF00-\uFFEF]/, // fullwidth
  /[\u0100-\u017F]/, // latin extended-A
]

let issues = 0

for (const file of files) {
  const src = readFileSync(file, 'utf8')
  const strings = [...src.matchAll(/'([^'\\]*(?:\\.[^'\\]*)*)'/g)].map((m) => m[1])

  strings.forEach((s, i) => {
    const bad = [...s].filter(
      (ch) =>
        ch.charCodeAt(0) > 127 &&
        !allowedPunct.has(ch) &&
        !safeRanges.some((r) => r.test(ch)),
    )
    if (bad.length) {
      issues += 1
      console.log(`[${file}] string #${i} berisi karakter tak lazim [${bad.join('')}]`)
      console.log(`   → ${s.slice(0, 110)}`)
    }
  })

  // Deteksi pola "kata.acak" yang terlihat seperti glitch
  const glitchy = [...src.matchAll(/[a-zA-Z]{3,}[-]\d{2,}/g)].map((m) => m[0])
  const glitchWords = [...src.matchAll(/\b[a-z]+(?:lacked|codebase_into|daneil|派)\b/gi)]
  const suspicious = [...glitchy, ...glitchWords.map((m) => m[0])]
  if (suspicious.length) {
    issues += 1
    console.log(`[${file}] pola mencurigakan: ${[...new Set(suspicious)].join(', ')}`)
  }
}

if (issues === 0) {
  console.log('OK — semua string data valid, tidak ada karakter rusak.')
} else {
  console.log(`\n${issues} masalah ditemukan.`)
  process.exit(1)
}
