import { lazy, Suspense, useEffect } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import SeoManager from './components/SeoManager'
import WhatsAppButton from './components/WhatsAppButton'
import { templates } from './data/templates'
import { whatsappHref } from './lib/contact'

const HomePage = lazy(() => Promise.all([
  import('./pages/HomePage'),
  import('./immersive-home.css'),
  import('./template-experience.css'),
]).then(([page]) => page))
const TemplatesPage = lazy(() => Promise.all([
  import('./pages/TemplatesPage'),
  import('./template-experience.css'),
]).then(([page]) => page))
const UniversePage = lazy(() => import('./pages/UniversePage'))

function UniverseRouteFallback() {
  return (
    <main
      aria-busy="true"
      aria-live="polite"
      style={{ display: 'grid', minHeight: '100vh', placeItems: 'center', color: '#c7e3ff', background: '#08152D' }}
    >
      A preparar o mapa interactivo…
    </main>
  )
}

function HomeRouteFallback() {
  return <main aria-busy="true" style={{ minHeight: '100svh', background: '#050607' }} />
}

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

function StandaloneSiteRedirect() {
  const { slug } = useParams<{ slug: string }>()

  useEffect(() => {
    const template = templates.find((item) => item.id === slug)
    window.location.replace(template ? `/sites/${template.id}/index.html` : '/templates')
  }, [slug])

  return <main aria-live="polite">A abrir o site demonstrativo...</main>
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
  const isStandaloneSiteRedirect = pathname.startsWith('/preview/') || /^\/templates\/[^/]+\/?$/.test(pathname)
  const isUniversePage = /^\/universo\/?$/.test(pathname)
  const showSiteChrome = !isStandaloneSiteRedirect && !isUniversePage
  const usesImmersiveHome = pathname === '/'

  return (
    <div className={usesImmersiveHome ? 'angobot-immersive' : undefined}>
      <RouteScrollManager />
      <SeoManager />
      {showSiteChrome && <SiteHeader />}
      <Routes>
        <Route path="/" element={<Suspense fallback={<HomeRouteFallback />}><HomePage /></Suspense>} />
        <Route
          path="/universo"
          element={
            <Suspense fallback={<UniverseRouteFallback />}>
              <UniversePage />
            </Suspense>
          }
        />
        <Route path="/templates" element={<Suspense fallback={<HomeRouteFallback />}><TemplatesPage /></Suspense>} />
        <Route path="/templates/:slug" element={<StandaloneSiteRedirect />} />
        <Route path="/preview/:slug" element={<StandaloneSiteRedirect />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {showSiteChrome && <SiteFooter />}
      {showSiteChrome && <WhatsAppButton />}
    </div>
  )
}
