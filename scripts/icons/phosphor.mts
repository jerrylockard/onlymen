#!/usr/bin/env node

/*
 * Builds branding/icons/base/ from Phosphor Icons (MIT,
 * https://github.com/phosphor-icons/core).
 *
 * branding/icons/phosphor-map.json says which Phosphor icon and weight
 * stands in for each icon file the app uses. Phosphor draws on a 256 grid;
 * this script scales each icon to the file's grid (24, or 64 for "Large"
 * icons) and writes it under the app's file name. Usage, with the folder
 * that holds Phosphor's light/ and fill/ folders:
 *
 *   pnpm icons:phosphor --phosphor <path to @phosphor-icons/core/assets>
 *
 * It also redraws the icons that embedded posts use (bskyembed/assets/) from
 * the same base icons, keeping each file's current color.
 *
 * Then run `pnpm icons:apply` to put the icons into the app.
 */

import fs from 'node:fs/promises'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

import {optimize} from 'svgo'

type MapEntry = {icon: string; weight: 'light' | 'fill' | 'thin' | 'regular' | 'bold'; rotate?: number}

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const mapFile = path.join(repoRoot, 'branding/icons/phosphor-map.json')
const outputRoot = path.join(repoRoot, 'branding/icons/base/ui')
const PHOSPHOR_GRID = 256

/** Icons in bskyembed/assets/ and the base icon each one is drawn from. */
const EMBED_ICONS: Record<string, string> = {
  'arrowBottom_stroke2_corner0_rounded.svg': 'ArrowBottom_Stroke2_Corner0_Rounded.svg',
  'bubble_filled_stroke2_corner2_rounded.svg': 'Bubble_Filled_Stroke2_Corner2_Rounded.svg',
  'circleInfo_stroke2_corner0_rounded.svg': 'CircleInfo_Stroke2_Corner0_Rounded.svg',
  'heart2_filled_stroke2_corner0_rounded.svg': 'Heart2_Filled_Stroke2_Corner0_Rounded.svg',
  'play_filled_corner0_rounded.svg': 'Play_Filled_Corner0_Rounded.svg',
  'play_filled_corner2_rounded.svg': 'Play_Filled_Corner2_Rounded.svg',
  'repost_stroke2_corner2_rounded.svg': 'Repost_Stroke2_Corner2_Rounded.svg',
}

function argValue(name: string) {
  const index = process.argv.indexOf(name)
  return index === -1 ? undefined : process.argv[index + 1]
}

function phosphorFile(assets: string, {icon, weight}: MapEntry) {
  const suffix = weight === 'regular' ? '' : `-${weight}`
  return path.join(assets, weight, `${icon}${suffix}.svg`)
}

/** Scales (and optionally rotates) Phosphor's single path onto a size x size grid. */
function convert(source: string, size: number, rotate = 0, file = '') {
  const paths = [...source.matchAll(/<path\b[^>]*\sd="([^"]+)"/g)]
  if (paths.length !== 1 || /<(circle|rect|line|polyline|polygon|ellipse)\b/.test(source)) {
    throw new Error(`${file}: expected exactly one path`)
  }
  const scale = size / PHOSPHOR_GRID
  const centre = size / 2
  const transform = `${rotate ? `rotate(${rotate} ${centre} ${centre}) ` : ''}scale(${scale})`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><path transform="${transform}" d="${paths[0][1]}"/></svg>`
  const result = optimize(svg, {
    plugins: [{name: 'convertPathData', params: {applyTransforms: true, floatPrecision: 3}}],
  })
  if (result.data.includes('transform=')) throw new Error(`${file}: could not apply the resize`)
  return `${result.data}\n`
}

try {
  const assets = argValue('--phosphor')
  if (!assets) throw new Error('Pass --phosphor <folder>, the assets folder of @phosphor-icons/core')
  const map = JSON.parse(await fs.readFile(mapFile, 'utf8')) as Record<string, MapEntry>

  await fs.mkdir(outputRoot, {recursive: true})
  let count = 0
  for (const [name, entry] of Object.entries(map)) {
    const size = name.replace(/\.svg$/, '').split('_').includes('Large') ? 64 : 24
    const source = await fs.readFile(phosphorFile(assets, entry), 'utf8')
    await fs.writeFile(path.join(outputRoot, name), convert(source, size, entry.rotate, name))
    count++
  }
  console.log(`wrote ${count} base icons to branding/icons/base/ui`)

  const embedRoot = path.join(repoRoot, 'bskyembed/assets')
  for (const [embedName, baseName] of Object.entries(EMBED_ICONS)) {
    const current = await fs.readFile(path.join(embedRoot, embedName), 'utf8')
    const color = current.match(/<path\b[^>]*\sfill="([^"]+)"/)?.[1] ?? '#000'
    const base = await fs.readFile(path.join(outputRoot, baseName), 'utf8')
    await fs.writeFile(path.join(embedRoot, embedName), base.replace('<path ', `<path fill="${color}" `))
  }
  console.log(`redrew ${Object.keys(EMBED_ICONS).length} embed icons in bskyembed/assets`)
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
}
