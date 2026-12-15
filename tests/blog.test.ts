import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { blogCategories, blogPosts, estimateReadingMinutes, formatBlogDate, getBlogPost, getLatestBlogPosts } from '../src/data/blog'

const repoRoot = resolve(__dirname, '..')

describe('dados do blog', () => {
  it('tem pelo menos um artigo e slugs únicos em formato URL', () => {
    expect(blogPosts.length).toBeGreaterThan(0)
    const slugs = blogPosts.map((post) => post.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  })

  it('cada artigo tem campos obrigatórios, capa existente e data ISO válida', () => {
    for (const post of blogPosts) {
      expect(post.title.length).toBeGreaterThan(10)
      expect(post.description.length).toBeGreaterThan(40)
      expect(post.excerpt.length).toBeGreaterThan(20)
      expect(post.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Number.isNaN(Date.parse(post.publishedAt))).toBe(false)
      expect(existsSync(join(repoRoot, 'public', post.cover.src)), `capa em falta: ${post.cover.src}`).toBe(true)
      expect(post.cover.width).toBeGreaterThan(0)
      expect(post.cover.height).toBeGreaterThan(0)
      expect(post.cover.alt.length).toBeGreaterThan(10)
      expect(post.content.length).toBeGreaterThan(2)
    }
  })

  it('todas as imagens usadas no conteúdo existem em public/', () => {
    for (const post of blogPosts) {
      for (const block of post.content) {
        if (block.type !== 'gallery') continue
        for (const image of block.images) {
          expect(existsSync(join(repoRoot, 'public', image.src)), `imagem em falta: ${image.src}`).toBe(true)
          expect(image.alt.length).toBeGreaterThan(10)
        }
      }
    }
  })

  it('o artigo do Epignósis menciona as informações essenciais do lançamento', () => {
    const post = getBlogPost('lancamento-biblia-de-estudo-epignosis')
    expect(post).not.toBeNull()
    const text = JSON.stringify(post)
    expect(text).toContain('25 de Dezembro de 2026')
    expect(text).toContain('https://portal-epignosis.vercel.app')
    expect(text).toContain('https://github.com/martinhossmadureiraministries/BEE-APP')
    expect(text).toContain('martinhossmadureiraministries@gmail.com')
    expect(text).toContain('angobotdigital@gmail.com')
    expect(text).toContain('Android')
    expect(text).toContain('Windows')
    expect(text).toContain('PWA')
  })

  it('formata datas em português e calcula tempo de leitura', () => {
    expect(formatBlogDate('2026-12-25')).toBe('25 de dezembro de 2026')
    expect(() => formatBlogDate('invalida')).toThrow()
    for (const post of blogPosts) {
      expect(estimateReadingMinutes(post)).toBeGreaterThanOrEqual(1)
    }
  })

  it('ordena artigos do mais recente para o mais antigo e suporta slugs inexistentes', () => {
    for (let index = 1; index < blogPosts.length; index++) {
      expect(blogPosts[index - 1].publishedAt >= blogPosts[index].publishedAt).toBe(true)
    }
    expect(getBlogPost('nao-existe')).toBeNull()
    expect(getLatestBlogPosts(1)).toHaveLength(1)
    expect(getLatestBlogPosts(0)).toHaveLength(0)
    expect(blogCategories[0]).toBe('Todas')
  })

  it('o HTML base inclui fallback noscript e o JSON-LD da organização', () => {
    const html = readFileSync(join(repoRoot, 'index.html'), 'utf8')
    expect(html).toContain('<noscript>')
    expect(html).toContain('application/ld+json')
    expect(html).toContain('"@type": "Organization"')
  })
})
