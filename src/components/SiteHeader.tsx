import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import Brand from './Brand'
import { whatsappHref } from '../lib/contact'

const navigation = [
  { label: 'Início', to: '/#inicio' },
  { label: 'Sobre nós', to: '/#sobre' },
  { label: 'Serviços', to: '/#servicos' },
  { label: 'Portfólio', to: '/#projectos' },
  { label: 'Modelos', to: '/templates' },
  { label: 'Blog', to: '/blog' },
  { label: 'Processo', to: '/#processo' },
  { label: 'Websites', to: '/#planos' },
  { label: 'Contactos', to: '/#contactos' },
]

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const locationKey = `${location.pathname}${location.search}${location.hash}`
  const [lastLocationKey, setLastLocationKey] = useState(locationKey)

  // Fecha o menu móvel quando a rota muda (ajuste de estado durante a renderização,
  // padrão recomendado pelo React para derivar estado de props/contexto).
  if (locationKey !== lastLocationKey) {
    setLastLocationKey(locationKey)
    if (menuOpen) setMenuOpen(false)
  }

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuToggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const handleNavigationClick = (event: MouseEvent<HTMLAnchorElement>, to: string) => {
    setMenuOpen(false)
    const sectionId = to.split('#')[1]
    if (sectionId && location.pathname === '/' && location.hash === `#${sectionId}`) {
      event.preventDefault()
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Brand />
        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="primary-navigation" className={`site-nav${menuOpen ? ' site-nav--open' : ''}`} aria-label="Navegação principal">
          {navigation.map((item) => {
            const activeTarget = `/${location.hash || '#inicio'}`
            const isTemplatesSection = location.pathname === '/templates' || location.pathname.startsWith('/templates/')
            const isBlogSection = location.pathname === '/blog' || location.pathname.startsWith('/blog/')
            const active = isTemplatesSection
              ? item.to === '/templates'
              : isBlogSection
                ? item.to === '/blog'
                : location.pathname === '/' && item.to === activeTarget
            return (
              <Link
                key={item.label}
                className={`site-nav__link${active ? ' site-nav__link--active' : ''}`}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                onClick={(event) => handleNavigationClick(event, item.to)}
              >
                {item.label}
              </Link>
            )
          })}
          <Link
            className="site-nav__mobile-cta"
            to="/#contactos"
            onClick={(event) => handleNavigationClick(event, '/#contactos')}
          >
            Solicitar orçamento <ArrowUpRight size={16} />
          </Link>
        </nav>
        <a className="header-cta" href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre os vossos serviços digitais para o meu negócio.')}
          target="_blank" rel="noreferrer">
          <span>Solicitar orçamento</span><ArrowUpRight size={16} strokeWidth={1.8} />
        </a>
      </div>
    </header>
  )
}
