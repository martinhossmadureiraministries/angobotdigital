import type { CSSProperties } from 'react'
import type { WebsiteTemplate } from '../data/templates'
import { getTemplateImage, getTemplatePreviewImage } from '../data/templateImages'

interface TemplatePreviewProps {
  template: WebsiteTemplate
  className?: string
}

// All catalogue images keep their aspect ratio (≈ 1200×805) so the browser can reserve space.
const IMAGE_WIDTH = 640
const IMAGE_HEIGHT = 429

export default function TemplatePreview({ template, className = '' }: TemplatePreviewProps) {
  const image = getTemplateImage(template.id)
  const previewImage = getTemplatePreviewImage(template.id)
  const theme = {
    '--template-accent': template.accent,
    '--template-tint': template.tint,
  } as CSSProperties

  return (
    <div
      className={`template-artwork template-artwork--${template.layout} ${className}`}
      style={theme}
      role="img"
      aria-label={`Pré-visualização do modelo ${template.name} — ${template.category}`}
    >
      <div className="template-preview-browser" aria-hidden="true">
        <i /><i /><i />
        <span>{template.wordmark.toLowerCase()}.ao</span>
      </div>
      <div className={`template-preview-site template-preview-site--${template.layout}`}>
        <div className="template-preview-header" aria-hidden="true">
          <span className="template-preview-mark">{template.wordmark.slice(0, 1)}</span>
          <b>{template.wordmark}</b>
          <span className="template-preview-nav">{template.navigation[0]?.label}</span>
          <span className="template-preview-nav">{template.navigation[1]?.label}</span>
          <span className="template-preview-contact">CONTACTO</span>
        </div>
        <div className="template-preview-hero">
          <div className="template-preview-copy">
            <span className="template-preview-eyebrow">{template.category}</span>
            <strong>{template.headline}</strong>
            <span className="template-preview-description">{template.lead}</span>
            <span className="template-preview-action">{template.primaryAction.label}<i aria-hidden="true">↗</i></span>
          </div>
          <div className="template-preview-media">
            {image ? (
              <picture>
                {previewImage && <source srcSet={previewImage} type="image/webp" />}
                <img
                  src={image}
                  alt=""
                  width={IMAGE_WIDTH}
                  height={IMAGE_HEIGHT}
                  sizes="(max-width: 560px) 90vw, (max-width: 900px) 45vw, 400px"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            ) : null}
            <span className="template-preview-media-label">{template.highlights[0]}</span>
          </div>
        </div>
        <div className="template-preview-highlights" aria-hidden="true">
          {template.highlights.slice(0, 3).map((highlight) => <span key={highlight}><i />{highlight}</span>)}
        </div>
      </div>
    </div>
  )
}
