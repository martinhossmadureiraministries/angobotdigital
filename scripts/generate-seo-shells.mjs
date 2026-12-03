import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repositoryRoot = fileURLToPath(new URL('..', import.meta.url))
const seoConfig = JSON.parse(readFileSync(resolve(repositoryRoot, 'seo.config.json'), 'utf8'))
const outputDirectory = resolve(repositoryRoot, 'dist')
const baseHtml = readFileSync(resolve(outputDirectory, 'index.html'), 'utf8')

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function replaceTag(html, pattern, replacement, tagName) {
  if (!pattern.test(html)) throw new Error(`Could not find ${tagName} in generated index.html`)
  return html.replace(pattern, replacement)
}

function addPageMetadata(page) {
  const canonical = `${seoConfig.siteOrigin}${page.path === '/' ? '/' : page.path}`
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  let html = baseHtml

  html = replaceTag(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, 'title')
  html = replaceTag(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${description}" />`, 'description')
  html = replaceTag(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonical}" />`, 'canonical')
  html = replaceTag(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`, 'Open Graph title')
  html = replaceTag(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${description}" />`, 'Open Graph description')
  html = replaceTag(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${canonical}" />`, 'Open Graph URL')
  html = replaceTag(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${title}" />`, 'Twitter title')
  html = replaceTag(html, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${description}" />`, 'Twitter description')

  return html
}

for (const page of seoConfig.pages) {
  const outputPath = resolve(outputDirectory, page.file)
  writeFileSync(outputPath, addPageMetadata(page))
  console.log(`Generated SEO HTML: ${page.path} -> dist/${page.file}`)
}
