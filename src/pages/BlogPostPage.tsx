import { useEffect } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  ExternalLink,
  Mail,
  MessageCircle,
  RefreshCw,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { estimateReadingMinutes, formatBlogDate, getBlogPost, getLatestBlogPosts } from '../data/blog'
import type { BlogBlock } from '../data/blog'
import { SITE_ORIGIN } from '../lib/seo'
import { CONTACT_EMAIL, whatsappHref } from '../lib/contact'

function articleJsonLd(slug: string, title: string, description: string, publishedAt: string, updatedAt: string | null | undefined, coverSrc: string, category: string) {
  const url = `${SITE_ORIGIN}/blog/${slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    datePublished: publishedAt,
    ...(updatedAt ? { dateModified: updatedAt } : {}),
    image: new URL(coverSrc, SITE_ORIGIN).toString(),
    articleSection: category,
    inLanguage: 'pt-AO',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: { '@type': 'Organization', name: 'ANGOBOT DIGITAL AO', url: SITE_ORIGIN },
    publisher: {
      '@type': 'Organization',
      name: 'ANGOBOT DIGITAL AO',
      url: SITE_ORIGIN,
      email: CONTACT_EMAIL,
      logo: { '@type': 'ImageObject', url: `${SITE_ORIGIN}/images/brand/angobot-logo.webp` },
    },
  }
}

function renderBlock(block: BlogBlock, index: number) {
  switch (block.type) {
    case 'lead':
      return <p key={index} className="blog-article__lead">{block.text}</p>
    case 'paragraph':
      return <p key={index}>{block.text}</p>
    case 'heading':
      return <h2 key={index}>{block.text}</h2>
    case 'list':
      return (
        <ul key={index} className="blog-article__list">
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )
    case 'facts':
      return (
        <dl key={index} className="blog-article__facts">
          {block.items.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      )
    case 'gallery':
      return (
        <div key={index} className="blog-article__gallery">
          {block.images.map((image) => (
            <figure key={image.src} className="blog-article__gallery-item">
              <img src={image.src} alt={image.alt} width={720} height={1600} loading="lazy" decoding="async" />
              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )
    case 'links':
      return (
        <ul key={index} className="blog-article__links">
          {block.items.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noreferrer">
                <span>
                  <b>{item.label}</b>
                  {item.description && <small>{item.description}</small>}
                </span>
                <ExternalLink size={17} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )
    case 'contacts':
      return (
        <ul key={index} className="blog-article__contacts">
          {block.items.map((item) => (
            <li key={item.email}>
              <span>{item.label}</span>
              <a href={`mailto:${item.email}`}><Mail size={15} aria-hidden="true" /> {item.email}</a>
            </li>
          ))}
        </ul>
      )
    case 'callout':
      return (
        <aside key={index} className="blog-article__callout">
          <strong>{block.title}</strong>
          <p>{block.text}</p>
        </aside>
      )
    case 'quote':
      return (
        <blockquote key={index} className="blog-article__quote">
          <p>{block.text}</p>
          {block.cite && <cite>{block.cite}</cite>}
        </blockquote>
      )
    case 'cta':
      return (
        <p key={index} className="blog-article__cta">
          <a
            className="button button--primary"
            href={block.href ?? whatsappHref(block.whatsappMessage ?? 'Olá, ANGOBOT DIGITAL AO!')}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} /> {block.label} <ArrowUpRight size={16} />
          </a>
        </p>
      )
  }
}

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = getBlogPost(slug)

  useEffect(() => {
    if (!post) return
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.blogJsonLd = 'true'
    script.textContent = JSON.stringify(articleJsonLd(
      post.slug,
      post.title,
      post.description,
      post.publishedAt,
      post.updatedAt,
      post.cover.src,
      post.category,
    ))
    document.head.append(script)
    return () => {
      script.remove()
    }
  }, [post])

  if (!post) {
    return (
      <main className="not-found-page">
        <div className="container not-found-page__inner">
          <span className="not-found-page__code">404 <i /> BLOG</span>
          <h1>Este artigo não<br /><span>foi encontrado.</span></h1>
          <p>O endereço pode estar errado ou o artigo foi movido. Veja as publicações disponíveis no blog.</p>
          <div>
            <Link className="button button--primary" to="/blog"><ArrowLeft size={16} /> Voltar ao blog</Link>
          </div>
        </div>
      </main>
    )
  }

  const relatedPosts = getLatestBlogPosts(4).filter((item) => item.slug !== post.slug).slice(0, 3)

  return (
    <main className="blog-post-page">
      <article className="blog-article">
        <header className="blog-article__header">
          <div className="container blog-article__header-inner">
            <Link className="blog-article__back" to="/blog"><ArrowLeft size={15} /> Todos os artigos</Link>
            <span className="blog-card__category">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="blog-article__excerpt">{post.excerpt}</p>
            <div className="blog-card__meta blog-article__meta">
              <span><CalendarDays size={15} aria-hidden="true" /> Publicado a <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time></span>
              {post.updatedAt && (
                <span><RefreshCw size={14} aria-hidden="true" /> Actualizado a <time dateTime={post.updatedAt}>{formatBlogDate(post.updatedAt)}</time></span>
              )}
              <span><Clock3 size={15} aria-hidden="true" /> {estimateReadingMinutes(post)} min de leitura</span>
            </div>
          </div>
        </header>

        <div className="container blog-article__layout">
          <figure className="blog-article__cover">
            <img
              src={post.cover.src}
              alt={post.cover.alt}
              width={post.cover.width}
              height={post.cover.height}
              loading="eager"
              decoding="async"
              {...{ fetchpriority: 'high' }}
            />
          </figure>

          <div className="blog-article__body">
            {post.content.map((block, index) => renderBlock(block, index))}

            {post.tags.length > 0 && (
              <ul className="blog-article__tags" aria-label="Etiquetas do artigo">
                {post.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            )}
          </div>

          <aside className="blog-article__aside">
            <div className="blog-article__aside-card">
              <span className="eyebrow"><span className="eyebrow__line" />ANGOBOT DIGITAL AO</span>
              <h2>Precisa de uma solução digital?</h2>
              <p>Fale connosco sobre websites, aplicações, sistemas, automação ou suporte de TI.</p>
              <a
                className="button button--primary"
                href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Li o blog e gostaria de conversar sobre um projecto.')}
                target="_blank"
                rel="noreferrer"
              >
                Falar connosco <ArrowUpRight size={16} />
              </a>
              <a className="blog-article__aside-link" href={`mailto:${CONTACT_EMAIL}`}>
                <Mail size={15} aria-hidden="true" /> {CONTACT_EMAIL}
              </a>
            </div>
          </aside>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="section blog-related">
          <div className="container">
            <div className="blog-related__heading">
              <h2>Mais no blog</h2>
              <Link className="text-link" to="/blog">Ver todos os artigos <ArrowRight size={16} /></Link>
            </div>
            <div className="blog-card-grid">
              {relatedPosts.map((item) => (
                <article className="blog-card" key={item.slug}>
                  <Link className="blog-card__media" to={`/blog/${item.slug}`} tabIndex={-1} aria-hidden="true">
                    <img src={item.cover.src} alt="" width={item.cover.width} height={item.cover.height} loading="lazy" decoding="async" />
                    <span className="blog-card__category">{item.category}</span>
                  </Link>
                  <div className="blog-card__content">
                    <div className="blog-card__meta">
                      <span><CalendarDays size={14} aria-hidden="true" /> <time dateTime={item.publishedAt}>{formatBlogDate(item.publishedAt)}</time></span>
                    </div>
                    <h3><Link to={`/blog/${item.slug}`}>{item.title}</Link></h3>
                    <p>{item.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
