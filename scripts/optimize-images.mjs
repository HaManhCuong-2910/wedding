import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const publicDir = path.resolve(process.cwd(), 'public')
const photosOutDir = path.join(publicDir, 'photos')
fs.mkdirSync(photosOutDir, { recursive: true })

const chibiFiles = [
  'intro-bride-base.png',
  'intro-bride-hand.png',
  'intro-groom-base.png',
  'intro-groom-hand.png',
]

function toKb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`
}

let chibiBeforeTotal = 0
let chibiAfterTotal = 0

console.log('=== 1. Optimizing Chibi Intro Sprites (WebP RGBA) ===')
for (const filename of chibiFiles) {
  const inputPath = path.join(publicDir, filename)
  const outName = filename.replace(/\.png$/i, '.webp')
  const outputPath = path.join(publicDir, outName)

  const beforeBytes = fs.statSync(inputPath).size
  const meta = await sharp(inputPath).metadata()

  await sharp(inputPath)
    .webp({ quality: 86, alphaQuality: 96, effort: 6 })
    .toFile(outputPath)

  const outMeta = await sharp(outputPath).metadata()
  const afterBytes = fs.statSync(outputPath).size

  if (outMeta.width !== meta.width || outMeta.height !== meta.height) {
    throw new Error(
      `Dimension mismatch for ${outName}: ${outMeta.width}x${outMeta.height} vs ${meta.width}x${meta.height}`,
    )
  }

  chibiBeforeTotal += beforeBytes
  chibiAfterTotal += afterBytes
  console.log(
    `  ${filename.padEnd(24)} (${meta.width}x${meta.height}) ${toKb(beforeBytes).padStart(9)} -> ${outName.padEnd(24)} ${toKb(afterBytes).padStart(9)}`,
  )
}

console.log(
  `Chibi total: ${toKb(chibiBeforeTotal)} -> ${toKb(chibiAfterTotal)} (${((1 - chibiAfterTotal / chibiBeforeTotal) * 100).toFixed(1)}% saved)\n`,
)

const photoFiles = fs
  .readdirSync(publicDir)
  .filter((name) => /^2aoborip.*\.jpg$/i.test(name))
  .sort()

let photoBeforeTotal = 0
let photoSmTotal = 0
let photoLgTotal = 0

console.log(`=== 2. Optimizing ${photoFiles.length} Wedding Photos (680w sm + 1280w lg WebP) ===`)
for (const filename of photoFiles) {
  const inputPath = path.join(publicDir, filename)
  const slug = filename.replace(/\.jpg$/i, '')
  const smPath = path.join(photosOutDir, `${slug}-sm.webp`)
  const lgPath = path.join(photosOutDir, `${slug}-lg.webp`)

  const beforeBytes = fs.statSync(inputPath).size

  await sharp(inputPath)
    .rotate()
    .resize({ width: 680, withoutEnlargement: true })
    .webp({ quality: 78, effort: 5 })
    .toFile(smPath)

  await sharp(inputPath)
    .rotate()
    .resize({ width: 1280, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(lgPath)

  const smBytes = fs.statSync(smPath).size
  const lgBytes = fs.statSync(lgPath).size
  const smMeta = await sharp(smPath).metadata()

  photoBeforeTotal += beforeBytes
  photoSmTotal += smBytes
  photoLgTotal += lgBytes

  console.log(
    `  ${slug.slice(-10).padEnd(11)} ${toKb(beforeBytes).padStart(9)} -> sm(${smMeta.width}x${smMeta.height}) ${toKb(smBytes).padStart(8)} | lg ${toKb(lgBytes).padStart(8)}`,
  )
}

console.log(
  `Photos total: original ${toKb(photoBeforeTotal)} -> sm total ${toKb(photoSmTotal)} | lg total ${toKb(photoLgTotal)}`,
)
