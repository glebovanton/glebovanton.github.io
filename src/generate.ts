import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { llms, render, robots, routes, sitemap } from './render'
import { downloads } from './data/profile'
import { pdfCV, textCV } from './cv'

const template = await readFile('dist/index.html', 'utf8')
for (const route of routes) {
  const dir = 'dist' + route
  await mkdir(dir, { recursive: true })
  await writeFile(dir + 'index.html', await render(template, route))
}
await writeFile('dist/robots.txt', robots)
await writeFile('dist/llms.txt', llms)
await writeFile('dist/sitemap.xml', sitemap)
await writeFile('dist' + downloads.text, textCV())
await writeFile('dist' + downloads.pdf, await pdfCV())
await copyFile('node_modules/@fontsource-variable/dm-sans/LICENSE', 'dist/dm-sans-license.txt')
