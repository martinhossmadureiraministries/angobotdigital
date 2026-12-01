import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import type { WebsiteTemplate } from '../data/templates'
import { whatsappHref } from '../lib/contact'
import TemplatePreview from './TemplatePreview'

interface TemplateDemoModalProps {
  template: WebsiteTemplate
  onClose: () => void
}

export default function TemplateDemoModal({ template, onClose }: TemplateDemoModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div className="demo-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section ref={dialogRef} className="demo-dialog" role="dialog" aria-modal="true" aria-labelledby="demo-title" aria-describedby="demo-description">
        <div className="demo-dialog__topline">
          <span><span className="status-dot" /> Pré-visualização conceptual</span>
          <button ref={closeButtonRef} className="icon-button" type="button" onClick={onClose} aria-label="Fechar demonstração">
            <X size={20} />
          </button>
        </div>
        <div className="demo-dialog__content">
          <div className="demo-dialog__copy">
            <p className="eyebrow"><span className="eyebrow__line" />{template.category} · MODELO {template.wordmark}</p>
            <h2 id="demo-title">Uma primeira ideia.<br /><span>Feita para a sua marca.</span></h2>
            <p id="demo-description">Esta demonstração apresenta a direcção visual do conceito {template.name}. Cada conteúdo, funcionalidade e detalhe pode ser adaptado ao seu negócio.</p>
            <a
              className="button button--primary"
              href={whatsappHref(`Olá, ANGOBOT DIGITAL AO! Vi o conceito ${template.name} e gostaria de conversar sobre a sua personalização.`)}
              target="_blank"
              rel="noreferrer"
            >
              Solicitar personalização <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="demo-dialog__artwork">
            <TemplatePreview template={template} />
          </div>
        </div>
        <p className="demo-dialog__note">Pré-visualização de conceito — não é um website publicado.</p>
      </section>
    </div>
  )
}
