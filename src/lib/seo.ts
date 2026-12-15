import seoConfig from '../../seo.config.json'
import { getBlogPost, type BlogPost } from '../data/blog'

export const SITE_ORIGIN = seoConfig.siteOrigin.replace(/\/+$/, '')
export const SITE_NAME = seoConfig.siteName
export const DEFAULT_OG_IMAGE = new URL(seoConfig.ogImage, SITE_ORIGIN).toString()
export const DEFAULT_OG_IMAGE_TYPE = seoConfig.ogImage.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg'
export const DEFAULT_OG_IMAGE_WIDTH = String(seoConfig.ogImageWidth ?? 1200)
export const DEFAULT_OG_IMAGE_HEIGHT = String(seoConfig.ogImageHeight ?? 630)

export interface PageSeo {
  title: string
  description: string
  indexable: boolean
  canonicalPath?: string
  ogImage?: string
  ogImageAlt?: string
  ogType?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
}

interface SeoConfigPage {
  path: string
  file: string
  title: string
  description: string
  indexable?: boolean
  private?: boolean
  lastmod?: string
}

const configuredPages = seoConfig.pages as SeoConfigPage[]

const ROUTE_SEO: Record<string, PageSeo> = Object.fromEntries(
  configuredPages.map((page) => [
    page.path,
    {
      title: page.title,
      description: page.description,
      indexable: page.indexable !== false && page.private !== true,
    },
  ]),
)

// Rotas internas/sensíveis que nunca devem ser indexadas nem listadas no sitemap.
const PRIVATE_ROUTE_PREFIXES = ['/admin']
const PRIVATE_ROUTE_SEO: PageSeo = {
  title: 'Área interna | ANGOBOT DIGITAL AO',
  description: 'Área interna de gestão da ANGOBOT DIGITAL AO.',
  indexable: false,
}

const BLOG_LIST_SEO: PageSeo = {
  title: 'Blog | Novidades da ANGOBOT DIGITAL AO',
  description: 'Novidades, lançamentos e histórias da ANGOBOT DIGITAL AO: projectos digitais, parcerias e ideias para negócios em Angola.',
  indexable: true,
}

const REDIRECT_SEO: PageSeo = {
  title: 'A abrir demonstração | ANGOBOT DIGITAL AO',
  description: 'A abrir uma demonstração de website da ANGOBOT DIGITAL AO.',
  indexable: false,
}

const NOT_FOUND_SEO: PageSeo = {
  title: 'Página não encontrada | ANGOBOT DIGITAL AO',
  description: 'O endereço pedido não foi encontrado. Volte ao início da ANGOBOT DIGITAL AO.',
  indexable: false,
}

export function normalizePathname(pathname: string) {
  let decoded = pathname
  try {
    decoded = decodeURIComponent(pathname)
  } catch {
    // Keep the raw pathname when it is not valid percent-encoding.
  }
  const trimmed = decoded.replace(/\/+$/, '').replace(/\/{2,}/g, '/')
  return trimmed || '/'
}

function getPostSeo(post: BlogPost): PageSeo {
  const coverUrl = post.cover.src.startsWith('http')
    ? post.cover.src
    : new URL(post.cover.src, SITE_ORIGIN).toString()
  return {
    title: post.seoTitle ?? `${post.title} | Blog da ANGOBOT DIGITAL AO`,
    description: post.description,
    indexable: true,
    canonicalPath: `/blog/${post.slug}`,
    ogImage: coverUrl,
    ogImageAlt: post.cover.alt,
    ogType: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt ?? undefined,
  }
}

export function getPageSeo(pathname: string): PageSeo {
  const normalizedPath = normalizePathname(pathname)
  const pageSeo = ROUTE_SEO[normalizedPath]

  if (pageSeo) return pageSeo

  if (PRIVATE_ROUTE_PREFIXES.some((prefix) => normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`))) {
    return PRIVATE_ROUTE_SEO
  }

  if (normalizedPath === '/blog') return BLOG_LIST_SEO

  const postMatch = /^\/blog\/([^/]+)$/.exec(normalizedPath)
  if (postMatch) {
    const post = getBlogPost(postMatch[1])
    if (post) return getPostSeo(post)
  }

  if (/^\/(?:preview|templates)\/[^/]+$/.test(normalizedPath)) return REDIRECT_SEO
  return NOT_FOUND_SEO
}

export function getCanonicalUrl(pathname: string) {
  const normalizedPath = normalizePathname(pathname)
  return normalizedPath === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${normalizedPath}`
}
