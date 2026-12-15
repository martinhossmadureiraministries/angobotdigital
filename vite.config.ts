import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// During development/preview the dev server is exposed on 0.0.0.0 so it can be accessed
// through sandbox preview URLs. Only well-known local hosts plus the sandbox preview domains
// are accepted; extend this list when using another tunnel.
const allowedHosts = ['localhost', '127.0.0.1', '.e2b.app', '.vercel.app']
const distDirectory = resolve(__dirname, 'dist')

// Mirrors the rewrites in vercel.json so `npm run preview` resolves /templates, /universo,
// /blog and /blog/:slug exactly like production.
function cleanUrlRewrites(): Plugin {
  const rewrite = (url: string) => {
    const [pathname, query] = url.split('?')
    const suffix = query ? `?${query}` : ''
    const clean = pathname.replace(/\/+$/, '') || '/'
    if (clean === '/templates') return `/templates.html${suffix}`
    if (clean === '/universo') return `/universo.html${suffix}`
    if (clean === '/blog') return `/blog.html${suffix}`
    const postMatch = /^\/blog\/([\w-]+)$/.exec(clean)
    if (postMatch && existsSync(resolve(distDirectory, 'blog', `${postMatch[1]}.html`))) {
      return `/blog/${postMatch[1]}.html${suffix}`
    }
    return url
  }

  return {
    name: 'angobot-preview-rewrites',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) req.url = rewrite(req.url)
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), cleanUrlRewrites()],
  server: {
    host: '0.0.0.0',
    allowedHosts,
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts,
  },
})
