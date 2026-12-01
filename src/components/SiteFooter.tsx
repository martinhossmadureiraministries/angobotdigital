import { ArrowUpRight, MessageCircle } from 'lucide-react'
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
            <p>Estratégia, design e tecnologia para dar forma ao próximo passo do seu negócio.</p>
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
