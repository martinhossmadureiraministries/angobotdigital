import { ArrowDownRight, ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Brand from '../../components/Brand'
import { whatsappHref } from '../../lib/contact'

interface UniverseIntroProps {
  entering: boolean
  onEnter: () => void
}

export default function UniverseIntro({ entering, onEnter }: UniverseIntroProps) {
  return (
    <section className={`universe-intro${entering ? ' universe-intro--leaving' : ''}`} aria-labelledby="universe-title">
      <div className="universe-intro__topline">
        <span><i /> ANGOLA · CUÍTO, BIÉ</span>
        <Link to="/">Versão institucional <ArrowUpRight size={14} /></Link>
      </div>
      <div className="universe-intro__content">
        <span className="universe-intro__eyebrow"><Sparkles size={14} /> EXPERIÊNCIA DIGITAL · 001</span>
        <div className="universe-intro__brand"><Brand light /></div>
        <h1 id="universe-title">O futuro digital<br /><span>começa aqui.</span></h1>
        <p className="universe-intro__lead">Uma nova forma de explorar websites, aplicações, sistemas digitais e soluções de automação.</p>
        <button className="universe-enter" type="button" onClick={onEnter} disabled={entering}>
          <span>{entering ? 'A ABRIR O UNIVERSO' : 'EXPLORAR SOLUÇÕES'}</span>
          {entering ? <span className="universe-enter__loader" aria-hidden="true" /> : <ArrowDownRight size={18} aria-hidden="true" />}
        </button>
        <div className="universe-intro__links">
          <Link className="universe-intro__secondary" to="/templates">Explorar os 20 modelos <ArrowUpRight size={14} /></Link>
          <a
            className="universe-intro__secondary"
            href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre uma solução digital para o meu negócio.')}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={14} /> Falar com a Angobot <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <div className="universe-intro__footer">
        <span>MAPA INTERACTIVO · 20 MODELOS · 5 SECTORES</span>
        <span>ANGOBOT DIGITAL AO <i /> PRONTO A EXPLORAR</span>
      </div>
    </section>
  )
}
