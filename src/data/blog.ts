import rawPosts from './blogPosts.json'

export interface BlogFact {
  label: string
  value: string
}

export interface BlogGalleryImage {
  src: string
  alt: string
  caption?: string
}

export interface BlogLink {
  label: string
  href: string
  description?: string
}

export interface BlogContact {
  label: string
  email: string
}

export type BlogBlock =
  | { type: 'lead'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'facts'; items: BlogFact[] }
  | { type: 'gallery'; images: BlogGalleryImage[] }
  | { type: 'links'; items: BlogLink[] }
  | { type: 'contacts'; items: BlogContact[] }
  | { type: 'callout'; title: string; text: string }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'cta'; label: string; href?: string; whatsappMessage?: string }

export interface BlogCover {
  src: string
  alt: string
  width: number
  height: number
}

export interface BlogPost {
  slug: string
  title: string
  seoTitle?: string
  description: string
  excerpt: string
  publishedAt: string
  updatedAt?: string | null
  category: string
  featured?: boolean
  cover: BlogCover
  tags: string[]
  content: BlogBlock[]
}

const MONTHS = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
]

function parseIsoDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) throw new Error(`Data inválida no blog: ${value}`)
  const [, year, month, day] = match
  return { year: Number(year), month: Number(month), day: Number(day) }
}

export function formatBlogDate(value: string) {
  const { year, month, day } = parseIsoDate(value)
  const monthName = MONTHS[month - 1]
  if (!monthName) throw new Error(`Data inválida no blog: ${value}`)
  return `${day} de ${monthName} de ${year}`
}

function blockText(block: BlogBlock): string[] {
  switch (block.type) {
    case 'lead':
    case 'paragraph':
    case 'heading':
    case 'quote':
      return [block.text]
    case 'list':
      return block.items
    case 'facts':
      return block.items.flatMap((item) => [item.label, item.value])
    case 'gallery':
      return block.images.map((image) => image.caption ?? image.alt)
    case 'links':
      return block.items.flatMap((item) => [item.label, item.description ?? ''])
    case 'contacts':
      return block.items.flatMap((item) => [item.label, item.email])
    case 'callout':
      return [block.title, block.text]
    case 'cta':
      return [block.label]
  }
}

export function estimateReadingMinutes(post: BlogPost) {
  const words = post.content
    .flatMap(blockText)
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round(words / 180))
}

const sortedPosts = ([...rawPosts] as BlogPost[])
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

export const blogPosts: BlogPost[] = sortedPosts

export const blogCategories: string[] = ['Todas', ...Array.from(new Set(sortedPosts.map((post) => post.category)))]

export function getBlogPost(slug: string | undefined | null): BlogPost | null {
  if (!slug) return null
  return sortedPosts.find((post) => post.slug === slug) ?? null
}

export function getLatestBlogPosts(limit: number) {
  return sortedPosts.slice(0, Math.max(0, limit))
}
