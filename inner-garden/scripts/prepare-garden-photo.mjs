#!/usr/bin/env node
// Prepare a garden photo for the site (ADR-017).
//
//   node scripts/prepare-garden-photo.mjs <input-image> <name> [maxWidth=2400] [quality=76]
//
// - writes public/images/garden/<name>.webp (resized to maxWidth, metadata stripped)
// - prints the file size and a tiny blurDataURL to paste into src/config/images.ts
// Budget: aim for ≤ ~200 KB per file; next/image then serves AVIF/WebP per `sizes`.

import { mkdir, stat } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

const [input, name, maxWidthArg = "2400", qualityArg = "76"] = process.argv.slice(2)
if (!input || !name) {
  console.error("usage: node scripts/prepare-garden-photo.mjs <input-image> <name> [maxWidth] [quality]")
  process.exit(1)
}
if (!/^[a-z0-9-]+$/.test(name)) {
  console.error("name must be kebab-case (a-z, 0-9, -)")
  process.exit(1)
}

const outDir = path.join(process.cwd(), "public", "images", "garden")
const out = path.join(outDir, `${name}.webp`)
await mkdir(outDir, { recursive: true })

const meta = await sharp(input).metadata()
await sharp(input)
  .rotate()
  .resize({ width: Math.min(Number(maxWidthArg), meta.width ?? Number(maxWidthArg)), withoutEnlargement: true })
  .webp({ quality: Number(qualityArg), effort: 6 })
  .toFile(out)

const blur = await sharp(input).resize(16).webp({ quality: 40 }).toBuffer()
const { size } = await stat(out)
const outMeta = await sharp(out).metadata()

console.log(`✓ ${path.relative(process.cwd(), out)}  ${outMeta.width}×${outMeta.height}  ${(size / 1024).toFixed(0)} KB${size > 220 * 1024 ? "  ⚠ over budget – try a lower quality" : ""}`)
console.log(`  src: "/images/garden/${name}.webp",`)
console.log(`  blurDataURL: "data:image/webp;base64,${blur.toString("base64")}",`)
