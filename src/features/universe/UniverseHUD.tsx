import {
  ArrowLeft,
  ArrowUpRight,
  BedDouble,
  BriefcaseBusiness,
  Building2,
  ContactRound,
  Cpu,
  Dumbbell,
  GraduationCap,
  HardHat,
  HeartHandshake,
  House,
  Layers3,
  Map,
  MessageCircle,
  PartyPopper,
  Plane,
  Radio,
  Scale,
  Scissors,
  ShoppingBag,
  Sparkles,
  Sprout,
  Stethoscope,
  Truck,
  Utensils,
  UserRound,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import Brand from '../../components/Brand'
import { WHATSAPP_DISPLAY, whatsappHref } from '../../lib/contact'
import UniverseCommercialPanel from './UniverseCommercialPanel'
import {
  getUniverseWorld,
  universeRegions,
  universeWorlds,
  type UniverseRegionId,
  type UniverseWorldIconKey,
  type UniverseWorldId,
} from './universeWorlds'
interface UniverseHUDProps {
  activeRegionId: UniverseRegionId
  selectedWorld: UniverseWorldId | null
  onSelectRegion: (id: UniverseRegionId) => void
  onSelectWorld: (id: UniverseWorldId) => void
  onEnterDemo: (id: UniverseWorldId) => void
  onReturnToMap: () => void
}

const worldIcons: Record<UniverseWorldIconKey, LucideIcon> = {
  building: Building2,
  utensils: Utensils,
  hotel: BedDouble,
  medical: Stethoscope,
  school: GraduationCap,
  home: House,
  person: UserRound,
  shop: ShoppingBag,
  beauty: Sparkles,
  barber: Scissors,
  fitness: Dumbbell,
  construction: HardHat,
  law: Scale,
  transport: Truck,
  travel: Plane,
  events: PartyPopper,
  community: HeartHandshake,
  agriculture: Sprout,
  technology: Cpu,
  resume: ContactRound,
}

function WorldIcon({ icon, size = 16 }: { icon: UniverseWorldIconKey; size?: number }) {
  const Icon = worldIcons[icon]
  return <Icon size={size} strokeWidth={1.7} aria-hidden="true" />
}

export default function UniverseHUD({
  activeRegionId,
  selectedWorld,
  onSelectRegion,
  onSelectWorld,
  onEnterDemo,
  onReturnToMap,
}: UniverseHUDProps) {
  const activeWorld = getUniverseWorld(selectedWorld)
  const activeRegion = universeRegions.find((region) => region.id === activeRegionId) ?? universeRegions[0]
  const regionWorlds = universeWorlds.filter((world) => world.regionId === activeRegion.id)
  const contactHref = whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre um projecto digital.')
  const [commercialOpen, setCommercialOpen] = useState(false)
  const commercialTriggerRef = useRef<HTMLButtonElement | null>(null)
  const regionTabsRef = useRef<HTMLElement | null>(null)

  const closeCommercial = useCallback(() => {
    setCommercialOpen(false)
    window.requestAnimationFrame(() => commercialTriggerRef.current?.focus())
  }, [])

  const exploreModels = useCallback(() => {
    setCommercialOpen(false)
    window.requestAnimationFrame(() => regionTabsRef.current?.querySelector('button')?.focus())
  }, [])

  useEffect(() => {
    if (!commercialOpen) return
    const panel = document.getElementById('universe-commercial-panel')
    const focusables = () => panel
      ? Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'))
        .filter((element) => element.getClientRects().length > 0)
      : []

    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCommercial()
        return
      }
      if (event.key !== 'Tab') return
      const items = focusables()
      const first = items[0]
      const last = items[items.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleKeydown)
    return () => window.removeEventListener('keydown', handleKeydown)
  }, [commercialOpen, closeCommercial])

  return (
    <div className={`universe-hud${commercialOpen ? ' universe-hud--commercial-open' : ''}${activeWorld ? ' universe-hud--world-selected' : ''}`}>
      <header className="universe-topbar">
        <div className="universe-topbar__identity">
          <Brand light />
          <span className="universe-topbar__signal"><i /> UNIVERSO ONLINE</span>
        </div>
        <nav className="universe-topbar__nav" aria-label="Navegação do universo">
          <Link to="/templates"><Layers3 size={14} /> Catálogo</Link>
          <button
            ref={commercialTriggerRef}
            className="universe-topbar__commercial"
            type="button"
            aria-expanded={commercialOpen}
            aria-controls="universe-commercial-panel"
            onClick={() => setCommercialOpen((open) => !open)}
          >
            <BriefcaseBusiness size={14} /> Serviços
          </button>
          <Link className="universe-topbar__institutional" to="/">Site institucional</Link>
          <a href={contactHref} target="_blank" rel="noreferrer" aria-label={`Falar com a ANGOBOT pelo WhatsApp ${WHATSAPP_DISPLAY}`}>
            <MessageCircle size={14} /><span>WhatsApp</span><ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <aside className="universe-explorer-panel" aria-label="Explorador dos 20 mundos">
        <div className="universe-explorer-panel__heading">
          <div>
            <span className="universe-explorer-panel__eyebrow"><Map size={12} /> CARTOGRAFIA DIGITAL</span>
            <strong>20 modelos <i /> 5 sectores</strong>
          </div>
          <span className="universe-map-status"><Map size={12} /> MAPA INTERACTIVO</span>
        </div>

        <nav ref={regionTabsRef} className="universe-region-tabs" aria-label="Regiões do universo">
          {universeRegions.map((region, index) => (
            <button
              key={region.id}
              className={`universe-region-tab${region.id === activeRegion.id ? ' is-active' : ''}`}
              type="button"
              aria-pressed={region.id === activeRegion.id}
              onClick={() => onSelectRegion(region.id)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <b>{region.shortName}</b>
            </button>
          ))}
        </nav>

        <div className="universe-region-summary" key={activeRegion.id}>
          <span className="universe-region-summary__code">{activeRegion.code} · 04 MUNDOS</span>
          <h2>{activeRegion.name}</h2>
          <p>{activeRegion.description}</p>
        </div>

        <div className="universe-world-list" aria-label={`Mundos da região ${activeRegion.name}`}>
          {regionWorlds.map((world) => (
            <button
              key={world.id}
              className={`universe-world-choice${world.id === selectedWorld ? ' is-active' : ''}`}
              type="button"
              aria-pressed={world.id === selectedWorld}
              onClick={() => onSelectWorld(world.id)}
            >
              <span className="universe-world-choice__icon" style={{ color: world.accent }}><WorldIcon icon={world.icon} /></span>
              <span className="universe-world-choice__copy">
                <b>{world.name}</b>
                <small>{world.category}</small>
              </span>
              <span className="universe-world-choice__index">{String(world.number).padStart(2, '0')}</span>
            </button>
          ))}
        </div>

        <p className="universe-explorer-panel__hint">
          Seleccione um ponto no mapa ou deslize a lista para explorar os modelos.
        </p>
      </aside>

      {commercialOpen && (
        <UniverseCommercialPanel onClose={closeCommercial} onExploreModels={exploreModels} />
      )}

      <section
        className={`universe-world-card${activeWorld ? ' is-selected' : ' is-overview'}`}
        style={activeWorld ? { '--world-accent': activeWorld.accent } as CSSProperties : undefined}
        aria-labelledby="universe-world-title"
      >
        {/* Região viva separada para que apenas o título/descrição do mundo sejam anunciados,
            sem repetir botões e ligações a cada mudança de selecção. */}
        <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          {activeWorld
            ? `${activeWorld.name}. ${activeWorld.regionName}. ${activeWorld.description}`
            : `Região ${activeRegion.name}: ${activeRegion.description}`}
        </div>
        {activeWorld ? (
          <>
            <div className="universe-world-card__meta">
              <span><WorldIcon icon={activeWorld.icon} size={14} /> {activeWorld.regionCode} / DEMONSTRAÇÃO</span>
              <span>MUNDO {String(activeWorld.number).padStart(2, '0')} / 20</span>
            </div>
            <h1 id="universe-world-title">{activeWorld.name}</h1>
            <p>{activeWorld.description}</p>
            <p className="universe-world-card__commercial-copy">Explore este modelo demonstrativo ou peça uma versão adaptada à identidade do seu negócio.</p>
            <div className="universe-world-card__actions">
              <button className="universe-world-card__action" type="button" onClick={() => onEnterDemo(activeWorld.id)}>
                Explorar demonstração <ArrowUpRight size={16} />
              </button>
              <a
                className="universe-world-card__request"
                href={whatsappHref(`Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um website semelhante ao modelo "${activeWorld.name}".`)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Solicitar um website semelhante ao modelo ${activeWorld.name} pelo WhatsApp`}
              >
                <MessageCircle size={14} /> Solicitar um website semelhante
              </a>
              <a
                className="universe-world-card__request"
                href={whatsappHref(`Olá, ANGOBOT DIGITAL AO! Gostaria de pedir a personalização do modelo "${activeWorld.name}" para o meu negócio.`)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Pedir personalização do modelo ${activeWorld.name} pelo WhatsApp`}
              >
                <MessageCircle size={14} /> Pedir personalização
              </a>
            </div>
            <button className="universe-world-card__return" type="button" onClick={onReturnToMap}>
              <ArrowLeft size={14} /> Voltar ao mapa
            </button>
            <span className="universe-world-card__hint">A demonstração abre sobre o universo; a sua posição fica guardada.</span>
          </>
        ) : (
          <>
            <div className="universe-world-card__meta">
              <span><Radio size={13} /> {activeRegion.code} / MAPA EXPLORÁVEL</span>
              <span>20 MUNDOS</span>
            </div>
            <h1 id="universe-world-title">Um universo de possibilidades.</h1>
            <p>{activeRegion.description} Escolha um modelo no mapa ou na lista para ver os detalhes e abrir a demonstração.</p>
            <span className="universe-world-card__hint">Explore pelo mapa, pelos sectores ou pela lista de modelos.</span>
          </>
        )}
      </section>

      <div className="universe-hud__footer">
        <span>O FUTURO DIGITAL COMEÇA AQUI.</span>
        <span>{WHATSAPP_DISPLAY} <i /> CUÍTO · BIÉ</span>
      </div>
    </div>
  )
}
