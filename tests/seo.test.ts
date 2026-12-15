import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import seoConfig from '../seo.config.json'
import { createSeoShellHelpers } from '../scripts/seo-shells-lib.mjs'
import { getPageSeo, getCanonicalUrl, normalizePathname, SITE_ORIGIN } from '../src/lib/seo'
import { blogPosts } from '../src/data/blog'

const repoRoot = resolve(__dirname, '..')
const baseHtml = readFileSync(join(repoRoot, 'index.html'), 'utf8')

describe('SEO da aplicação', () => {
  it('normaliza barras finais, duplicadas e encoding', () => {
    expect(normalizePathname('/templates/')).toBe('/templates')
    expect(normalizePathname('//templates//')).toBe('/templates')
    expect(normalizePathname('/blog/artigo%20um')).toBe('/blog/artigo um')
    expect(normalizePathname('/')).toBe('/')
    expect(normalizePathname('///')).toBe('/')
    expect(normalizePathname('/%E0%A4%A')).toBe('/%E0%A4%A')
  })

  it('devolve SEO próprio para home, modelos, universo e blog', () => {
    expect(getPageSeo('/').indexable).toBe(true)
    expect(getPageSeo('/templates').title).toContain('Modelos')
    expect(getPageSeo('/universo').indexable).toBe(true)
    expect(getPageSeo('/blog').title).toContain('Blog')
    expect(getPageSeo('/blog/').title).toBe(getPageSeo('/blog').title)
  })

  it('devolve SEO de artigo para cada artigo do blog', () => {
    for (const post of blogPosts) {
      const seo = getPageSeo(`/blog/${post.slug}`)
      expect(seo.indexable).toBe(true)
      expect(seo.title).toBe(post.seoTitle ?? `${post.title} | Blog da ANGOBOT DIGITAL AO`)
      expect(seo.description).toBe(post.description)
      expect(seo.ogType).toBe('article')
      expect(seo.ogImage).toContain(post.cover.src)
    }
  })

  it('marca 404, redirects e rotas internas como não indexáveis', () => {
    expect(getPageSeo('/pagina-inexistente').indexable).toBe(false)
    expect(getPageSeo('/blog/artigo-inexistente').indexable).toBe(false)
    expect(getPageSeo('/templates/empresa').indexable).toBe(false)
    expect(getPageSeo('/preview/empresa').indexable).toBe(false)
    expect(getPageSeo('/admin').indexable).toBe(false)
    expect(getPageSeo('/admin/posts/novo').indexable).toBe(false)
    expect(getPageSeo('/admin').title).not.toBe(getPageSeo('/blog').title)
  })

  it('gera canonical absoluto a partir do siteOrigin', () => {
    expect(SITE_ORIGIN.endsWith('/')).toBe(false)
    expect(getCanonicalUrl('/')).toBe(`${SITE_ORIGIN}/`)
    expect(getCanonicalUrl('/blog/')).toBe(`${SITE_ORIGIN}/blog`)
  })
})

describe('gerador de shells SEO', () => {
  const helpers = createSeoShellHelpers(seoConfig, baseHtml)

  it('valida a origem configurada', () => {
    expect(() => createSeoShellHelpers({ ...seoConfig, siteOrigin: 'angobot.ao' }, baseHtml)).toThrow(/absolute URL/)
  })

  it('reescreve title, description, canonical, OG e Twitter', () => {
    const html = helpers.addPageMetadata({
      path: '/templates',
      title: 'Título <teste> & "aspas"',
      description: 'Descrição de teste',
    })
    expect(html).toContain('<title>Título &lt;teste&gt; &amp; &quot;aspas&quot;</title>')
    expect(html).toContain('<meta name="description" content="Descrição de teste" />')
    expect(html).toContain(`<link rel="canonical" href="${SITE_ORIGIN}/templates" />`)
    expect(html).toContain(`<meta property="og:url" content="${SITE_ORIGIN}/templates" />`)
    expect(html).toContain('<meta property="og:title" content="Título &lt;teste&gt; &amp; &quot;aspas&quot;" />')
    expect(html).toContain('<meta name="twitter:description" content="Descrição de teste" />')
  })

  it('aceita atributos em qualquer ordem e aspas simples no HTML base', () => {
    const reordered = baseHtml.replace(
      /<meta name="description" content="([^"]*)" \/>/,
      "<meta content='$1' name='description' />",
    )
    expect(reordered).not.toBe(baseHtml)
    const helpersReordered = createSeoShellHelpers(seoConfig, reordered)
    const html = helpersReordered.addPageMetadata({ path: '/', title: 'T', description: 'D' })
    expect(html).toContain("<meta content='D' name='description' />")
  })

  it('gera shell de artigo com imagem, datas e og:type article', () => {
    const post = blogPosts[0]
    const html = helpers.addPageMetadata({
      path: `/blog/${post.slug}`,
      title: 'Artigo',
      description: 'Descrição do artigo',
      ogImage: post.cover.src,
      ogImageAlt: post.cover.alt,
      ogType: 'article',
      publishedTime: post.publishedAt,
    })
    expect(html).toContain('<meta property="og:type" content="article" />')
    expect(html).toContain(`<meta property="og:image" content="${SITE_ORIGIN}${post.cover.src}" />`)
    expect(html).toContain(`<meta property="og:image:secure_url" content="${SITE_ORIGIN}${post.cover.src}" />`)
    expect(html).toContain(`<meta name="twitter:image" content="${SITE_ORIGIN}${post.cover.src}" />`)
    expect(html).toContain(`<meta property="article:published_time" content="${post.publishedAt}" />`)
    expect(html).toContain(`<meta property="og:image:alt" content="${post.cover.alt.replaceAll('"', '&quot;')}" />`)
  })

  it('gera sitemap com todas as páginas e artigos, incluindo lastmod', () => {
    const entries = [
      ...seoConfig.pages.map((page) => ({ path: page.path, lastmod: '2026-12-15' })),
      ...blogPosts.map((post) => ({ path: `/blog/${post.slug}`, lastmod: post.updatedAt ?? post.publishedAt })),
    ]
    const sitemap = helpers.buildSitemap(entries)
    expect(sitemap).toContain('<?xml version="1.0" encoding="UTF-8"?>')
    for (const entry of entries) {
      expect(sitemap).toContain(`<loc>${entry.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${entry.path}`}</loc>`)
      expect(sitemap).toContain(`<lastmod>${entry.lastmod.slice(0, 10)}</lastmod>`)
    }
    expect((sitemap.match(/<url>/g) ?? []).length).toBe(entries.length)
    expect((sitemap.match(/<lastmod>/g) ?? []).length).toBe(entries.length)
    expect(helpers.buildSitemap([{ path: '/' }])).not.toContain('<lastmod>')
  })

  it('sincroniza o JSON-LD estático com a origem e o contacto configurados', () => {
    const contact = JSON.parse(readFileSync(join(repoRoot, 'src/data/contact.json'), 'utf8')) as {
      whatsappE164: string
      email: string
      ministryEmail: string
    }
    const html = helpers.syncStructuredData(baseHtml, contact)
    const match = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)
    expect(match).toBeTruthy()
    const data = JSON.parse(match![1])
    const organization = data['@graph'].find((node: { '@type': string }) => node['@type'] === 'Organization')
    expect(organization['@id']).toBe(`${SITE_ORIGIN}/#organization`)
    expect(organization.url).toBe(`${SITE_ORIGIN}/`)
    expect(organization.telephone).toBe(contact.whatsappE164)
    expect(organization.contactPoint[0].telephone).toBe(contact.whatsappE164)
  })

  it('remove dimensões/tipo da imagem genérica quando o artigo tem capa própria', () => {
    const post = blogPosts[0]
    const html = helpers.addPageMetadata({
      path: `/blog/${post.slug}`,
      title: 'Artigo',
      description: 'Descrição do artigo',
      ogImage: post.cover.src,
      ogImageAlt: post.cover.alt,
      ogType: 'article',
      publishedTime: post.publishedAt,
    })
    expect(html).not.toContain('og:image:width')
    expect(html).not.toContain('og:image:height')
    expect(html).not.toContain('og:image:type')
    const homepage = helpers.addPageMetadata({ path: '/', title: 'T', description: 'D' })
    expect(homepage).toContain('og:image:width')
  })

  it('páginas de erro não expõem canonical nem og:url', () => {
    const html = helpers.addPageMetadata({
      path: '/404',
      title: 'Página não encontrada',
      description: 'Descrição',
      indexable: false,
      noCanonical: true,
    })
    expect(html).not.toContain('rel="canonical"')
    expect(html).not.toContain('og:url')
    expect(html).toContain('name="robots" content="noindex,follow"')
  })

  it('gera robots.txt com o sitemap da origem configurada e disallow para rotas privadas', () => {
    expect(helpers.buildRobots()).toContain(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`)
    const robots = helpers.buildRobots(seoConfig.disallow)
    expect(robots).toContain('Disallow: /admin')
    expect(robots).toContain('Disallow: /preview/')
    expect(robots).toContain('Disallow: /templates/')
    expect(helpers.buildRobots()).not.toContain('Disallow:')
  })

  it('buildSitemapEntries inclui páginas públicas, artigos e exclui noindex/privadas', () => {
    const pages = [
      { path: '/', title: 'Home', description: 'Desc', lastmod: '2026-12-15' },
      { path: '/blog', title: 'Blog', description: 'Desc' },
      { path: '/admin', title: 'Admin', description: 'Área interna', indexable: false, private: true },
      { path: '/rascunho', title: 'Rascunho', description: 'Desc', indexable: false },
      { path: '/sem-meta', title: '', description: '' },
    ]
    const entries = helpers.buildSitemapEntries(pages, blogPosts, '2026-12-15')
    const paths = entries.map((entry: { path: string }) => entry.path)
    expect(paths).toContain('/')
    expect(paths).toContain('/blog')
    expect(paths).not.toContain('/admin')
    expect(paths).not.toContain('/rascunho')
    expect(paths).not.toContain('/sem-meta')
    for (const post of blogPosts) expect(paths).toContain(`/blog/${post.slug}`)
    expect(entries.find((entry: { path: string }) => entry.path === '/')).toEqual({ path: '/', lastmod: '2026-12-15' })
    expect(entries.find((entry: { path: string }) => entry.path === '/blog')).toEqual({ path: '/blog', lastmod: '2026-12-15' })
  })

  it('a tag de verificação do Google está no HTML base e configurada', () => {
    expect(seoConfig.siteVerification.google).toBe('GGalWT3VH9NriHxz1WU8RKYBTYjbKmEXXbtN9tjT25I')
    expect(baseHtml).toContain('<meta name="google-site-verification" content="GGalWT3VH9NriHxz1WU8RKYBTYjbKmEXXbtN9tjT25I" />')
    expect(baseHtml).toContain('<link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />')
  })

  it('o seam do sitemap nunca indexa rotas de administração', () => {
    const entries = helpers.buildSitemapEntries(seoConfig.pages, blogPosts, '2026-12-15')
    for (const entry of entries) {
      expect(entry.path.startsWith('/admin')).toBe(false)
      expect(entry.path.startsWith('/preview/')).toBe(false)
      expect(entry.path.startsWith('/templates/')).toBe(false)
    }
  })

  it('a configuração SEO inclui o blog e metadados de imagem', () => {
    expect(seoConfig.pages.map((page) => page.path)).toContain('/blog')
    expect(seoConfig.ogImageWidth).toBeGreaterThan(0)
    expect(seoConfig.ogImageHeight).toBeGreaterThan(0)
  })

  it('todas as rotas com shell têm rewrite em vercel.json', () => {
    const vercel = JSON.parse(readFileSync(join(repoRoot, 'vercel.json'), 'utf8')) as {
      rewrites: Array<{ source: string; destination: string }>
    }
    for (const page of seoConfig.pages) {
      if (page.path === '/') continue
      const matching = vercel.rewrites.find((rewrite) => rewrite.source === `/${page.path.replace(/^\//, '')}` || rewrite.source === page.path)
      expect(matching, `sem rewrite para ${page.path}`).toBeTruthy()
      expect(matching!.destination).toBe(`/${page.file}`)
    }
    expect(vercel.rewrites.some((rewrite) => rewrite.source === '/blog/:slug' && rewrite.destination === '/blog/:slug.html')).toBe(true)
  })
})
