import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { templates, templateCategories } from '../src/data/templates'
import { getTemplateImage, getTemplatePreviewImage } from '../src/data/templateImages'
import { universeRegions, universeWorlds } from '../src/features/universe/universeWorlds'

const repoRoot = resolve(__dirname, '..')
const sitesDir = join(repoRoot, 'public/sites')

describe('catálogo de modelos', () => {
  it('tem exactamente 20 modelos com ids únicos', () => {
    expect(templates).toHaveLength(20)
    expect(new Set(templates.map((template) => template.id)).size).toBe(20)
  })

  it('cada modelo tem imagem principal e pré-visualização existentes em disco', () => {
    for (const template of templates) {
      const image = getTemplateImage(template.id)
      const preview = getTemplatePreviewImage(template.id)
      expect(image, `imagem em falta para ${template.id}`).toBeTruthy()
      expect(preview, `pré-visualização em falta para ${template.id}`).toBeTruthy()
      expect(existsSync(join(repoRoot, 'public', image!)), `ficheiro em falta: ${image}`).toBe(true)
      expect(existsSync(join(repoRoot, 'public', preview!)), `ficheiro em falta: ${preview}`).toBe(true)
    }
  })

  it('cada modelo tem uma demonstração autónoma válida em public/sites', () => {
    for (const template of templates) {
      const dir = join(sitesDir, template.id)
      expect(statSync(dir).isDirectory(), `pasta em falta: ${template.id}`).toBe(true)
      for (const file of ['index.html', 'data.json', 'design.css', 'interactions.css', 'site.js']) {
        expect(existsSync(join(dir, file)), `${template.id}/${file} em falta`).toBe(true)
      }
      const html = readFileSync(join(dir, 'index.html'), 'utf8')
      expect(html).toContain(`data-site="${template.id}"`)
      expect(html).toContain('name="robots" content="noindex')
      const data = JSON.parse(readFileSync(join(dir, 'data.json'), 'utf8')) as { accent: string; lead: string }
      expect(data.accent).toBe(template.accent)
      expect(data.lead.length).toBeGreaterThan(20)
    }
  })

  it('não existem pastas em public/sites sem modelo correspondente', () => {
    const dirs = readdirSync(sitesDir).filter((entry) => statSync(join(sitesDir, entry)).isDirectory())
    const ids = new Set(templates.map((template) => template.id))
    expect(dirs.filter((dir) => !ids.has(dir))).toEqual([])
  })

  it('o universo mapeia cada modelo para um único mundo e região', () => {
    expect(universeWorlds).toHaveLength(templates.length)
    expect(new Set(universeWorlds.map((world) => world.id)).size).toBe(templates.length)
    expect(universeRegions).toHaveLength(5)
    for (const region of universeRegions) {
      expect(region.worldIds).toHaveLength(4)
    }
  })

  it('as categorias começam por "Todos" e cobrem todos os modelos', () => {
    expect(templateCategories[0]).toBe('Todos')
    for (const template of templates) {
      expect(templateCategories).toContain(template.category)
    }
  })
})
