import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { absolute, downloads, profile, skills } from './data/profile'
import { caseStudies, casePath } from './data/projects'

const pages = new Map([
  [
    '/',
    {
      type: 'ProfilePage',
      title: `${profile.name} | ${profile.role} · Applied AI`,
      description: `${profile.name}, ${profile.role}. AI code review with local LLMs, generative AI for email, React, TypeScript and Next.js. Case studies and CV.`,
    },
  ],
  [
    '/about/',
    {
      type: 'AboutPage',
      title: `About ${profile.name} | AI and frontend architecture`,
      description: `How ${profile.name} builds AI developer tools, designs shared React interfaces and works with product teams across SaaS, media and gaming.`,
    },
  ],
  [
    '/projects/',
    {
      type: 'CollectionPage',
      title: `Engineering projects | ${profile.name}`,
      description: `Explore ${profile.name}’s AI integrations, GitLab CI automation, design systems, games, client websites and open-source projects.`,
    },
  ],
])
for (const study of caseStudies) {
  pages.set(casePath(study), {
    type: 'WebPage',
    title: study.headline + ' | ' + profile.name,
    description: study.description,
  })
}

export const routes = [...pages.keys()]
const escape = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
const person = {
  '@type': 'Person',
  '@id': absolute('#person'),
  name: profile.name,
  url: profile.url,
  jobTitle: profile.role,
  image: absolute(profile.portrait),
  sameAs: Object.values(profile.profiles),
}

export async function render(template: string, route: string) {
  const page = pages.get(route)
  if (!page) throw new Error('Unknown portfolio route ' + route)
  const { type, title, description } = page
  const url = absolute(route)
  const study = caseStudies.find((item) => casePath(item) === route)
  const index = {
    '@type': 'ItemList',
    name: 'Engineering case studies',
    itemListElement: caseStudies.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.headline,
      url: absolute(casePath(item)),
    })),
  }
  const mainEntity = study
    ? {
        '@type': 'TechArticle',
        '@id': url + '#article',
        headline: study.headline,
        description,
        url,
        author: person,
        inLanguage: 'en',
        keywords: study.stack,
        articleBody: study.sections.map((s) => s.title + '\n' + s.text).join('\n\n'),
      }
    : type === 'CollectionPage'
      ? index
      : {
          ...person,
          description: profile.summary,
          ...(route === '/' && { email: profile.email, knowsAbout: Object.values(skills).flat() }),
        }
  const schema = {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': url + '#page',
    url,
    name: title,
    description,
    inLanguage: 'en',
    mainEntity,
  }
  const head = `
    <title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}">
    <meta name="author" content="${escape(profile.name)}">
    <link rel="canonical" href="${url}">
    <link rel="alternate" type="text/plain" title="Text CV" href="${absolute(downloads.text)}">
    <link rel="alternate" type="application/pdf" title="PDF CV" href="${absolute(downloads.pdf)}">
    <meta property="og:type" content="${study ? 'article' : type === 'CollectionPage' ? 'website' : 'profile'}">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${escape(title)}">
    <meta property="og:description" content="${escape(description)}">
    <meta property="og:image" content="${person.image}">
    <meta property="og:image:alt" content="${escape(profile.name)}">
    <meta name="twitter:card" content="summary">
    <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`
  const body = await renderToString(createSSRApp(App, { route }))
  return template.replace('<!--head-->', () => head).replace('<!--page-->', () => body)
}

export const robots = `User-agent: *
Allow: /

Sitemap: ${absolute('/sitemap.xml')}
`
export const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((path) => '  <url><loc>' + absolute(path) + '</loc></url>').join('\n')}
</urlset>
`

export const llms = `# ${profile.name} — ${profile.role}

> ${profile.summary}

## Professional profile

- [Experience and skills](${profile.url}): ${profile.focus}.
- [Text CV](${absolute(downloads.text)}): Employment dates, responsibilities, skills and project directory.
- [Printable CV](${absolute(downloads.pdf)}): One-page PDF.
- [All projects](${absolute('/projects/')}): Commercial, independent and educational projects.
- [About ${profile.name}](${absolute('/about/')}): Engineering background and team leadership.
- [Contact](${absolute('#contact')}): Work inquiries and professional profiles.

## Case studies

${caseStudies.map((item) => `- [${item.headline}](${absolute(casePath(item))}): ${item.description}`).join('\n')}
`
