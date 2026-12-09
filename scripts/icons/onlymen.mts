#!/usr/bin/env node

/*
 * OnlyMen icon override.
 *
 * Builds the app's icon sources from two layers, then runs the normal icon
 * codegen (generate.mts):
 *
 *   1. branding/icons/base/<lane>/   - the stock icon set (Phosphor), named
 *                                      like the files in assets/icons/<lane>/
 *   2. branding/icons/custom/<lane>/ - OnlyMen's own designs, which win over
 *                                      the base file of the same name
 *
 * Custom designs are imported first from a flat folder of SVGs (by default
 * ../brand/icons next to the repo, e.g. C:\OnlyMen\brand\icons). Each file
 * must be named exactly like an existing icon, e.g.
 * Heart2_Stroke2_Corner0_Rounded.svg. Usage:
 *
 *   pnpm icons:apply
 *   pnpm icons:apply --from <folder>
 */

import {spawnSync} from 'node:child_process'
import {existsSync} from 'node:fs'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

import {readIconSource} from './lib.mts'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const assetsRoot = path.join(repoRoot, 'assets/icons')
const baseRoot = path.join(repoRoot, 'branding/icons/base')
const customRoot = path.join(repoRoot, 'branding/icons/custom')

/** Lanes an override may target. `brands` covers marks such as VerifiedCheck. */
const LANES = ['ui', 'brands']

function argValue(name: string) {
  const index = process.argv.indexOf(name)
  return index === -1 ? undefined : process.argv[index + 1]
}

async function listSvgs(dir: string) {
  if (!existsSync(dir)) return []
  const entries = await fs.readdir(dir, {withFileTypes: true})
  return entries.filter(entry => entry.isFile() && entry.name.toLowerCase().endsWith('.svg')).map(entry => entry.name)
}

/** Every icon file name the app knows, mapped to its lane. */
async function knownNames() {
  const names = new Map<string, string>()
  for (const lane of LANES) {
    for (const root of [assetsRoot, baseRoot]) {
      for (const name of await listSvgs(path.join(root, lane))) names.set(name, lane)
    }
  }
  return names
}

function suggestions(name: string, names: Map<string, string>) {
  const stem = name.replace(/\.svg$/i, '').split('_')[0].toLowerCase()
  return [...names.keys()].filter(known => known.toLowerCase().startsWith(stem)).slice(0, 6)
}

/**
 * Marks (`brands/`, e.g. VerifiedCheck) keep their colors, so black there is
 * read as "use the app's color" (currentColor) and white stays white. UI
 * icons are always drawn in the app's color, so they need no change.
 */
function prepareDesign(source: string, lane: string) {
  if (lane !== 'brands') return source
  return source.replace(/\b(fill|stroke)=(["'])(?:black|#000|#000000)\2/gi, '$1=$2currentColor$2')
}

/**
 * Runs the codegen's own checks on one design, so a bad file is caught
 * before it reaches the app. Returns an error message, or undefined.
 */
async function checkDesign(content: string, lane: string, name: string) {
  const scratch = await fs.mkdtemp(path.join(os.tmpdir(), 'onlymen-icon-'))
  try {
    await fs.mkdir(path.join(scratch, lane))
    await fs.writeFile(path.join(scratch, lane, name), content)
    await readIconSource(scratch, `${lane}/${name}`)
    return undefined
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    return message.replace(`${lane}/${name}: `, '').replace(/ \(move raw multi-path artwork to custom\/\)/, '')
  } finally {
    await fs.rm(scratch, {recursive: true, force: true})
  }
}

/** Copies designs from the designer's folder into branding/icons/custom/. */
async function importCustom(fromDir: string, names: Map<string, string>) {
  const files = await listSvgs(fromDir)
  const problems = []
  const plan = []
  for (const name of files) {
    const lane = names.get(name)
    if (!lane) {
      const close = suggestions(name, names)
      problems.push(`- ${name}: no icon has this name.${close.length ? ` Did you mean: ${close.join(', ')}` : ''}`)
      continue
    }
    const content = prepareDesign(await fs.readFile(path.join(fromDir, name), 'utf8'), lane)
    const error = await checkDesign(content, lane, name)
    if (error) {
      const hint =
        lane === 'ui'
          ? 'In Figma, make it one shape (Object > Outline stroke, then Object > Flatten) on a 24 x 24 frame.'
          : 'Use only paths, circles and rectangles on a 24 x 24 frame.'
      problems.push(`- ${name}: ${error}. ${hint}`)
      continue
    }
    plan.push({name, lane, content})
  }
  if (problems.length > 0) {
    throw new Error(`Some files in ${fromDir} were not imported, and nothing was changed:\n${problems.join('\n')}`)
  }

  let changed = 0
  for (const {name, lane, content} of plan) {
    const target = path.join(customRoot, lane, name)
    if (existsSync(target) && (await fs.readFile(target, 'utf8')) === content) continue
    await fs.mkdir(path.dirname(target), {recursive: true})
    await fs.writeFile(target, content)
    console.log(`imported ${lane}/${name}`)
    changed++
  }
  console.log(`${plan.length} custom icons found in ${fromDir}, ${changed} new or changed`)
}

/** Copies every file of one layer over assets/icons/<lane>/. Returns the count. */
async function applyLayer(layerRoot: string) {
  let count = 0
  for (const lane of LANES) {
    for (const name of await listSvgs(path.join(layerRoot, lane))) {
      await fs.copyFile(path.join(layerRoot, lane, name), path.join(assetsRoot, lane, name))
      count++
    }
  }
  return count
}

try {
  const fromDir = path.resolve(argValue('--from') ?? path.join(repoRoot, '../brand/icons'))
  const names = await knownNames()
  if (existsSync(fromDir)) {
    await importCustom(fromDir, names)
  } else {
    console.log(`No folder at ${fromDir}; using the custom icons already in branding/icons/custom/`)
  }

  const base = await applyLayer(baseRoot)
  const custom = await applyLayer(customRoot)
  console.log(`applied ${base} base icons and ${custom} custom icons`)

  const result = spawnSync(process.execPath, [path.join(repoRoot, 'scripts/icons/generate.mts')], {stdio: 'inherit'})
  if (result.status !== 0) {
    process.exitCode = result.status ?? 1
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
}
