import { cpSync, mkdtempSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import pug from 'pug'
import site from '../src/data/site.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const source = join(root, 'src')
const pages = join(source, 'views')
const scriptPages = join(source, 'js', 'pages')
const output = join(root, 'public')
const staging = mkdtempSync(join(root, '.build-'))

try {
  cpSync(join(source, 'static'), staging, { recursive: true })

  const entryPoints = [{ in: join(source, 'css', 'index.css'), out: 'styles' }]
  const pageScripts = new Map()

  for (const file of readdirSync(scriptPages).filter(file => file.endsWith('.js'))) {
    const name = basename(file, '.js')
    entryPoints.push({ in: join(scriptPages, file), out: `js/${name}` })
    pageScripts.set(name, `/js/${file}`)
  }

  await build({ entryPoints, outdir: staging, bundle: true, format: 'esm' })

  for (const file of readdirSync(pages).filter(file => file.endsWith('.pug'))) {
    const name = basename(file, '.pug')
    const html = pug.renderFile(join(pages, file), { site, pageScript: pageScripts.get(name) })
    writeFileSync(join(staging, `${name}.html`), html + '\n')
  }

  rmSync(output, { recursive: true, force: true })
  renameSync(staging, output)
  console.log('Built site in public/')
} finally {
  rmSync(staging, { recursive: true, force: true })
}
