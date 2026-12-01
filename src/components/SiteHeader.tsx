import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import Brand from './Brand'
import { whatsappHref } from '../lib/contact'

const navigation = [
  { label: 'Início', to: '/' },
  { label: 'Sobre', to: '/#sobre' },
  { label: 'Serviços', to: '/#servicos' },
  { label: 'Projectos', to: '/#projectos' },
  { label: 'Templates', to: '/templates' },
]

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Brand />
        <button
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
            const active = item.to === '/templates' ? location.pathname === '/templates' : item.to === '/' && location.pathname === '/' && !location.hash
            return (
              <Link
                key={item.label}
                className={`site-nav__link${active ? ' site-nav__link--active' : ''}`}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            )
          })}
          <Link className="site-nav__mobile-cta" to="/#contactos" onClick={() => setMenuOpen(false)}>
            Vamos conversar <ArrowUpRight size={16} />
          </Link>
        </nav>
        <a className="header-cta" href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre um projecto digital.')} target="_blank" rel="noreferrer">
          <span>Fale connosco</span><ArrowUpRight size={16} strokeWidth={1.8} />
        </a>
      </div>
    </header>
  )
}
