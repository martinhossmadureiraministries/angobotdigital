import seoConfig from '../../seo.config.json'

export const SITE_ORIGIN = seoConfig.siteOrigin
export const SITE_NAME = seoConfig.siteName
export const DEFAULT_OG_IMAGE = new URL(seoConfig.ogImage, SITE_ORIGIN).toString()

export interface PageSeo {
  title: string
  description: string
  indexable: boolean
}

const ROUTE_SEO: Record<string, PageSeo> = Object.fromEntries(
  seoConfig.pages.map((page) => [
    page.path,
    {
      title: page.title,
      description: page.description,
      indexable: true,
    },
  ]),
)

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
  const normalized = pathname.replace(/\/+$/, '')
  return normalized || '/'
}

export function getPageSeo(pathname: string): PageSeo {
  const normalizedPath = normalizePathname(pathname)
  const pageSeo = ROUTE_SEO[normalizedPath]

  if (pageSeo) return pageSeo
  if (/^\/(?:preview|templates)\/[^/]+$/.test(normalizedPath)) return REDIRECT_SEO
  return NOT_FOUND_SEO
}

export function getCanonicalUrl(pathname: string) {
  const normalizedPath = normalizePathname(pathname)
  return normalizedPath === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${normalizedPath}`
}
