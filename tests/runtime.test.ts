import { describe, expect, it } from 'vitest'
import { escapeHtml, safeAccent, formatKz, localDate } from '../public/sites/site-runtime.js'

describe('site-runtime partilhado das demonstrações', () => {
  it('escapa HTML em todos os caracteres sensíveis', () => {
    expect(escapeHtml(`<a href="x">Tom & Jerry's</a>`)).toBe('&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;')
    expect(escapeHtml(null)).toBe('')
  })

  it('aceita apenas cores hexadecimais válidas em safeAccent', () => {
    expect(safeAccent('#168BFF')).toBe('#168BFF')
    expect(safeAccent('#abc')).toBe('#abc')
    expect(safeAccent('red; background:url(javascript:alert(1))')).toBe('#168bff')
    expect(safeAccent(undefined)).toBe('#168bff')
    expect(safeAccent('"></style><script>alert(1)</script>')).toBe('#168bff')
  })

  it('formata valores em Kz e datas locais', () => {
    expect(formatKz(12500)).toBe('12 500 Kz'.replace(' ', '\u00a0'))
    expect(localDate(new Date(2026, 11, 5))).toBe('2026-12-05')
  })
})
