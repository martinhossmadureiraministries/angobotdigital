import { ArrowDownRight, ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Brand from '../../components/Brand'
import { whatsappHref } from '../../lib/contact'
import type { GraphicsMode } from './UniverseExperience'

interface UniverseIntroProps {
  entering: boolean
  graphicsMode: GraphicsMode
  onEnter: () => void
}

export default function UniverseIntro({ entering, graphicsMode, onEnter }: UniverseIntroProps) {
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
        <p className="universe-intro__lead">Uma nova forma de explorar websites, comércio digital e soluções criadas à sua medida.</p>
        <button className="universe-enter" type="button" onClick={onEnter} disabled={entering}>
          <span>{entering ? 'A ABRIR O UNIVERSO' : 'ENTRAR NO UNIVERSO'}</span>
          {entering ? <span className="universe-enter__loader" aria-hidden="true" /> : <ArrowDownRight size={18} aria-hidden="true" />}
        </button>
        <div className="universe-intro__links">
          <Link className="universe-intro__secondary" to="/templates">Explorar os 20 modelos <ArrowUpRight size={14} /></Link>
          <a
            className="universe-intro__secondary"
            href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre um website para o meu negócio.')}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={14} /> Falar com a Angobot <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <div className="universe-intro__footer" role="status" aria-live="polite">
        <span>{graphicsMode === '3d' ? 'UNIVERSO 3D · INTERACÇÃO POR TOQUE OU RATO' : 'MODO LEVE · EXPERIÊNCIA ADAPTADA AO DISPOSITIVO'}</span>
        <span>ANGOBOT DIGITAL AO <i /> {graphicsMode === '3d' ? 'SINAL ESTÁVEL' : 'PRONTO A EXPLORAR'}</span>
      </div>
    </section>
  )
}
