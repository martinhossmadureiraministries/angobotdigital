import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import Brand from './Brand'
import { WHATSAPP_DISPLAY, whatsappHref } from '../lib/contact'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand-block">
            <Brand light />
            <p>Automação, transformação digital e desenvolvimento de soluções para PMEs e empreendedores em Angola.</p>
          </div>
          <div className="site-footer__links">
            <div>
              <p className="site-footer__label">Navegação</p>
              <Link to="/#sobre">Sobre nós</Link>
              <Link to="/#servicos">Serviços</Link>
              <Link to="/#projectos">Projectos</Link>
              <Link to="/templates">Explorar templates</Link>
            </div>
            <div>
              <p className="site-footer__label">Contacto directo</p>
              <a href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de falar sobre um projecto.')} target="_blank" rel="noreferrer">
                <MessageCircle size={15} /> WhatsApp
              </a>
              <span>{WHATSAPP_DISPLAY}</span>
            </div>
            <div>
              <p className="site-footer__label">Sede</p>
              <span><MapPin size={15} /> Cuíto, Bié · Angola</span>
            </div>
            <div>
              <p className="site-footer__label">Redes sociais</p>
              <a href="https://ao.linkedin.com/in/angobot-digital-a519a03ab" target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <a href="https://www.facebook.com/angobotdigital/" target="_blank" rel="noreferrer">
                Facebook <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} ANGOBOT DIGITAL AO. Todos os direitos reservados.</span>
          <a href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Vamos conversar sobre o futuro digital do meu negócio.')} target="_blank" rel="noreferrer">
            O futuro digital começa aqui <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
