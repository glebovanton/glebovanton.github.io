import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { downloads } from './src/data/profile.ts'

export default defineConfig(({ isSsrBuild }) => ({
  build: { copyPublicDir: !isSsrBuild, modulePreload: false },
  plugins: [
    vue(),
    {
      name: 'portfolio-dev',
      apply: 'serve',
      async transformIndexHtml(html, context) {
        if (!context.server) return html
        const { render, routes } = await context.server.ssrLoadModule('/src/render.ts')
        const path = (context.originalUrl ?? '/').split('?')[0].replace(/index\.html$/, '')
        const route = path.endsWith('/') ? path : path + '/'
        return routes.includes(route) ? render(html, route) : html
      },
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          const path = req.url?.split('?')[0]
          if (path !== downloads.pdf && path !== downloads.text) return next()
          try {
            const { pdfCV, textCV } = await server.ssrLoadModule('/src/cv.ts')
            const pdf = path === downloads.pdf
            res.setHeader('Content-Type', pdf ? 'application/pdf' : 'text/plain; charset=utf-8')
            res.end(pdf ? await pdfCV() : textCV())
          } catch (error) {
            next(error)
          }
        })
      },
    },
  ],
}))
