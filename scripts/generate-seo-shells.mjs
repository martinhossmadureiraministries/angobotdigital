import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createSeoShellHelpers } from './seo-shells-lib.mjs'

const repositoryRoot = fileURLToPath(new URL('..', import.meta.url))
const seoConfig = JSON.parse(readFileSync(resolve(repositoryRoot, 'seo.config.json'), 'utf8'))
const outputDirectory = resolve(repositoryRoot, 'dist')
const baseHtml = readFileSync(resolve(outputDirectory, 'index.html'), 'utf8')

const { addPageMetadata, syncStructuredData, buildSitemap, buildSitemapEntries, buildRobots, normalizePagePath } = createSeoShellHelpers(seoConfig, baseHtml)
const contact = JSON.parse(readFileSync(resolve(repositoryRoot, 'src/data/contact.json'), 'utf8'))

const renderShell = (page) => syncStructuredData(addPageMetadata(page), contact)

// The Google Search Console verification tag lives in index.html (baseHtml); every shell
// inherits it. Fail the build if someone removes it from the source template.
if (seoConfig.siteVerification?.google && !baseHtml.includes(`content="${seoConfig.siteVerification.google}"`)) {
  throw new Error('index.html must contain the google-site-verification meta tag configured in seo.config.json')
}

if (!Array.isArray(seoConfig.pages) || seoConfig.pages.length === 0) {
  throw new Error('seo.config.json: pages must contain at least one route')
}

const seenPaths = new Set()
const seenFiles = new Set()
for (const page of seoConfig.pages) {
  const normalizedPath = normalizePagePath(page.path)
  if (seenPaths.has(normalizedPath)) throw new Error(`seo.config.json: duplicate route ${page.path}`)
  if (seenFiles.has(page.file)) throw new Error(`seo.config.json: duplicate output file ${page.file}`)
  if (!/^[\w-]+\.html$/.test(page.file)) throw new Error(`seo.config.json: invalid output file ${page.file}`)
  if (!page.title || !page.description) throw new Error(`seo.config.json: title and description are required for ${page.path}`)
  if (page.private === true && page.indexable !== false) throw new Error(`seo.config.json: private route ${page.path} must set indexable:false`)
  seenPaths.add(normalizedPath)
  seenFiles.add(page.file)
}

const today = new Date().toISOString().slice(0, 10)

for (const page of seoConfig.pages) {
  writeFileSync(resolve(outputDirectory, page.file), renderShell(page))
  console.log(`Generated SEO HTML: ${page.path} -> dist/${page.file}`)
}

// Blog articles get their own HTML shells so crawlers and social previews receive the
// article title, description and cover image before the client-side bundle runs.
const blogPosts = JSON.parse(readFileSync(resolve(repositoryRoot, 'src/data/blogPosts.json'), 'utf8'))
if (Array.isArray(blogPosts) && blogPosts.length > 0) {
  mkdirSync(resolve(outputDirectory, 'blog'), { recursive: true })
  for (const post of blogPosts) {
    if (!post.slug || !/^[\w-]+$/.test(post.slug)) throw new Error(`Invalid blog slug: ${post.slug}`)
    const shell = renderShell({
      path: `/blog/${post.slug}`,
      title: post.seoTitle ?? `${post.title} | Blog da ANGOBOT DIGITAL AO`,
      description: post.description,
      ogImage: post.cover?.src,
      ogImageAlt: post.cover?.alt,
      ogType: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? undefined,
    })
    writeFileSync(resolve(outputDirectory, 'blog', `${post.slug}.html`), shell)
    console.log(`Generated SEO HTML: /blog/${post.slug} -> dist/blog/${post.slug}.html`)
  }
}

// Branded 404 page used by Vercel for unmatched routes (e.g. /blog/<slug-inexistente>),
// rendered as a real 404 status with noindex metadata.
const notFoundShell = renderShell({
  path: '/404',
  title: 'Página não encontrada | ANGOBOT DIGITAL AO',
  description: 'O endereço pedido não foi encontrado. Volte ao início da ANGOBOT DIGITAL AO.',
  indexable: false,
  noCanonical: true,
})
writeFileSync(resolve(outputDirectory, '404.html'), notFoundShell)
console.log('Generated SEO HTML: 404 -> dist/404.html')

const finalSitemapEntries = buildSitemapEntries(
  seoConfig.pages,
  Array.isArray(blogPosts) ? blogPosts : [],
  today,
)
writeFileSync(resolve(outputDirectory, 'sitemap.xml'), buildSitemap(finalSitemapEntries))
writeFileSync(resolve(outputDirectory, 'robots.txt'), buildRobots(seoConfig.disallow ?? []))
console.log(`Generated sitemap.xml (${finalSitemapEntries.length} URLs) and robots.txt`)
console.log(finalSitemapEntries.map((entry) => `  - ${entry.path}`).join('\n'))
