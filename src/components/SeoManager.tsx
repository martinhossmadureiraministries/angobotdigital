import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  DEFAULT_OG_IMAGE,
  getCanonicalUrl,
  getPageSeo,
  normalizePathname,
  SITE_NAME,
} from '../lib/seo'

type MetaAttribute = 'name' | 'property'

function setMeta(attribute: MetaAttribute, name: string, content: string | null) {
  const selector = `meta[${attribute}="${name}"]`
  const existing = document.head.querySelector<HTMLMetaElement>(selector)

  if (!content) {
    existing?.remove()
    return
  }

  const meta = existing ?? document.createElement('meta')
  meta.setAttribute(attribute, name)
  meta.content = content
  if (!existing) document.head.append(meta)
}

function setCanonical(url: string | null) {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')

  if (!url) {
    existing?.remove()
    return
  }

  const canonical = existing ?? document.createElement('link')
  canonical.rel = 'canonical'
  canonical.href = url
  if (!existing) document.head.append(canonical)
}

export default function SeoManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    const normalizedPath = normalizePathname(pathname)
    const seo = getPageSeo(normalizedPath)
    const canonicalUrl = seo.indexable ? getCanonicalUrl(normalizedPath) : null

    document.title = seo.title
    document.documentElement.lang = 'pt-AO'

    setMeta('name', 'description', seo.description)
    setMeta('name', 'robots', seo.indexable ? 'index,follow,max-image-preview:large' : 'noindex,follow')

    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', SITE_NAME)
    setMeta('property', 'og:locale', 'pt_AO')
    setMeta('property', 'og:title', seo.title)
    setMeta('property', 'og:description', seo.description)
    setMeta('property', 'og:url', canonicalUrl)
    setMeta('property', 'og:image', DEFAULT_OG_IMAGE)
    setMeta('property', 'og:image:type', 'image/jpeg')
    setMeta('property', 'og:image:width', '1200')
    setMeta('property', 'og:image:height', '630')
    setMeta('property', 'og:image:alt', 'Robot da ANGOBOT DIGITAL AO num cenário tecnológico azul.')

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', seo.title)
    setMeta('name', 'twitter:description', seo.description)
    setMeta('name', 'twitter:image', DEFAULT_OG_IMAGE)
    setMeta('name', 'twitter:image:alt', 'Robot da ANGOBOT DIGITAL AO num cenário tecnológico azul.')

    setCanonical(canonicalUrl)
  }, [pathname])

  return null
}
