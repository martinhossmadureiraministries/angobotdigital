import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Code2,
  Globe2,
  MessageCircle,
  MousePointerClick,
  RefreshCw,
  ShoppingBag,
  UserRound,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { WHATSAPP_DISPLAY, whatsappHref } from '../../lib/contact'

interface UniverseCommercialPanelProps {
  onClose: () => void
  onExploreModels: () => void
}

const services: Array<{ title: string; description: string; icon: LucideIcon }> = [
  {
    title: 'Websites institucionais',
    description: 'Apresente a sua empresa, actividade e marca.',
    icon: Building2,
  },
  {
    title: 'Lojas online',
    description: 'Uma presença de comércio online pensada para o seu negócio.',
    icon: ShoppingBag,
  },
  {
    title: 'Landing pages',
    description: 'Uma página focada numa oferta, campanha ou iniciativa.',
    icon: MousePointerClick,
  },
  {
    title: 'Profissionais e empreendedores',
    description: 'Apresente serviços, experiência e actividade profissional.',
    icon: UserRound,
  },
  {
    title: 'Desenvolvimento personalizado',
    description: 'Um website definido em conjunto a partir das necessidades do projecto.',
    icon: Code2,
  },
  {
    title: 'Redesign de websites',
    description: 'Renovação visual e estrutural de um website existente.',
    icon: RefreshCw,
  },
]

const personalizedWebsiteHref = whatsappHref(
  'Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre o desenvolvimento personalizado de um website para o meu negócio, sem partir necessariamente de um modelo.',
)

const contactHref = whatsappHref(
  'Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre os vossos serviços de website, domínio e alojamento.',
)

export default function UniverseCommercialPanel({ onClose, onExploreModels }: UniverseCommercialPanelProps) {
  return (
    <aside className="universe-commercial-panel" id="universe-commercial-panel" aria-labelledby="universe-commercial-title">
      <header className="universe-commercial-panel__header">
        <div>
          <span className="universe-commercial-panel__eyebrow"><Globe2 size={12} /> ANGOBOT DIGITAL AO · SOLUÇÕES WEB</span>
          <h2 id="universe-commercial-title">Criamos websites profissionais que fazem o seu negócio crescer.</h2>
          <p>Criamos websites completos e personalizados para empresas, profissionais e empreendedores em Angola — a partir de um modelo ou desenvolvidos de raiz.</p>
        </div>
        <button className="universe-commercial-panel__close" type="button" onClick={onClose} aria-label="Fechar serviços e contacto" autoFocus>
          <X size={17} />
        </button>
      </header>

      <div className="universe-commercial-panel__body">
        <section className="universe-commercial-panel__section" aria-labelledby="universe-services-title">
          <div className="universe-commercial-panel__section-heading">
            <span>O QUE FAZEMOS</span>
            <h3 id="universe-services-title">Serviços digitais</h3>
          </div>
          <ul className="universe-commercial-services">
            {services.map(({ title, description, icon: Icon }) => (
              <li className="universe-commercial-service" key={title}>
                <span className="universe-commercial-service__icon"><Icon size={16} strokeWidth={1.7} aria-hidden="true" /></span>
                <span><strong>{title}</strong><small>{description}</small></span>
              </li>
            ))}
          </ul>
        </section>

        <section className="universe-commercial-hosting" aria-labelledby="universe-hosting-title">
          <span className="universe-commercial-panel__section-label">SOLUÇÕES COMPLETAS</span>
          <h3 id="universe-hosting-title">Website, domínio e alojamento</h3>
          <p>A Angobot oferece soluções completas de website, domínio e alojamento. As condições e as renovações são apresentadas com transparência antes de avançar.</p>
        </section>

        <section className="universe-commercial-models" aria-labelledby="universe-models-title">
          <div>
            <span className="universe-commercial-panel__section-label">PONTO DE PARTIDA</span>
            <h3 id="universe-models-title">Explore os 20 modelos</h3>
            <p>Veja as demonstrações por sector e escolha um modelo para apresentar o seu projecto.</p>
          </div>
          <button type="button" onClick={onExploreModels}>
            Explorar modelos <ArrowRight size={15} />
          </button>
        </section>

        <section className="universe-commercial-contact" aria-labelledby="universe-contact-title">
          <div className="universe-commercial-contact__details">
            <span className="universe-commercial-panel__section-label">CONTACTO · CUÍTO, BIÉ</span>
            <h3 id="universe-contact-title">Vamos falar sobre o seu projecto?</h3>
            <a href={contactHref} target="_blank" rel="noreferrer" aria-label={`Contactar a ANGOBOT pelo WhatsApp ${WHATSAPP_DISPLAY}`}>
              <MessageCircle size={15} /> {WHATSAPP_DISPLAY} <ArrowUpRight size={14} />
            </a>
          </div>
          <a className="universe-commercial-contact__custom" href={personalizedWebsiteHref} target="_blank" rel="noreferrer">
            Pedir website personalizado <ArrowUpRight size={15} />
          </a>
        </section>
      </div>
    </aside>
  )
}
