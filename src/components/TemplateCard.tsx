import { ArrowUpRight, Eye } from 'lucide-react'
import type { WebsiteTemplate } from '../data/templates'
import { whatsappHref } from '../lib/contact'
import TemplatePreview from './TemplatePreview'

interface TemplateCardProps {
  template: WebsiteTemplate
  index: number
  onPreview: (template: WebsiteTemplate) => void
}

export default function TemplateCard({ template, index, onPreview }: TemplateCardProps) {
  return (
    <article className="template-card">
      <button
        type="button"
        className="template-card__preview"
        onClick={() => onPreview(template)}
        aria-label={`Ver demonstração do modelo ${template.name}`}
      >
        <TemplatePreview template={template} />
        <span className="template-card__number">{String(index + 1).padStart(2, '0')}</span>
        <span className="template-card__view-hint">Explorar conceito <ArrowUpRight size={15} /></span>
      </button>
      <div className="template-card__body">
        <div className="template-card__meta">
          <span className="template-card__category">{template.category}</span>
          <span className="template-card__code">ANG / {String(index + 1).padStart(2, '0')}</span>
        </div>
        <h3>{template.name}</h3>
        <p>{template.description}</p>
        <div className="template-card__actions">
          <button className="button button--outline button--small" type="button" onClick={() => onPreview(template)}>
            <Eye size={15} /> Ver demonstração
          </button>
          <a
            className="button button--soft button--small"
            href={whatsappHref(`Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar a personalização do template ${template.name} (${template.category}).`)}
            target="_blank"
            rel="noreferrer"
          >
            Personalizar <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </article>
  )
}
