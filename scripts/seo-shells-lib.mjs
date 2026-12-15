// Pure helpers shared by the SEO build script and the tests.

export function createSeoShellHelpers(seoConfig, baseHtml) {
  const siteOrigin = String(seoConfig.siteOrigin ?? '').replace(/\/+$/, '')
  if (!/^https?:\/\//.test(siteOrigin)) {
    throw new Error('seo.config.json: siteOrigin must be an absolute URL')
  }

  const ogImageType = String(seoConfig.ogImage ?? '').toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg'
  const ogImageWidth = String(seoConfig.ogImageWidth ?? 1200)
  const ogImageHeight = String(seoConfig.ogImageHeight ?? 630)

  function escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('"', '&quot;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
  }

  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  }

  function replaceTag(html, pattern, replacement, tagName) {
    if (!pattern.test(html)) throw new Error(`Could not find ${tagName} in generated index.html`)
    return html.replace(pattern, replacement)
  }

  function replaceMeta(html, attribute, name, content, tagName) {
    const pattern = new RegExp(`(<meta\\s+${attribute}=["']${escapeRegExp(name)}["'][^>]*?content=["'])[^"']*(["'])`, 'i')
    const patternReverse = new RegExp(`(<meta\\s+content=["'])[^"']*(["'][^>]*?${attribute}=["']${escapeRegExp(name)}["'])`, 'i')
    if (pattern.test(html)) return html.replace(pattern, `$1${content}$2`)
    if (patternReverse.test(html)) return html.replace(patternReverse, `$1${content}$2`)
    throw new Error(`Could not find ${tagName} (meta ${attribute}="${name}") in generated index.html`)
  }

  function removeMeta(html, attribute, name) {
    const pattern = new RegExp(`\\s*<meta\\s+${attribute}=["']${escapeRegExp(name)}["'][^>]*>`, 'gi')
    return html.replace(pattern, '')
  }

  function normalizePagePath(path) {
    if (!path || path === '/') return '/'
    return `/${path.replace(/^\/+|\/+$/g, '')}`
  }

  function canonicalFor(path) {
    const normalized = normalizePagePath(path)
    return normalized === '/' ? `${siteOrigin}/` : `${siteOrigin}${normalized}`
  }

  function absoluteUrl(value) {
    return value.startsWith('http') ? value : `${siteOrigin}${value.startsWith('/') ? '' : '/'}${value}`
  }

  function addPageMetadata(page) {
    const canonical = canonicalFor(page.path)
    const title = escapeHtml(page.title)
    const description = escapeHtml(page.description)
    let html = baseHtml

    html = replaceTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`, 'title')
    html = replaceMeta(html, 'name', 'description', description, 'description')
    if (page.noCanonical) {
      // Error shells (404) must not advertise a canonical URL.
      html = html.replace(/\s*<link\s+rel=["']canonical["'][^>]*>/i, '')
      html = removeMeta(html, 'property', 'og:url')
    } else {
      html = replaceTag(html, /<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${canonical}" />`, 'canonical')
      html = replaceMeta(html, 'property', 'og:url', canonical, 'Open Graph URL')
    }
    html = replaceMeta(html, 'property', 'og:title', title, 'Open Graph title')
    html = replaceMeta(html, 'property', 'og:description', description, 'Open Graph description')
    html = replaceMeta(html, 'name', 'twitter:title', title, 'Twitter title')
    html = replaceMeta(html, 'name', 'twitter:description', description, 'Twitter description')
    html = replaceMeta(html, 'name', 'robots', page.indexable === false ? 'noindex,follow' : 'index,follow,max-image-preview:large', 'robots')

    if (page.ogImage) {
      const ogImage = escapeHtml(absoluteUrl(page.ogImage))
      html = replaceMeta(html, 'property', 'og:image', ogImage, 'Open Graph image')
      html = replaceMeta(html, 'property', 'og:image:secure_url', ogImage, 'Open Graph secure image')
      html = replaceMeta(html, 'name', 'twitter:image', ogImage, 'Twitter image')
      // The generic image dimensions/type do not describe a custom (e.g. article cover) image,
      // so they are dropped instead of advertising the wrong format.
      html = removeMeta(html, 'property', 'og:image:type')
      html = removeMeta(html, 'property', 'og:image:width')
      html = removeMeta(html, 'property', 'og:image:height')
    } else {
      html = replaceMeta(html, 'property', 'og:image:type', ogImageType, 'Open Graph image type')
      html = replaceMeta(html, 'property', 'og:image:width', ogImageWidth, 'Open Graph image width')
      html = replaceMeta(html, 'property', 'og:image:height', ogImageHeight, 'Open Graph image height')
    }

    if (page.ogImageAlt) {
      html = replaceMeta(html, 'property', 'og:image:alt', escapeHtml(page.ogImageAlt), 'Open Graph image alt')
      html = replaceMeta(html, 'name', 'twitter:image:alt', escapeHtml(page.ogImageAlt), 'Twitter image alt')
    }

    if (page.ogType === 'article') {
      html = replaceMeta(html, 'property', 'og:type', 'article', 'Open Graph type')
      if (page.publishedTime) {
        html = html.replace('</head>', `    <meta property="article:published_time" content="${escapeHtml(page.publishedTime)}" />\n  </head>`)
      }
      if (page.modifiedTime) {
        html = html.replace('</head>', `    <meta property="article:modified_time" content="${escapeHtml(page.modifiedTime)}" />\n  </head>`)
      }
    }

    return html
  }

  function buildSitemap(entries) {
    const urls = entries
      .map((entry) => {
        const lastmod = entry.lastmod
          ? `\n    <lastmod>${escapeHtml(String(entry.lastmod).slice(0, 10))}</lastmod>`
          : ''
        return `  <url>\n    <loc>${canonicalFor(entry.path)}</loc>${lastmod}\n  </url>`
      })
      .join('\n')
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  }

  function buildRobots(extraDisallow = []) {
    const disallowLines = extraDisallow.filter(Boolean).map((rule) => `Disallow: ${rule}`).join('\n')
    const rules = disallowLines ? `Allow: /\n${disallowLines}\n` : 'Allow: /\n'
    return `User-agent: *\n${rules}\nSitemap: ${siteOrigin}/sitemap.xml\n`
  }

  // Sitemap entries are built from the same registry as the HTML shells, minus any route
  // marked `noindex` (admin pages, redirects, error pages) so search engines only receive
  // indexable, non-sensitive URLs.
  function buildSitemapEntries(pages, posts, today) {
    const entries = []
    for (const page of pages) {
      if (page.indexable === false || page.noindex === true || page.private === true) continue
      if (!page.path || !page.title || !page.description) continue
      entries.push({ path: page.path, lastmod: page.lastmod ?? today })
    }
    for (const post of posts) {
      if (!post.slug) continue
      entries.push({ path: `/blog/${post.slug}`, lastmod: post.updatedAt ?? post.publishedAt })
    }
    return entries
  }

  // Keeps the static Organization/WebSite JSON-LD aligned with the single source of
  // truth for the site origin (seo.config.json) and contact details (src/data/contact.json).
  function syncStructuredData(html, contact) {
    const pattern = /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/i
    const match = pattern.exec(html)
    if (!match) throw new Error('Could not find the application/ld+json block in generated index.html')

    const data = JSON.parse(match[2])
    const nodes = Array.isArray(data['@graph']) ? data['@graph'] : [data]
    const telephone = contact?.whatsappE164

    for (const node of nodes) {
      if (node['@type'] === 'Organization') {
        node.url = `${siteOrigin}/`
        node['@id'] = `${siteOrigin}/#organization`
        if (telephone) node.telephone = telephone
        for (const point of node.contactPoint ?? []) {
          if (telephone) point.telephone = telephone
        }
      }
      if (node['@type'] === 'WebSite') {
        node.url = `${siteOrigin}/`
        node['@id'] = `${siteOrigin}/#website`
      }
    }

    const serialized = JSON.stringify(data, null, 2).split('\n').map((line, index) => (index === 0 ? line : `      ${line}`)).join('\n')
    return html.replace(pattern, `$1\n      ${serialized}\n    $3`)
  }

  return { siteOrigin, addPageMetadata, syncStructuredData, buildSitemap, buildSitemapEntries, buildRobots, canonicalFor, normalizePagePath }
}
