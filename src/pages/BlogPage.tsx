import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, CalendarDays, Clock3, Search, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import { blogCategories, blogPosts, estimateReadingMinutes, formatBlogDate } from '../data/blog'
import { whatsappHref } from '../lib/contact'

function normalizeSearch(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todas')
  const [query, setQuery] = useState('')

  const filteredPosts = useMemo(() => {
    const normalizedQuery = normalizeSearch(query)
    return blogPosts.filter((post) => {
      const matchesCategory = selectedCategory === 'Todas' || post.category === selectedCategory
      const searchableText = normalizeSearch(`${post.title} ${post.category} ${post.excerpt} ${post.tags.join(' ')}`)
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery))
    })
  }, [query, selectedCategory])

  const [featuredPost, ...remainingPosts] = filteredPosts

  return (
    <main className="blog-page">
      <section className="blog-page-hero">
        <div className="blog-page-hero__glow" />
        <div className="container blog-page-hero__inner">
          <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />BLOG · NOVIDADES ANGOBOT</p>
          <h1>Ideias, lançamentos<br /><span>e histórias.</span></h1>
          <p className="blog-page-hero__lead">Acompanhe as novidades da ANGOBOT DIGITAL AO: projectos, parcerias e soluções digitais pensadas para negócios em Angola.</p>
        </div>
        <div className="blog-page-hero__bottom">
          <div className="container">
            <span>ARTIGOS & NOVIDADES</span>
            <span>ANGOBOT DIGITAL AO <i /> ANGOLA</span>
          </div>
        </div>
      </section>

      <section className="section blog-library" id="artigos">
        <div className="container">
          <div className="blog-library__heading">
            <SectionHeading
              eyebrow="ÚLTIMAS PUBLICAÇÕES"
              title={<>O que está a acontecer<br /><span className="text-accent">na Angobot.</span></>}
              description="Lançamentos de produtos, parcerias e notas sobre tecnologia e presença digital."
            />
            <div className="blog-library__count">
              <span>{String(filteredPosts.length).padStart(2, '0')}</span>
              <small>{filteredPosts.length === 1 ? 'artigo' : 'artigos'}<br />publicados</small>
            </div>
          </div>

          {blogCategories.length > 2 && (
            <div className="blog-toolbar">
              <div className="blog-filters" role="group" aria-label="Filtrar artigos por categoria">
                {blogCategories.map((category) => (
                  <button
                    key={category}
                    className={`filter-chip${selectedCategory === category ? ' filter-chip--active' : ''}`}
                    type="button"
                    aria-pressed={selectedCategory === category}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <div className="template-search blog-search">
                <label htmlFor="blog-search-input" className="sr-only">Pesquisar artigos do blog</label>
                <Search size={17} aria-hidden="true" />
                <input
                  id="blog-search-input"
                  type="search"
                  enterKeyHint="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Pesquisar artigos"
                />
                {query && (
                  <button type="button" onClick={() => setQuery('')} aria-label="Limpar pesquisa">
                    <X size={15} />
                  </button>
                )}
              </div>
            </div>
          )}

          {filteredPosts.length === 0 ? (
            <div className="blog-empty-state">
              <span className="blog-empty-state__icon"><Search size={22} /></span>
              <h3>Não encontrámos esse artigo.</h3>
              <p>Experimente outra pesquisa ou veja todas as publicações.</p>
              <button className="button button--dark-outline" type="button" onClick={() => { setQuery(''); setSelectedCategory('Todas') }}>
                Limpar filtros <ArrowRight size={15} />
              </button>
            </div>
          ) : (
            <div className="blog-grid">
              {featuredPost && (
                <article className="blog-featured-card">
                  <Link className="blog-featured-card__media" to={`/blog/${featuredPost.slug}`} aria-label={`Ler o artigo: ${featuredPost.title}`}>
                    <img
                      src={featuredPost.cover.src}
                      alt={featuredPost.cover.alt}
                      width={featuredPost.cover.width}
                      height={featuredPost.cover.height}
                      loading="eager"
                      decoding="async"
                      {...{ fetchpriority: 'high' }}
                    />
                    <span className="blog-card__category">{featuredPost.category}</span>
                  </Link>
                  <div className="blog-featured-card__content">
                    <div className="blog-card__meta">
                      <span><CalendarDays size={14} aria-hidden="true" /> <time dateTime={featuredPost.publishedAt}>{formatBlogDate(featuredPost.publishedAt)}</time></span>
                      <span><Clock3 size={14} aria-hidden="true" /> {estimateReadingMinutes(featuredPost)} min de leitura</span>
                    </div>
                    <h2><Link to={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link></h2>
                    <p>{featuredPost.excerpt}</p>
                    <Link className="button button--primary" to={`/blog/${featuredPost.slug}`}>
                      Ler artigo <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              )}

              {remainingPosts.length > 0 && (
                <div className="blog-card-grid">
                  {remainingPosts.map((post) => (
                    <article className="blog-card" key={post.slug}>
                      <Link className="blog-card__media" to={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true">
                        <img
                          src={post.cover.src}
                          alt=""
                          width={post.cover.width}
                          height={post.cover.height}
                          loading="lazy"
                          decoding="async"
                        />
                        <span className="blog-card__category">{post.category}</span>
                      </Link>
                      <div className="blog-card__content">
                        <div className="blog-card__meta">
                          <span><CalendarDays size={14} aria-hidden="true" /> <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time></span>
                          <span><Clock3 size={14} aria-hidden="true" /> {estimateReadingMinutes(post)} min</span>
                        </div>
                        <h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
                        <p>{post.excerpt}</p>
                        <Link className="text-link" to={`/blog/${post.slug}`} aria-label={`Ler artigo ${post.title}`}>
                          Ler artigo <ArrowRight size={15} />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="blog-bottom-note">
            <div>
              <span className="blog-bottom-note__mark" aria-hidden="true"><ArrowUpRight size={17} /></span>
              <span>
                <b>Quer partilhar uma novidade com a Angobot?</b>
                <small>Fale connosco pelo WhatsApp ou pelo email angobotdigital@gmail.com.</small>
              </span>
            </div>
            <a
              className="text-link"
              href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de falar sobre uma novidade para o blog.')}
              target="_blank"
              rel="noreferrer"
            >
              Falar connosco <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
