import { useEffect } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import WhatsAppButton from './components/WhatsAppButton'
import { whatsappHref } from './lib/contact'
import HomePage from './pages/HomePage'
import TemplateDetailPage from './pages/TemplateDetailPage'
import TemplatesPage from './pages/TemplatesPage'

function RouteScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'smooth' })
      })
      return () => window.cancelAnimationFrame(frame)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <div className="container not-found-page__inner">
        <span className="not-found-page__code">404 <i /> ANGOBOT DIGITAL AO</span>
        <h1>Esta página ainda<br /><span>não existe.</span></h1>
        <p>O endereço pode estar errado. Volte ao início ou fale connosco pelo WhatsApp.</p>
        <div>
          <Link className="button button--primary" to="/"><ArrowLeft size={16} /> Voltar ao início</Link>
          <a className="button button--dark-outline" href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Preciso de ajuda para encontrar uma página.')}
            target="_blank" rel="noreferrer">Falar connosco <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </main>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const isStandalonePreview = pathname.startsWith('/preview/')

  return (
    <>
      <RouteScrollManager />
      {!isStandalonePreview && <SiteHeader />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/templates/:slug" element={<TemplateDetailPage />} />
        <Route path="/preview/:slug" element={<TemplateDetailPage standalone />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {!isStandalonePreview && <SiteFooter />}
      {!isStandalonePreview && <WhatsAppButton />}
    </>
  )
}
