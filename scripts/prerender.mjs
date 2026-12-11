import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const distIndex = join(__dirname, '../dist/index.html')
const serverDir = join(__dirname, '../dist/server')

const { render } = await import(
  pathToFileURL(join(serverDir, 'entry-server.js')).href
)

const appHtml = render()
const template = readFileSync(distIndex, 'utf8')
const root = '<div id="root"></div>'

if (!template.includes(root)) {
  console.error('prerender: expected #root in dist/index.html')
  process.exit(1)
}

writeFileSync(distIndex, template.replace(root, `<div id="root">${appHtml}</div>`))
rmSync(serverDir, { recursive: true, force: true })
console.log('prerender: injected static markup into dist/index.html')
