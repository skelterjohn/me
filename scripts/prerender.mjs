import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const distDir = join(__dirname, '../dist')
const serverDir = join(distDir, 'server')

const pages = [
  { html: join(distDir, 'index.html'), ssr: 'main/entry-server.js' },
  {
    html: join(distDir, 'subitosfz/index.html'),
    ssr: 'subitosfz/entry-server-subitosfz.js',
  },
  {
    html: join(distDir, 'relily/index.html'),
    ssr: 'relily/entry-server-relily.js',
  },
]

const root = '<div id="root"></div>'

for (const page of pages) {
  const { render } = await import(
    pathToFileURL(join(serverDir, page.ssr)).href
  )
  const appHtml = render()
  const template = readFileSync(page.html, 'utf8')

  if (!template.includes(root)) {
    console.error(`prerender: expected #root in ${page.html}`)
    process.exit(1)
  }

  writeFileSync(page.html, template.replace(root, `<div id="root">${appHtml}</div>`))
  console.log(`prerender: injected static markup into ${page.html}`)
}

rmSync(serverDir, { recursive: true, force: true })
