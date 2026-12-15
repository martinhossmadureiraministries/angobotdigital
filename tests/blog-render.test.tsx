import { renderToString } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import BlogPage from '../src/pages/BlogPage'
import BlogPostPage from '../src/pages/BlogPostPage'
import { blogPosts } from '../src/data/blog'

describe('renderização do blog', () => {
  it('renderiza o índice com o artigo em destaque', () => {
    const html = renderToString(
      <MemoryRouter initialEntries={['/blog']}>
        <Routes>
          <Route path="/blog" element={<BlogPage />} />
        </Routes>
      </MemoryRouter>,
    )
    expect(html).toContain('Ideias, lançamentos')
    expect(html).toContain(blogPosts[0].title.replaceAll('&', '&amp;').split(':')[0])
    expect(html).toContain('blog-featured-card')
  })

  it('renderiza o artigo do Epignósis com imagens, ligações e contactos', () => {
    const post = blogPosts[0]
    const html = renderToString(
      <MemoryRouter initialEntries={[`/blog/${post.slug}`]}>
        <Routes>
          <Route path="/blog/:slug" element={<BlogPostPage />} />
        </Routes>
      </MemoryRouter>,
    )
    expect(html).toContain(post.title.replaceAll('&', '&amp;'))
    expect(html).toContain('https://portal-epignosis.vercel.app')
    expect(html).toContain('https://github.com/martinhossmadureiraministries/BEE-APP')
    expect(html).toContain('mailto:angobotdigital@gmail.com')
    expect(html).toContain('/images/blog/epignosis/hero.webp')
    expect(html).toContain('blog-article__gallery')
    expect(html).toContain('25 de Dezembro de 2026')
  })

  it('mostra o estado de artigo não encontrado', () => {
    const html = renderToString(
      <MemoryRouter initialEntries={['/blog/nao-existe']}>
        <Routes>
          <Route path="/blog/:slug" element={<BlogPostPage />} />
        </Routes>
      </MemoryRouter>,
    )
    expect(html).toContain('foi encontrado.')
    expect(html).toContain('Voltar ao blog')
  })
})
