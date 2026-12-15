import { renderError, root, siteId } from './site-runtime.js'

const availableTemplates = new Set([
  'empresa', 'restaurante', 'hotel', 'clinica', 'escola', 'imobiliaria',
  'portfolio-pessoal', 'loja-online', 'salao-beleza', 'barbearia', 'ginasio',
  'construcao-civil', 'escritorio-juridico', 'transportes-logistica',
  'agencia-turismo', 'eventos', 'ong', 'agricultura',
  'startup-tecnologica', 'curriculo-digital',
])

const loadDemo = async () => {
  if (!root) return
  if (!availableTemplates.has(siteId)) return renderError()

  try {
    const [response, rendererModule] = await Promise.all([
      fetch(new URL(`./${siteId}/data.json`, import.meta.url)),
      import(`./${siteId}/site.js`),
    ])
    if (!response.ok) throw new Error(`Não foi possível carregar os dados do modelo ${siteId}.`)
    const site = await response.json()
    if (typeof rendererModule.render !== 'function') throw new Error(`O modelo ${siteId} não tem um renderizador próprio.`)
    await rendererModule.render(site)
  } catch (error) {
    console.error('Não foi possível abrir a demonstração.', error)
    renderError()
  }
}

loadDemo()
