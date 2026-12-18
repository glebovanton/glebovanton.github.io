export const profile = {
  name: 'Anton Glebov',
  role: 'Senior Software Engineer',
  focus: 'Applied AI · Frontend Architecture · Developer Tools',
  url: 'https://glebovanton.com/',
  portrait: '/images/anton-glebov.jpg',
  email: 'workglebov@gmail.com',
  profiles: {
    LinkedIn: 'https://www.linkedin.com/in/anton-glebov/',
    GitHub: 'https://github.com/glebovanton/',
    Telegram: 'https://t.me/workglebov',
  },
  summary:
    'I’ve built web applications since 2016. I integrated a local LLM into GitLab code review, built AI writing tools at Insider and developed shared game controls with React and TypeScript.',
  education:
    'Degree in Design Engineering. Training at EPAM, The Rolling Scopes School and TeachMeSkills.',
}

export const downloads = { pdf: '/Anton_Glebov_CV.pdf', text: '/resume.txt' }
export const absolute = (path: string) => new URL(path, profile.url).href

export const skills = {
  'Applied AI': [
    'Generative AI',
    'LLM integration',
    'AI code review',
    'Qwen',
    'Ollama',
    'OpenCode',
    'Claude',
  ],
  'Frontend architecture': [
    'React',
    'TypeScript',
    'Next.js',
    'Vue.js',
    'JavaScript',
    'Redux',
    'Phaser',
    'Storybook',
  ],
  'Backend & APIs': [
    'Node.js',
    'Python',
    'Express',
    'NestJS',
    'PHP',
    'Laravel',
    'REST APIs',
    'GraphQL',
    'PostgreSQL',
  ],
  Infrastructure: ['Docker', 'GitLab CI/CD', 'GitHub Actions', 'Nginx', 'AWS', 'Cloudflare'],
  'Quality & performance': [
    'Jest',
    'Vitest',
    'BrowserStack',
    'Sentry',
    'Accessibility',
    'Technical SEO',
  ],
}

type Job = {
  id: string
  role: string
  company: string
  url?: string
  start: string
  end?: string
  highlights: string[]
}

export const jobs: Job[] = [
  {
    id: 'gaming',
    role: 'Senior Software Developer',
    company: 'iGaming & entertainment',
    start: 'Dec 2024',
    highlights: [
      'Integrated AI code review into GitLab CI with OpenCodeReview, Docker and a self-hosted Qwen LLM. Added JSON validation to the Python pipeline before posting inline comments on merge requests.',
      'Set up a Storybook sandbox and documented how to use Claude to draft React components from Figma designs. Designers and engineers could review each UI state with mock data.',
      'Built shared React and Redux controls for Phaser games, including bet selection, autoplay and replay sharing across mobile and desktop.',
      'Led a migration to Next.js and cut initial load times by over 60% with caching and code splitting.',
      'Implemented email verification and password resets in React and Laravel. Added server-side spam protection to public forms.',
      'Shipped multilingual sites and a Telegram Mini App. Managed Docker builds, mentored developers and led sprint planning.',
    ],
  },
  {
    id: 'insider',
    role: 'Frontend Developer',
    company: 'Insider',
    url: 'https://insiderone.com/',
    start: 'Dec 2021',
    end: 'Dec 2024',
    highlights: [
      'Built a reusable Vue interface for generative AI in email campaigns. Marketers could generate subject lines and preheaders inside the editor.',
      'Reduced page load time from 30 seconds to under 3 seconds with caching and frontend optimizations.',
      'Developed promotional and transactional campaign editors, sender management and AMP email templates. Investigated production errors in Sentry.',
    ],
  },
  {
    id: 'politico',
    role: 'Frontend Developer',
    company: 'POLITICO Pro',
    url: 'https://www.politicopro.com/about/',
    start: 'Aug 2019',
    end: 'Dec 2021',
    highlights: [
      'Built Vue components for Regulatory Compass so policy teams could prioritize proposed rules and record their position on each one.',
      'Improved accessibility and tested shared components with Storybook, Jest and BrowserStack.',
    ],
  },
  {
    id: 'comics',
    role: 'Full Stack Developer',
    company: 'Beyond Time Comics',
    url: 'https://beyondtimecomics.com/',
    start: 'Jul 2018',
    end: 'Dec 2019',
    highlights: [
      'Built a comics store and browser-based reader from scratch using Vue.js and Vuex.',
    ],
  },
  {
    id: 'freelance',
    role: 'Freelance Frontend Developer',
    company: 'Independent projects',
    start: '2016',
    end: '2019',
    highlights: [
      'Built sites for Exclusive Bar, Cassette and other clients using HTML, CSS and JavaScript.',
    ],
  },
]

export const period = (job: Job) => [job.start, job.end ?? 'Present'].join(' – ')
