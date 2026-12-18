import PDFDocument from 'pdfkit'
import { absolute, profile, jobs, skills, period } from './data/profile'
import { caseStudies, casePath, groups } from './data/projects'

const links = [profile.url, profile.profiles.LinkedIn, profile.profiles.GitHub]
const skillGroups = Object.entries(skills)

export function textCV() {
  return [
    profile.name,
    profile.role,
    profile.focus,
    profile.email,
    ...links,
    profile.profiles.Telegram,
    '',
    profile.summary,
    '',
    'EXPERIENCE',
    ...jobs.flatMap((job) => [
      '',
      [job.role, job.company, period(job)].join(' | '),
      ...job.highlights.map((line) => '- ' + line),
    ]),
    '',
    'TECHNICAL SKILLS',
    ...skillGroups.map(([name, list]) => name + ' — ' + list.join(', ')),
    '',
    'EDUCATION',
    profile.education,
    '',
    'ENGINEERING CASE STUDIES',
    ...caseStudies.flatMap((study) => [
      '',
      study.headline,
      study.description,
      study.stack.join(', '),
      absolute(casePath(study)),
    ]),
    ...groups.flatMap((group) => [
      '',
      group.title.toUpperCase(),
      ...group.items.flatMap((item) => [
        '',
        item.name,
        item.description,
        item.stack.join(', '),
        ...(item.url ? [item.url] : []),
        ...Object.entries(item.sources ?? {}).map(([label, url]) => label + ' — ' + url),
      ]),
    ]),
    '',
  ].join('\n')
}

export async function pdfCV() {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 33,
    lang: 'en',
    bufferPages: true,
    info: { Title: profile.name + ' | ' + profile.role, Author: profile.name },
  })
  const chunks: Buffer[] = []
  const result = new Promise<Buffer>((resolve, reject) => {
    doc.on('data', (chunk) => chunks.push(chunk))
    doc.on('end', () => resolve(Buffer.concat(chunks)))
    doc.on('error', reject)
  })

  const ink = '#182034'
  const accent = '#4935b8'
  const left = doc.page.margins.left
  const right = doc.page.width - doc.page.margins.right
  const font = (size: number, bold = false, color = ink) =>
    doc
      .font(bold ? 'Helvetica-Bold' : 'Helvetica')
      .fontSize(size)
      .fillColor(color)

  function section(title: string) {
    doc.y += 10
    font(10.7, true, accent).text(title, left, doc.y, { characterSpacing: 1 })
    doc
      .moveTo(left, doc.y + 1)
      .lineTo(right, doc.y + 1)
      .lineWidth(0.65)
      .stroke('#c9c8df')
    doc.y += 7
  }

  font(27, true).text(profile.name)
  font(15, true, accent).text(profile.role)
  doc.y += 1
  font(10.3, true).text(profile.focus)
  doc.y += 5
  font(10.3).text(profile.email, { link: 'mailto:' + profile.email })
  links.forEach((url, index) => {
    const label = url.replace('https://', '').replace(/\/$/, '')
    font(10.3).text(label, { link: url, continued: index !== links.length - 1 })
    if (index !== links.length - 1) doc.text('     /     ', { link: null, continued: true })
  })
  doc.y += 7
  font(11).text(profile.summary, { lineGap: 1.2 })
  section('EXPERIENCE')
  for (const job of jobs) {
    const y = doc.y
    font(11.8, true).text(job.role + '  |  ' + job.company, left, y)
    font(10, false, '#434961').text(period(job), left, y + 1, { align: 'right' })
    doc.y += 2
    for (const point of job.highlights) {
      const y = doc.y
      font(10.5).text('•', left, y)
      doc.text(point, left + 11, y, { lineGap: 1.2 })
      doc.y += 2
    }
    doc.y += 5
  }
  section('TECHNICAL SKILLS')
  for (const [title, list] of skillGroups) {
    font(10.1, true).text(title + '  ', { continued: true })
    font(10.1).text(list.join(', '))
    doc.y += 2
  }
  section('EDUCATION')
  font(10.3).text(profile.education)
  doc.y += 8
  const projectUrl = absolute('/projects/')
  font(10.3, true, accent).text(
    'Case studies and full project list  /  ' + projectUrl.replace('https://', ''),
    { link: projectUrl },
  )
  if (doc.bufferedPageRange().count !== 1)
    throw new Error('CV exceeds one page. Review the content and layout.')
  doc.end()
  return result
}
