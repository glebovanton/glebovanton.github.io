import { test } from 'node:test'
import { parseEnv } from 'node:util'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { downloads, profile, jobs, period, skills } from '../src/data/profile.ts'

import { caseStudies, casePath, groups } from '../src/data/projects.ts'
const read = (path) => readFileSync('dist/' + path, 'utf8')
const routes = ['/', '/about/', '/projects/', ...caseStudies.map(casePath)]
const pages = Object.fromEntries(routes.map((path) => [path, read(path.slice(1) + 'index.html')]))
const site = new URL(profile.url)
const resume = read(downloads.text.slice(1))
const sitemap = read('sitemap.xml')

for (const [path, html] of Object.entries(pages)) {
  test(path + ' contains standalone HTML and metadata', () => {
    const url = new URL(path, site).href
    assert.equal(html.match(/<h1\b/g)?.length, 1)
    assert.match(html, /<main [^>]+>.+<\/main>/s)
    assert.ok(html.includes('rel="canonical" href="' + url + '"'))
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'))
    assert.doesNotMatch(html, /noindex|<!--page-->|\/node_modules\//i)
    const json = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)
    assert.ok(json)
    const schema = JSON.parse(json[1])
    assert.equal(schema.url, url)
    if (path === '/projects/') {
      assert.equal(schema['@type'], 'CollectionPage')
      assert.equal(schema.mainEntity['@type'], 'ItemList')
      assert.deepEqual(
        schema.mainEntity.itemListElement.map((item) => item.url),
        caseStudies.map((item) => new URL(casePath(item), site).href),
      )
      return
    }
    const study = caseStudies.find((item) => casePath(item) === path)
    if (study) {
      assert.equal(schema.mainEntity['@type'], 'TechArticle')
      assert.equal(schema.mainEntity.headline, study.headline)
      assert.equal(schema.mainEntity.author.name, profile.name)
      assert.deepEqual(schema.mainEntity.keywords, study.stack)
      return
    }
    assert.equal(schema.mainEntity.name, profile.name)
    assert.equal(schema.mainEntity.jobTitle, profile.role)
    assert.deepEqual(schema.mainEntity.sameAs, Object.values(profile.profiles))
    assert.equal(schema['@type'], path === '/' ? 'ProfilePage' : 'AboutPage')
  })

  test(path + ' links to real local files and unique anchors', () => {
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id)
    assert.equal(new Set(ids).size, ids.length)
    for (const [, value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = new URL(value, new URL(path, site))
      if (url.origin !== site.origin) continue
      if (url.hash)
        assert.ok(pages[url.pathname]?.includes('id="' + url.hash.slice(1) + '"'), value)
      assert.ok(pages[url.pathname] || existsSync('dist' + url.pathname), value)
    }
    for (const [tag] of html.matchAll(/<img\b[^>]+>/g)) {
      assert.match(tag, / alt="/)
      assert.match(tag, / width="\d+"/)
      assert.match(tag, / height="\d+"/)
    }
  })
}

test('recruiters see all jobs and skills without JavaScript', () => {
  const body = pages['/'].split('<body>')[1].replaceAll('&amp;', '&').replaceAll('&#39;', "'")
  const facts = [
    profile.name,
    profile.role,
    profile.email,
    profile.summary,
    ...Object.values(skills).flat(),
    ...jobs.flatMap((job) => [job.company, job.role, period(job), ...job.highlights]),
  ]
  for (const fact of facts) {
    assert.ok(body.includes(fact), fact)
    assert.ok(resume.includes(fact), fact)
  }
  assert.ok(read(downloads.pdf.slice(1)).startsWith('%PDF-'))
  assert.match(read('robots.txt'), /User-agent: \*\nAllow: \/\n/)
  assert.ok(read('robots.txt').includes(new URL('sitemap.xml', site).href))
  assert.ok(read('llms.txt').includes(new URL(downloads.text, site).href))
})

test('no legacy integrations or unexpected client bundle growth', () => {
  const scripts = readdirSync('dist/assets').filter((path) => path.endsWith('.js'))
  const js = scripts.map((name) => read('assets/' + name)).join('')
  assert.ok(js.length > 0 && Buffer.byteLength(js) < 6000)
  const forbidden = /api\.notion\.com|\b(?:ntn_|secret_)[a-z\d]{20}|html2canvas|html2pdf/i
  assert.ok(
    !forbidden.test(js + Object.values(pages).join('')),
    'Unexpected legacy content in the site',
  )
})

test('all case studies are discoverable and listed in the plain text CV', () => {
  const index = pages['/projects/'].split('<body>')[1].replaceAll('&amp;', '&')
  for (const item of caseStudies) {
    const path = casePath(item)
    assert.ok(index.includes('href="' + path + '"'))
    assert.ok(read('llms.txt').includes(new URL(path, site).href))
    assert.ok(resume.includes(item.headline))
    assert.ok(pages[path].split('<body>')[1].includes(item.headline.replaceAll('&', '&amp;')))
  }
  for (const { items } of groups)
    for (const { name, sources } of items) {
      assert.ok(index.includes(name), name)
      assert.ok(resume.includes(name), name)
      for (const url of Object.values(sources ?? {})) {
        assert.ok(index.includes('href="' + url + '"'), url)
        assert.ok(resume.includes(url), url)
      }
    }
})
test('current engineering role shows concrete AI work in HTML and text', () => {
  const current = jobs.find((job) => !job.end)
  const html = pages['/'].split('id="' + current.id + '"')[1].split('</article>')[0]
  assert.ok(html.includes('OpenCodeReview') && html.includes('Claude'))
  assert.ok(resume.includes(profile.focus))
  assert.ok(pages['/'].includes(profile.focus.replaceAll('&', '&amp;')))
  assert.equal(new Set(routes).size, routes.length)
  assert.equal(sitemap.match(/<loc>/g).length, routes.length)
  assert.doesNotMatch(
    Object.values(pages).join('') + sitemap + resume + read('llms.txt'),
    /sound engineer|glebovanton\.github\.io\//i,
  )
})

test('each professional case study is linked from the correct job', () => {
  for (const study of caseStudies.filter((item) => item.jobId)) {
    assert.ok(jobs.some((job) => job.id === study.jobId))
    const job = pages['/'].split('id="' + study.jobId + '"')[1].split('</article>')[0]
    assert.ok(job.includes('href="' + casePath(study) + '"'), study.slug)
  }
})

test('publish settings use GitHub secrets and the local example has no values', () => {
  const example = parseEnv(readFileSync('.env.example', 'utf8'))
  const workflow = readFileSync('.github/workflows/deploy.yml', 'utf8')
  const client = readFileSync('src/client.ts', 'utf8')
  const names = new Set([...client.matchAll(/import\.meta\.env\.(VITE_\w+)/g)].map((m) => m[1]))
  assert.deepEqual(new Set(Object.keys(example)), names)
  for (const name of names) {
    assert.ok(example[name] === '', name + ' must be empty in .env.example')
    assert.ok(workflow.includes(name + ': ${{ secrets.' + name + ' }}'), name)
  }
  assert.ok(!/\bG-[A-Z0-9]{6,}\b/.test(workflow + client), 'Use the configured measurement ID')
})
