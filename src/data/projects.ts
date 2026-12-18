type Project = {
  name: string
  description: string
  stack: string[]
  url?: string
  sources?: Record<string, string>
}

export type CaseStudy = Project & {
  slug: string
  context: string
  jobId?: string
  headline: string
  sections: { title: string; text: string }[]
  cover?: 'review' | 'insider' | 'gaming'
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'ai-code-review',
    name: 'AI code review',
    headline: 'AI code review for GitLab merge requests',
    jobId: 'gaming',
    context: 'Developer tools · Current role',
    description:
      'I integrated a self-hosted Qwen model into GitLab CI to review code changes and post comments directly on merge requests.',
    stack: ['GitLab CI', 'Qwen', 'Docker', 'Python'],
    cover: 'review',
    sections: [
      {
        title: 'Reviewing the diff',
        text: 'I set up OpenCodeReview on a Docker runner and connected it to a local Qwen3-27B large language model (LLM) through an OpenAI-compatible API. The review job sends the changed code and project rules to the model. Developers see the findings next to the lines they are reviewing.',
      },
      {
        title: 'Keeping comments actionable',
        text: 'The model sometimes returned invalid JSON. I worked on the Python review pipeline to split large changes into smaller requests, validate the responses and cache completed work. On one merge request, the pipeline published 10 inline comments. A developer still decides which suggestions to act on.',
      },
      {
        title: 'Testing cross-file analysis',
        text: 'A change in one component can affect code outside the diff. I tested a separate agent that could inspect related files. Large requests hit context and rate limits, so I kept cross-file analysis experimental. The working integration reviews the diff.',
      },
    ],
  },
  {
    slug: 'generative-ai-email',
    name: 'AI email writing',
    headline: 'Generative AI in the Insider email editor',
    context: 'Insider · Marketing SaaS',
    jobId: 'insider',
    description:
      'I built a reusable Vue interface that lets marketers generate subject lines and preview text while editing an email campaign.',
    stack: ['Vue.js', 'TypeScript', 'Generative AI'],
    cover: 'insider',
    sections: [
      {
        title: 'Two pieces of copy, one workflow',
        text: 'A recipient sees the subject line and a short preview, called a preheader, together in the inbox. I integrated text generation into the editor so marketers could work on both fields in the context of their campaign.',
      },
      {
        title: 'A shared interface',
        text: 'My responsibility was the frontend integration. I built the interaction as a reusable Vue component so other product teams could offer the same generation workflow without building their own UI for it.',
      },
      {
        title: 'Part of a wider campaign product',
        text: 'I also worked on the editors for promotional and transactional campaigns, sender management, Gmail promotion annotations and AMP email templates. These tools supported the rest of the workflow from preparing a message to choosing how it would appear in the inbox.',
      },
    ],
  },
  {
    slug: 'react-phaser',
    name: 'Shared game controls',
    headline: 'A React interface shared by Phaser games',
    context: 'Frontend architecture · Current role',
    jobId: 'gaming',
    description:
      'I built shared controls for placing bets, configuring autoplay and sharing replays across desktop and mobile games.',
    stack: ['React', 'TypeScript', 'Phaser', 'Redux'],
    cover: 'gaming',
    sections: [
      {
        title: 'One interface across games',
        text: 'Phaser runs each game. A React interface displays the controls, and Redux holds the UI state. I worked on the events that connect the game engine to the shared controls so each game can configure the options it supports.',
      },
      {
        title: 'Keeping interactions separate',
        text: 'On a replay banner, the same click could copy a link and close the banner behind it. I isolated the copy action and checked both the initial button and its confirmation state. Players can copy the link again without leaving the banner.',
      },
      {
        title: 'Checking variations',
        text: 'I used Storybook to review control states and layout changes independently. I also checked how the controls behave at different screen sizes and orientations inside the game.',
      },
    ],
  },
  {
    slug: 'ai-design-system',
    name: 'Claude and Storybook',
    headline: 'React components with Claude, Figma and Storybook',
    jobId: 'gaming',
    context: 'AI-assisted development · Current role',
    description:
      'I created a React and Storybook sandbox and documented how designers and engineers can use Claude to draft UI components.',
    stack: ['Claude', 'Figma', 'React', 'TypeScript', 'Storybook'],
    sections: [
      {
        title: 'Working in a separate sandbox',
        text: 'Designers needed to try component ideas without access to the production application. I set up a separate repository for Storybook and provided the component examples, styling conventions and mock data needed to work there.',
      },
      {
        title: 'Giving Claude project context',
        text: 'I wrote a guide for generating drafts from Figma. It tells Claude where components and stories belong, how to reuse styles and how to represent loading, disabled, empty and error states. The stories use mocks instead of connecting to live services.',
      },
      {
        title: 'Reviewing the draft',
        text: 'The workflow calls for a local Storybook preview, a static build and developer review before a merge request. Reviewers can compare the component with the design and inspect individual states before integrating it into the application.',
      },
    ],
  },
  {
    slug: 'local-coding-assistant',
    name: 'Local coding assistant',
    headline: 'A local AI coding assistant for PhpStorm',
    context: 'Independent engineering project',
    description:
      'I connected OpenCode to PhpStorm and ran Qwen3-Coder locally with Ollama to explore unfamiliar code across a mixed technology stack.',
    stack: ['Ollama', 'OpenCode', 'Qwen3-Coder', 'ACP'],
    sections: [
      {
        title: 'Connecting the editor and model',
        text: 'I ran Qwen3-Coder 30B on Apple Silicon through Ollama. I configured OpenCode as the coding agent and connected it to PhpStorm through the Agent Client Protocol (ACP).',
      },
      {
        title: 'Checking answers against the repository',
        text: 'I asked the agent to map a project that combined React, Phaser and PHP. I watched it search the repository and read files, then checked the paths it cited. This gave me a way to evaluate its answers against the code I was working on.',
      },
    ],
  },
]

export const casePath = (study: CaseStudy) => '/projects/' + study.slug + '/'
const github = (repo: string) => 'https://github.com/glebovanton/' + repo

export const groups: { id: string; title: string; items: Project[] }[] = [
  {
    id: 'platforms',
    title: 'Platforms and product engineering',
    items: [
      {
        name: 'Multilingual gaming website',
        description:
          'Led a Next.js migration, worked on caching and code splitting, and integrated forms with a Laravel API.',
        stack: ['Next.js', 'React', 'Laravel', 'Docker'],
      },
      {
        name: 'Event and exhibition sites',
        description:
          'Built localized event pages with interactive venue maps, meeting forms and reusable sections managed through a CMS.',
        stack: ['Next.js', 'TypeScript', 'React'],
      },
      {
        name: 'Player accounts and administration',
        description:
          'Implemented account verification, password recovery, transactional email and controls for ordering featured games.',
        stack: ['React', 'Laravel', 'SMTP'],
      },
      {
        name: 'Staging and release checks',
        description:
          'Updated container images and dependencies on a test environment and checked the account flows before release.',
        stack: ['Docker', 'PHP', 'Nginx', 'GitLab CI/CD'],
      },
      {
        name: 'Telegram Mini App',
        description:
          'Helped build and launch a gaming platform that players can open inside Telegram.',
        stack: ['Telegram Mini Apps', 'JavaScript'],
      },
      {
        name: 'Game integration sandbox',
        description:
          'Tested the shared React interface inside Phaser games and investigated scaling, orientation and audio issues.',
        stack: ['Phaser', 'React', 'Redux'],
      },
      {
        name: 'Insider campaign tools',
        description:
          'Built email campaign editors and tools for managing senders, RSS campaigns and templates. Improved page loading and investigated production errors.',
        stack: ['Vue.js', 'Vuex', 'Sentry'],
        url: 'https://insiderone.com/',
      },
      {
        name: 'POLITICO Pro and Regulatory Compass',
        description:
          'Built accessible interfaces for policy monitoring, personalized content and tracking the priority of proposed rules.',
        stack: ['Vue.js', 'Storybook', 'Jest'],
        url: 'https://www.politicopro.com/about/',
      },
      {
        name: 'Beyond Time Comics',
        description: 'Developed a single-page store with an integrated comics reader.',
        stack: ['Vue.js', 'Vuex'],
        url: 'https://beyondtimecomics.com/',
      },
    ],
  },
  {
    id: 'websites',
    title: 'Client websites and earlier work',
    items: [
      {
        name: 'Exclusive Bar',
        description:
          'Worked on the Vue site and the newer Next.js version, including wedding service pages, metadata, form handling and deployment checks.',
        stack: ['Vue.js', 'Next.js', 'Technical SEO'],
        url: 'https://exclusivebar.by/',
      },
      {
        name: 'Reset Classic Bar',
        description:
          'Migrated a Nuxt site to a static Next.js build and worked on its responsive slider and service pages.',
        stack: ['Next.js', 'TypeScript', 'React'],
        url: 'https://resetbar.by/',
        sources: { 'Reset source code': github('resetbar_site') },
      },
      {
        name: 'Nevrida',
        description:
          'A multilingual website for the Nevrida music project and its storytelling series, with responsive imagery and statically generated pages.',
        stack: ['Next.js', 'TypeScript', 'GitHub Actions'],
        url: 'https://nevrida.by/',
        sources: { 'Nevrida source code': github('nevrida-site') },
      },
      {
        name: 'Cassette',
        description:
          'Worked on the Cassette website, its hosting migration, asset caching and compression checks.',
        stack: ['Vue.js', 'Quasar', 'GraphQL'],
        url: github('cassette_site'),
      },
      {
        name: 'Verba',
        description: 'Built and tested frontend components for a network of clinics.',
        stack: ['Vue.js', 'Vuex', 'Jest'],
      },
      {
        name: 'Himmelzimmer, EndyMed, Aphid London and Swuden',
        description: 'Earlier freelance web projects for clients across several industries.',
        stack: ['HTML', 'CSS', 'JavaScript'],
      },
      {
        name: 'Noer',
        description: 'Early frontend work using Vue components, design files and a Webpack build.',
        stack: ['Vue.js', 'Webpack', 'Figma'],
      },
      {
        name: 'Earlier portfolio sites',
        description:
          'A collection of early website projects, including Selitski Aleksei, Elena Hodova and Korolenia.',
        stack: ['HTML', 'CSS'],
        sources: {
          'Selitski Aleksei': github('selitskialeksei'),
          'Elena Hodova': github('elena-hodova'),
          Korolenia: github('korolenia'),
        },
      },
    ],
  },
  {
    id: 'independent',
    title: 'Independent projects and hackathons',
    items: [
      {
        name: 'Fungi multiplayer game',
        description:
          'For this hackathon project I worked on the Node.js server, synchronized movement and attacks, and tracked player health and disconnects.',
        stack: ['Phaser', 'Express', 'Socket.IO'],
        url: github('Fungi-Hackaton-Atra-co'),
      },
      {
        name: 'Chronicling America',
        description:
          'A search interface for exploring Fortune 500 companies and viewing financial details, with a separate frontend build.',
        stack: ['Vue.js', 'PostgreSQL'],
        url: github('chronicling-america'),
        sources: { 'Frontend build': github('chronicling-america-fe') },
      },
      {
        name: 'Family Tree',
        description: 'A Next.js project for organizing family relationships.',
        stack: ['Next.js', 'TypeScript', 'Sass'],
        url: github('family-tree-app'),
      },
      {
        name: 'Xiaomi Community automation',
        description: 'A browser automation project using Puppeteer.',
        stack: ['JavaScript', 'Puppeteer'],
        url: github('xiaomi-community'),
      },
      {
        name: 'Engineering portfolio',
        description:
          'This site generates searchable HTML, project pages and a text-based PDF from shared TypeScript data.',
        stack: ['Vue.js', 'TypeScript', 'Vite'],
        url: github('glebovanton.github.io'),
      },
    ],
  },
  {
    id: 'learning',
    title: 'Engineering coursework',
    items: [
      {
        name: 'Cloud storefront and cart API',
        description:
          'Coursework at The Rolling Scopes School and EPAM covering an AWS storefront, a Node.js API and a checkout service.',
        stack: ['AWS', 'Nuxt', 'Express', 'NestJS'],
        sources: {
          'Cart API': github('rs-cart-api'),
          'Cloud course': github('cloud-development-course-initial'),
        },
      },
      {
        name: 'Home Library Service',
        description:
          'Two iterations of a TypeScript service for managing a music library, with API documentation and tests.',
        stack: ['NestJS', 'TypeScript', 'Jest'],
        sources: {
          'Q1 2024': github('nodejs2024Q1-service'),
          'Q3 2024': github('nodejs2024Q3-service'),
        },
      },
      {
        name: 'Node.js programming exercises',
        description: 'File manager, CRUD API, Node.js fundamentals and testing exercises.',
        stack: ['Node.js', 'JavaScript'],
        sources: {
          'File manager': github('nodejs-file-manager'),
          'CRUD API': github('nodejs-crud-api'),
          'Node.js basics': github('node-nodejs-basics'),
          Testing: github('basic-testing'),
        },
      },
      {
        name: 'GraphQL and WebSockets exercises',
        description: 'Course projects exploring API queries and real-time interaction.',
        stack: ['GraphQL', 'WebSockets'],
        sources: {
          GraphQL: github('rsschool-nodejs-task-graphql'),
          WebSockets: github('websockets-ui'),
        },
      },
      {
        name: 'DevOps and GitHub Actions',
        description:
          'Practice projects for building and deploying applications through CI workflows.',
        stack: ['GitHub Actions', 'Express', 'Nginx'],
        sources: {
          'GitHub Actions': github('devops-github-actions'),
          'Final project': github('final-project'),
        },
      },
    ],
  },
]
