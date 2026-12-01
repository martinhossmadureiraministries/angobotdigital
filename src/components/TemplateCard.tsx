import type { CSSProperties } from 'react'
import type { WebsiteTemplate } from '../data/templates'
import { whatsappHref } from '../lib/contact'
import TemplatePreview from './TemplatePreview'

interface TemplateCardProps {
  template: WebsiteTemplate
}

export default function TemplateCard({ template }: TemplateCardProps) {
  const sitePath = `/sites/${template.id}/index.html`
  const requestHref = whatsappHref(`Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo ${template.name}.`)
  const theme = { '--template-accent': template.accent, '--template-tint': template.tint } as CSSProperties

  return (
    <article className="template-card" style={theme}>
      <a
        className="template-card-preview"
        href={sitePath}
        target="_blank"
        rel="noreferrer"
        aria-label={`Abrir o site demonstrativo independente ${template.name} numa nova aba`}
      >
        <TemplatePreview template={template} />
        <span className="template-card-preview-open">Abrir site completo <span aria-hidden="true">↗</span></span>
      </a>
      <div className="template-card-content">
        <div className="template-card-heading">
          <div>
            <span className="template-category">{template.category}</span>
            <h2>{template.name}</h2>
          </div>
          <span className="template-card-mark" aria-hidden="true">{template.wordmark.slice(0, 1)}</span>
        </div>
        <p>{template.description}</p>
        <div className="template-card-actions">
          <a className="button button--outline" href={sitePath} target="_blank" rel="noreferrer" aria-label={`Explorar o site demonstrativo independente ${template.name} numa nova aba`}>Explorar o site <span aria-hidden="true">↗</span></a>
          <a className="button button--primary" href={requestHref} target="_blank" rel="noreferrer" aria-label={`Solicitar orçamento para um website com o modelo ${template.name} pelo WhatsApp`}>Solicitar website com este modelo <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </article>
  )
}
