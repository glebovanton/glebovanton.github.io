# Anton Glebov · Portfolio

Vue renders the home page, About page, project directory and individual case studies to static HTML during the build. Vite compiles the browser code for theme switching, optional EmailJS and optional Google Analytics. The site, profile links, downloads and navigation work without JavaScript.

## Local development

Use the Node.js version in `.nvmrc` and the committed npm lockfile.

```sh
nvm install
nvm use
npm ci
npm run dev
```

`npm run check` runs Oxlint, type checking, the production build and the static site tests. Run `npm run preview` to inspect the result. Run `npm run format` to format source and tests.

TypeScript 6.0.3 is pinned for the current Vue type checker. Its Volar dependency requires TypeScript below 7. Upgrade the compiler and Vue type checker together once the complete chain supports it.

## Editing the profile

- Edit `src/data/profile.ts` for identity, employment dates, achievements, links, skills and professional focus. Keep the public company label generic where required. Verify quantitative results before publication.
- Edit `src/data/projects.ts` to add case studies and grouped projects. Each case study gets its own URL under `/projects/`. Use a matching `jobId` to link a case study to a role and a `cover` to feature it on the home page. List related public repositories in `sources`.
- Edit `src/Home.vue` and `src/About.vue` for the biographical text. Keep public descriptions of internal projects free of private repository links and configuration details.
- `src/render.ts` produces canonical metadata, Open Graph, JSON-LD, the sitemap, robots rules and the optional plain Markdown index for automated readers.
- `src/cv.ts` generates a selectable, single-column PDF and a plain text CV from the same data. The build reports overflow if the PDF no longer fits one page. Review the rendered result after changing content.
- `dist/` contains the publishable site. The production URLs assume the domain root. Update `profile.url` if the hostname changes.

## Integrations and deployment

For GitHub Pages, open **Settings → Secrets and variables → Actions → Secrets → New repository secret**. Set each value once per repository. Only the Pages build step receives the four settings. Pull request checks run without them. After changing a value, run the deployment workflow again to rebuild the static site.

| Repository secret | Value |
| --- | --- |
| `VITE_C_SERVICE` | EmailJS service ID (`service_id`) |
| `VITE_C_TEMPLATE` | EmailJS template ID (`template_id`) |
| `VITE_C_P_KEY` | EmailJS public key (`user_id`) |
| `VITE_GA_ID` | Optional Google Analytics 4 measurement ID (`G-…`) |

The browser receives these four public identifiers in the compiled site. Keep passwords, private API keys, OAuth tokens and other credentials out of `VITE_*` settings. Gmail authorization stays in EmailJS. This site does not use a Notion token.

For local testing, copy `.env.example` to an ignored `.env.local` file or keep your existing `.env`. Leave `.env.example` empty. The form appears only when all three EmailJS settings are present. Its template receives `contacts` and `message`. The email link works even when the form is disabled. Analytics stays off when the measurement ID is absent.

Use GitHub Actions as the Pages source. Pull requests to `main` run checks. Pushes to `main` and manual workflow runs build and deploy the contents of `dist/`. The workflow reads Node from `.nvmrc` and keeps the deployment artifact for one day.

## Verification

After a release, open `/`, `/about/`, `/projects/` and a case study directly, download `/Anton_Glebov_CV.pdf` and `/resume.txt`, and verify `/sitemap.xml`, `/robots.txt` and `/llms.txt`. Run mobile and desktop PageSpeed Insights against the deployed URL to include production hosting and third-party scripts.
