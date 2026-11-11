// React choisit sa version de production à son chargement : NODE_ENV se fixe avant d'importer le bundle.
process.env.NODE_ENV ??= 'production'

import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

type PrerenderBundle = {
  prerender: (template: string) => Promise<{
    files: { fileName: string; content: string }[]
    assetPaths: string[]
  }>
}

const distDir = join(import.meta.dirname, '..', 'dist')
const bundleDir = join(import.meta.dirname, '..', 'dist-ssr')

const { prerender } = (await import(
  pathToFileURL(join(bundleDir, 'prerender.js')).href
)) as PrerenderBundle

const { files, assetPaths } = await prerender(readFileSync(join(distDir, 'index.html'), 'utf8'))
for (const file of files) {
  writeFileSync(join(distDir, file.fileName), file.content)
}
rmSync(bundleDir, { recursive: true, force: true })

const missingAssets = assetPaths.filter((assetPath) => !existsSync(join(distDir, assetPath)))
if (missingAssets.length > 0) {
  throw new Error(`Fichiers cités par les pages et absents de dist/ : ${missingAssets.join(', ')}`)
}

console.log(`Prérendu : ${files.map((file) => file.fileName).join(', ')}`)
