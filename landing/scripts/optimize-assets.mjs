// One-shot asset prep: compress the root Midjourney portraits into
// landing/assets/gloams/ as webp placeholders, and composite a placeholder
// OG card. Re-run any time the source PNGs change: `npm run assets`
import sharp from 'sharp'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const repoRoot = resolve(here, '../..')
const landing = resolve(here, '..')

const PORTRAITS = ['steep', 'knit', 'moss', 'sprout', 'wick']

for (const name of PORTRAITS) {
  const src = resolve(repoRoot, `${name}.png`)
  if (!existsSync(src)) {
    console.warn(`skip: ${src} not found`)
    continue
  }
  const out = resolve(landing, `assets/gloams/portrait-${name}.webp`)
  await sharp(src).resize(1024, 1024, { fit: 'cover' }).webp({ quality: 76 }).toFile(out)
  console.log(`wrote ${out}`)
}

// Placeholder OG card: steep on a warm near-black 1200x630 canvas.
const steepSrc = resolve(repoRoot, 'steep.png')
if (existsSync(steepSrc)) {
  const creature = await sharp(steepSrc).resize(520, 520).toBuffer()
  const headline = Buffer.from(`
    <svg width="1200" height="630">
      <rect width="1200" height="630" fill="#17110C"/>
      <circle cx="880" cy="330" r="300" fill="#F5A623" opacity="0.10"/>
      <text x="80" y="270" font-family="Helvetica, Arial, sans-serif" font-size="64" font-weight="800" fill="#F2E6D2">Put your phone down.</text>
      <text x="80" y="350" font-family="Helvetica, Arial, sans-serif" font-size="64" font-weight="800" fill="#FFC97A">Light a little life up.</text>
      <text x="80" y="430" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#B9AB97">gloamapp.com</text>
    </svg>`)
  await sharp(headline)
    .composite([{ input: creature, left: 640, top: 70, blend: 'screen' }])
    .png({ compressionLevel: 9 })
    .toFile(resolve(landing, 'public/og.png'))
  console.log('wrote public/og.png')
}
