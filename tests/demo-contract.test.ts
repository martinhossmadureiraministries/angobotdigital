import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { templates } from '../src/data/templates'

const repoRoot = resolve(__dirname, '..')
const runtime = readFileSync(join(repoRoot, 'public/sites/site-runtime.js'), 'utf8')

// Fields read from `site.*` inside each renderer that must exist in the matching data.json.
function extractSiteFields(source: string) {
  const fields = new Set<string>()
  const pattern = /\bsite\.([A-Za-z_$][\w$]*)/g
  let match: RegExpExecArray | null
  while ((match = pattern.exec(source)) !== null) {
    fields.add(match[1])
  }
  return [...fields].sort()
}

function stripJsComments(source: string) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1')
}

describe('contrato entre data.json e os renderizadores das demonstrações', () => {
  it('site-runtime.js expõe os helpers usados pelos renderizadores', () => {
    for (const helper of ['escapeHtml', 'mountSite', 'bindTabs', 'bindDemoForm', 'formatKz', 'localDate', 'renderError', 'safeAccent']) {
      expect(runtime, `helper em falta no runtime: ${helper}`).toMatch(new RegExp(`export const ${helper}\\b`))
    }
  })

  it('todos os campos site.* lidos por cada site.js existem no respectivo data.json', () => {
    for (const template of templates) {
      const renderer = stripJsComments(readFileSync(join(repoRoot, 'public/sites', template.id, 'site.js'), 'utf8'))
      const data = JSON.parse(readFileSync(join(repoRoot, 'public/sites', template.id, 'data.json'), 'utf8')) as Record<string, unknown>
      const fields = extractSiteFields(renderer)
      expect(fields.length, `sem campos detectados em ${template.id}`).toBeGreaterThan(3)
      const missing = fields.filter((field) => !(field in data))
      expect(missing, `${template.id}/site.js lê campos inexistentes em data.json: ${missing.join(', ')}`).toEqual([])
    }
  })

  it('o runtime valida o accent antes de o injectar em CSS', () => {
    expect(runtime).toMatch(/ACCENT_PATTERN/)
    expect(runtime).toMatch(/safeAccent\(site\.accent\)/)
    expect(runtime).not.toMatch(/--site-accent:\$\{escapeHtml\(site\.accent\)\}/)
  })

  it('os callbacks de bindDemoForm escrevem texto sem escapeHtml (bindDemoForm usa textContent)', () => {
    for (const template of templates) {
      const renderer = readFileSync(join(repoRoot, 'public/sites', template.id, 'site.js'), 'utf8')
      const start = renderer.indexOf('bindDemoForm(')
      if (start === -1) continue
      let depth = 0
      const open = renderer.indexOf('(', start)
      let end = -1
      for (let index = open; index < renderer.length; index++) {
        const char = renderer[index]
        if (char === '(') depth++
        else if (char === ')') {
          depth--
          if (depth === 0) {
            end = index
            break
          }
        }
      }
      expect(end, `bindDemoForm não fecha em ${template.id}`).toBeGreaterThan(start)
      const region = renderer.slice(start, end)
      expect(region, `${template.id} volta a escapar texto mostrado via textContent`).not.toContain('escapeHtml(')
    }
  })

  it('o carregamento dos dados usa um URL relativo ao módulo (portável em subpaths)', () => {
    const entry = readFileSync(join(repoRoot, 'public/sites/site.js'), 'utf8')
    expect(entry).toContain('new URL(`./${siteId}/data.json`, import.meta.url)')
    expect(entry).not.toContain('fetch(`/sites/${siteId}/data.json`)')
  })
})
