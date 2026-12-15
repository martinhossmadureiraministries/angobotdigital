import { useCallback, useEffect, useRef } from 'react'
import { ArrowLeft, ArrowUpRight, LoaderCircle, MessageCircle } from 'lucide-react'
import { whatsappHref, WHATSAPP_DISPLAY } from '../../lib/contact'
import type { UniverseWorld } from './universeWorlds'

interface UniverseDemoOverlayProps {
  world: UniverseWorld
  loaded: boolean
  closing: boolean
  onLoad: () => void
  onReturn: () => void
}

const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'

function getVisibleFocusables(root: ParentNode) {
  return Array.from(root.querySelectorAll<HTMLElement>(focusableSelector))
    .filter((element) => element.getClientRects().length > 0)
}

export default function UniverseDemoOverlay({ world, loaded, closing, onLoad, onReturn }: UniverseDemoOverlayProps) {
  const dialogRef = useRef<HTMLElement | null>(null)
  const iframeRef = useRef<HTMLIFrameElement | null>(null)
  const frameWindowRef = useRef<Window | null>(null)
  const onReturnRef = useRef(onReturn)
  const contactHref = whatsappHref(`Olá, ANGOBOT DIGITAL AO! Estou a explorar a demonstração do modelo "${world.name}" e gostaria de conversar com a equipa.`)

  useEffect(() => {
    onReturnRef.current = onReturn
  }, [onReturn])

  // Key events from the embedded same-origin demo stay in its browsing context.
  const handleFrameKeydown = useCallback((event: KeyboardEvent) => {
    const dialog = dialogRef.current
    const iframe = iframeRef.current
    if (!dialog || !iframe) return

    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      onReturnRef.current()
      return
    }

    if (event.key !== 'Tab') return
    let frameDocument: Document | null
    try {
      frameDocument = iframe.contentDocument
    } catch {
      frameDocument = null
    }
    // Cross-origin demos cannot be inspected; let the outer dialog trap handle the focus loop.
    if (!frameDocument) {
      const outerFocusables = getVisibleFocusables(dialog).filter((element) => element !== iframe)
      const firstOuter = outerFocusables[0]
      const lastOuter = outerFocusables[outerFocusables.length - 1]
      if (event.shiftKey) {
        event.preventDefault()
        lastOuter?.focus()
      } else {
        event.preventDefault()
        firstOuter?.focus()
      }
      return
    }

    const innerFocusables = getVisibleFocusables(frameDocument)
    const active = frameDocument.activeElement
    const outerFocusables = getVisibleFocusables(dialog).filter((element) => element !== iframe)
    const firstOuter = outerFocusables[0]
    const lastOuter = outerFocusables[outerFocusables.length - 1]
    const frameHasFocus = active === frameDocument.body || active === frameDocument.documentElement

    if (event.shiftKey && (!innerFocusables.length || active === innerFocusables[0] || frameHasFocus)) {
      event.preventDefault()
      event.stopPropagation()
      lastOuter?.focus()
    } else if (!event.shiftKey && (!innerFocusables.length || active === innerFocusables[innerFocusables.length - 1])) {
      event.preventDefault()
      event.stopPropagation()
      firstOuter?.focus()
    }
  }, [])

  const handleFrameLoad = useCallback(() => {
    onLoad()
    frameWindowRef.current?.removeEventListener('keydown', handleFrameKeydown, true)
    const frameWindow = iframeRef.current?.contentWindow ?? null
    frameWindowRef.current = frameWindow
    frameWindow?.addEventListener('keydown', handleFrameKeydown, true)
  }, [handleFrameKeydown, onLoad])

  useEffect(() => {
    const keepFocusInsideDialog = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const dialog = dialogRef.current
      if (!dialog) return
      const focusable = getVisibleFocusables(dialog)
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return

      const active = document.activeElement
      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', keepFocusInsideDialog, true)
    return () => document.removeEventListener('keydown', keepFocusInsideDialog, true)
  }, [])

  useEffect(() => () => {
    frameWindowRef.current?.removeEventListener('keydown', handleFrameKeydown, true)
  }, [handleFrameKeydown])

  return (
    <section
      ref={dialogRef}
      className={`universe-demo-overlay${loaded ? ' is-loaded' : ''}${closing ? ' is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="universe-demo-title"
      aria-busy={!loaded}
    >
      <header className="universe-demo-toolbar">
        <button className="universe-demo-toolbar__back" type="button" onClick={onReturn} autoFocus>
          <ArrowLeft size={16} /> Voltar ao universo
        </button>
        <div className="universe-demo-toolbar__identity">
          <span>{world.regionCode} · MUNDO {String(world.number).padStart(2, '0')}</span>
          <strong id="universe-demo-title">{world.name}</strong>
        </div>
        <div className="universe-demo-toolbar__actions">
          <a href={world.href} target="_blank" rel="noreferrer" aria-label={`Abrir a demonstração de ${world.name} num novo separador`}>
            <span>Abrir noutro separador</span> <ArrowUpRight size={15} />
          </a>
          <a
            className="universe-demo-toolbar__whatsapp"
            href={contactHref}
            target="_blank"
            rel="noreferrer"
            aria-label={`Conversar sobre o modelo ${world.name} pelo WhatsApp ${WHATSAPP_DISPLAY}`}
          >
            <MessageCircle size={15} /> <span>WhatsApp</span>
          </a>
        </div>
      </header>
      <div className="universe-demo-frame">
        {!loaded && (
          <div className="universe-demo-frame__loading" role="status" aria-live="polite">
            <LoaderCircle size={24} />
            <span>A abrir a demonstração de {world.name}…</span>
          </div>
        )}
        <iframe
          ref={iframeRef}
          key={world.id}
          className={loaded ? 'is-loaded' : ''}
          src={world.href}
          title={`${world.name} — demonstração ANGOBOT DIGITAL AO`}
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={handleFrameLoad}
        />
      </div>
    </section>
  )
}
