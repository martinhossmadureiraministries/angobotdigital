import { useEffect } from 'react'
import type { CSSProperties } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import TemplateScene from '../components/TemplateScene'
import { getTemplateImage } from '../data/templateImages'
import { templates, type TemplateAction, type TemplateContentItem, type WebsiteTemplate } from '../data/templates'
import { whatsappHref } from '../lib/contact'

function templateQuoteMessage(templateName: string, subject?: string) {
  const context = subject ? ` Estou especialmente interessado em: ${subject}.` : ''
  return `Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo ${templateName}.${context}`
}

function DemoScene({ template, className = '' }: { template: WebsiteTemplate; className?: string }) {
  const image = getTemplateImage(template.id)

  if (image) {
    return (
      <>
        <img className={`demo-art-photo ${className}`} src={image} alt="" loading="lazy" />
        <span className="demo-art-photo-shade" aria-hidden="true" />
      </>
    )
  }

  return (
    <svg className={className} viewBox="0 0 300 270" aria-hidden="true" focusable="false">
      <TemplateScene template={template} />
    </svg>
  )
}

function DemoHeroArt({ template }: { template: WebsiteTemplate }) {
  const artClass = `demo-hero-art demo-hero-art--${template.layout}`

  switch (template.layout) {
    case 'company':
      return <div className={artClass}><div className="demo-art-company-top"><span>VISÃO GERAL</span><span>01 / EMPRESA</span></div><DemoScene template={template} /><div className="demo-art-company-foot"><i /> Uma presença clara para a sua marca</div></div>
    case 'restaurant':
      return <div className={artClass}><div className="demo-art-restaurant-label"><span>DA COZINHA</span><b>MENU · AMBIENTE · SABOR</b></div><DemoScene template={template} /><div className="demo-art-restaurant-foot"><span>UMA AMOSTRA DO MENU</span><i /></div></div>
    case 'hotel':
      return <div className={artClass}><DemoScene template={template} /><div className="demo-art-hotel-caption"><span>HOSPITALIDADE</span><b>Um lugar para<br />desacelerar.</b><small>Espaços de demonstração · Angola</small></div><span className="demo-art-hotel-seal">ESTADIA<br />COM IDENTIDADE</span></div>
    case 'clinic':
      return <div className={artClass}><div className="demo-art-clinic-top"><span>INFORMAÇÃO DE SAÚDE</span><i>+</i></div><DemoScene template={template} /><div className="demo-art-clinic-foot"><span>ATENÇÃO E PROXIMIDADE</span><small>Informação demonstrativa</small></div></div>
    case 'school':
      return <div className={artClass}><div className="demo-art-school-ribbon">APRENDER · DESCOBRIR · CRESCER</div><DemoScene template={template} /><div className="demo-art-school-stamp">CADA ETAPA<br /><b>CONTA.</b></div><div className="demo-art-school-lines"><i /><i /><i /></div></div>
    case 'real-estate':
      return <div className={artClass}><DemoScene template={template} /><div className="demo-art-property-tag"><span>ESPAÇO · CONCEITO</span><b>IMÓVEIS EM DESTAQUE</b><small>Exemplos ilustrativos</small></div></div>
    case 'portfolio':
      return <div className={artClass}><div className="demo-art-portfolio-note">SELECÇÃO DE TRABALHO <span>01—03</span></div><DemoScene template={template} /><div className="demo-art-portfolio-caption"><b>FORMA<br />&amp; IDEIA</b><span>PORTFÓLIO INDEPENDENTE</span></div></div>
    case 'shop':
      return <div className={artClass}><div className="demo-art-shop-top"><span>COLECÇÃO ACTUAL</span><i>03 ARTIGOS</i></div><DemoScene template={template} /><div className="demo-art-shop-swatch"><i /><i /><i /><span>VER PRODUTOS</span></div></div>
    case 'beauty':
      return <div className={artClass}><div className="demo-art-beauty-frame"><DemoScene template={template} /></div><div className="demo-art-beauty-label"><span>UM MOMENTO PARA SI</span><b>CUIDADO COM<br />IDENTIDADE.</b></div><i className="demo-art-beauty-orbit" /></div>
    case 'barber':
      return <div className={artClass}><div className="demo-art-barber-stripe" /><DemoScene template={template} /><div className="demo-art-barber-word">CORTE <i /> CUIDADO <i /> ESTILO</div><span className="demo-art-barber-seal">B.</span></div>
    case 'gym':
      return <div className={artClass}><div className="demo-art-gym-index"><span>MOVIMENTO</span><b>01 / TREINAR</b></div><DemoScene template={template} /><div className="demo-art-gym-bottom"><span>FORÇA</span><i /><span>CONSISTÊNCIA</span></div></div>
    case 'construction':
      return <div className={artClass}><div className="demo-art-blueprint-grid" /><div className="demo-art-construction-label">ESTUDO DE PROJECTO <span>AO · 01</span></div><DemoScene template={template} /><div className="demo-art-construction-foot">PROJECTO · PLANEAMENTO · EXECUÇÃO</div></div>
    case 'legal':
      return <div className={artClass}><div className="demo-art-legal-rule" /><DemoScene template={template} /><div className="demo-art-legal-caption"><span>RIGOR E ORIENTAÇÃO</span><b>Clareza em cada etapa.</b><small>Conteúdo jurídico demonstrativo</small></div></div>
    case 'logistics':
      return <div className={artClass}><div className="demo-art-logistics-top"><span>OPERAÇÃO EM MOVIMENTO</span><i>01 — 03</i></div><DemoScene template={template} /><div className="demo-art-logistics-route"><span>ORIGEM</span><i /><span>DESTINO</span></div></div>
    case 'tourism':
      return <div className={artClass}><div className="demo-art-tourism-sky" /><DemoScene template={template} /><div className="demo-art-tourism-card"><span>GUIA DE DESCOBERTA</span><b>Lugares, cultura<br />e novas histórias.</b><small>Destinos demonstrativos</small></div></div>
    case 'events':
      return <div className={artClass}><div className="demo-art-events-lights" /><DemoScene template={template} /><div className="demo-art-events-caption"><span>IDEIA · PRODUÇÃO · ENCONTRO</span><b>O próximo momento<br />começa aqui.</b></div></div>
    case 'ngo':
      return <div className={artClass}><div className="demo-art-ngo-statement">UMA MISSÃO<br />FEITA EM CONJUNTO.</div><DemoScene template={template} /><div className="demo-art-ngo-foot"><span>COMUNIDADE</span><i /><span>PARTICIPAÇÃO</span></div></div>
    case 'agriculture':
      return <div className={artClass}><div className="demo-art-agri-sun" /><DemoScene template={template} /><div className="demo-art-agri-label"><span>ORIGEM · PRODUÇÃO · VALOR</span><b>Valor que nasce<br />da terra.</b></div></div>
    case 'startup':
      return <div className={artClass}><div className="demo-art-startup-toolbar"><i /><i /><i /><span>PRODUTO / PAINEL</span></div><DemoScene template={template} /><div className="demo-art-startup-tag">PRODUTO<br /><b>EM EVOLUÇÃO</b></div></div>
    case 'resume':
      return <div className={artClass}><div className="demo-art-resume-heading"><span>PERFIL PROFISSIONAL</span><i>CV / 01</i></div><DemoScene template={template} /><div className="demo-art-resume-footer"><b>PERCURSO</b><span>EXPERIÊNCIA · FORMAÇÃO · COMPETÊNCIAS</span></div></div>
  }
}

function DemoAction({ action, template, variant = 'primary' }: { action: TemplateAction; template: WebsiteTemplate; variant?: 'primary' | 'secondary' }) {
  const className = `button ${variant === 'primary' ? 'button--primary' : 'button--outline'}`

  if (action.kind === 'anchor') {
    return <a className={className} href={`#${action.target ?? 'contacto'}`}>{action.label}<span aria-hidden="true">↗</span></a>
  }

  const message = action.message ?? templateQuoteMessage(template.name)
  return <a className={className} href={whatsappHref(message)} target="_blank" rel="noreferrer">{action.label}<span aria-hidden="true">↗</span></a>
}

function DemoSiteHeader({ template }: { template: WebsiteTemplate }) {
  return (
    <header className="demo-site-header">
      <a className="demo-site-brand" href="#demo-inicio" aria-label={`Início da demonstração ${template.name}`}>
        <span className="demo-site-brand-mark" aria-hidden="true">{template.wordmark.slice(0, 1)}</span>
        <span>{template.wordmark}<small>{template.category} · DEMONSTRAÇÃO</small></span>
      </a>
      <nav className="demo-site-nav" aria-label={`Navegação da demonstração ${template.name}`}>
        {template.navigation.map((item) => <a key={item.target} href={`#${item.target}`}>{item.label}</a>)}
      </nav>
      <a className="demo-site-contact" href="#contacto">Falar connosco <span aria-hidden="true">↗</span></a>
    </header>
  )
}

function DemoHero({ template }: { template: WebsiteTemplate }) {
  return (
    <section className={`demo-hero demo-hero--${template.layout}`} id="demo-inicio">
      <div className="demo-hero-copy">
        <span className="demo-hero-eyebrow"><i />{template.heroEyebrow}</span>
        <h1>{template.headline}</h1>
        <p>{template.lead}</p>
        <div className="demo-hero-actions">
          <DemoAction action={template.primaryAction} template={template} />
          <DemoAction action={template.secondaryAction} template={template} variant="secondary" />
        </div>
      </div>
      <DemoHeroArt template={template} />
    </section>
  )
}

function ContentCard({ item, index, template }: { item: TemplateContentItem; index: number; template: WebsiteTemplate }) {
  const message = item.actionMessage ?? templateQuoteMessage(template.name, item.title)

  return (
    <article className="demo-content-card">
      <div className="demo-content-card-top"><span>{item.kicker ?? `0${index + 1} / ${template.wordmark}`}</span><i aria-hidden="true">↗</i></div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      {item.actionLabel && <a className="demo-content-card-link" href={whatsappHref(message)} target="_blank" rel="noreferrer">{item.actionLabel}<span aria-hidden="true">↗</span></a>}
    </article>
  )
}

function DemoSections({ template }: { template: WebsiteTemplate }) {
  return (
    <div className={`demo-content demo-content--${template.layout}`}>
      {template.sections.map((section, sectionIndex) => (
        <section className="demo-content-section" id={section.id} key={section.id}>
          <div className="demo-content-heading">
            <div><span className="demo-content-eyebrow">{section.eyebrow}</span><h2>{section.title}</h2></div>
            <p>{section.intro}</p>
          </div>
          <div className={`demo-content-grid demo-content-grid--${template.layout}${sectionIndex % 2 === 1 ? ' demo-content-grid--alternate' : ''}`}>
            {section.items.map((item, index) => <ContentCard key={`${section.id}-${item.title}`} item={item} index={index} template={template} />)}
          </div>
        </section>
      ))}
    </div>
  )
}

function StandalonePreviewExplorer({ template }: { template: WebsiteTemplate }) {
  const currentIndex = templates.findIndex((item) => item.id === template.id)
  const previousTemplate = templates[(currentIndex + templates.length - 1) % templates.length]
  const nextTemplate = templates[(currentIndex + 1) % templates.length]

  return (
    <section className="standalone-preview-explorer" aria-labelledby="standalone-preview-title">
      <div className="standalone-preview-explorer__inner">
        <div className="standalone-preview-explorer__copy">
          <span>PRÉ-VISUALIZAÇÃO DE MODELO</span>
          <h2 id="standalone-preview-title">Continue a explorar ideias.</h2>
          <p>Esta demonstração é conceptual. A marca, os conteúdos, os contactos e as funcionalidades devem ser adaptados ao projecto real.</p>
        </div>
        <nav className="standalone-preview-explorer__nav" aria-label="Explorar outros modelos de website">
          <Link className="standalone-preview-explorer__step" to={`/preview/${previousTemplate.id}`}>
            <span aria-hidden="true">←</span><span><small>ANTERIOR</small><b>{previousTemplate.name}</b></span>
          </Link>
          <Link className="standalone-preview-explorer__all" to="/templates">Ver os 20 modelos</Link>
          <Link className="standalone-preview-explorer__step standalone-preview-explorer__step--next" to={`/preview/${nextTemplate.id}`}>
            <span><small>SEGUINTE</small><b>{nextTemplate.name}</b></span><span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </section>
  )
}

export default function TemplateDetailPage({ standalone = false }: { standalone?: boolean }) {
  const { slug } = useParams<{ slug: string }>()
  const template = templates.find((item) => item.id === slug)

  useEffect(() => {
    if (!template) return

    const previousTitle = document.title
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDescription = description?.content
    document.title = standalone ? `${template.wordmark} — ${template.category}` : `${template.name} | Modelos Angobot`
    if (description) {
      description.content = standalone
        ? `Pré-visualização conceptual do modelo de website ${template.name}, para ${template.category.toLowerCase()}.`
        : `Explore a demonstração conceptual do modelo ${template.name} da Angobot Digital AO.`
    }

    return () => {
      document.title = previousTitle
      if (description && previousDescription !== undefined) description.content = previousDescription
    }
  }, [standalone, template?.id])

  if (!template) return <Navigate to="/templates" replace />

  const requestHref = whatsappHref(templateQuoteMessage(template.name))
  const theme = { '--template-accent': template.accent, '--template-tint': template.tint } as CSSProperties

  return (
    <main className={`template-demo-page${standalone ? ' template-demo-page--standalone' : ''}`} style={theme}>
      {!standalone && (
        <div className="template-demo-toolbar">
          <Link className="template-demo-back" to="/templates"><span aria-hidden="true">←</span> Voltar à biblioteca</Link>
          <span className="template-demo-badge"><i /> Demonstração conceptual</span>
          <div className="template-demo-toolbar-actions">
            <a className="template-demo-open" href={`/preview/${template.id}`} target="_blank" rel="noreferrer">Abrir site completo <span aria-hidden="true">↗</span></a>
            <a className="template-demo-request" href={requestHref} target="_blank" rel="noreferrer">Solicitar website com este modelo <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      )}

      <div className={`template-demo-site demo-layout--${template.layout}`}>
        <DemoSiteHeader template={template} />
        <DemoHero template={template} />
        <div className={`demo-highlights demo-highlights--${template.layout}`} aria-label={`Destaques do modelo ${template.name}`}>
          {template.highlights.map((highlight, index) => <span key={highlight}><i>0{index + 1}</i>{highlight}</span>)}
        </div>
        <DemoSections template={template} />
        <section className="demo-site-cta" id="contacto">
          <div><span className="demo-content-eyebrow">O PRÓXIMO PASSO</span><h2>Vamos dar forma à sua ideia.</h2><p>Esta é uma demonstração. A Angobot pode personalizar o modelo para a identidade do seu negócio.</p></div>
          <a className="button button--primary" href={requestHref} target="_blank" rel="noreferrer">Solicitar website com este modelo <span aria-hidden="true">↗</span></a>
        </section>
        <footer className="demo-site-footer">
          <a className="demo-site-brand" href="#demo-inicio"><span className="demo-site-brand-mark" aria-hidden="true">{template.wordmark.slice(0, 1)}</span><span>{template.wordmark}<small>MODELO CONCEPTUAL</small></span></a>
          <p>{template.demoNote}</p>
          <a href="#demo-inicio" className="demo-site-top">Voltar ao topo ↑</a>
        </footer>
      </div>
      {standalone
        ? <StandalonePreviewExplorer template={template} />
        : <div className="template-demo-disclaimer"><span>CONTEÚDO DEMONSTRATIVO</span><span>Marca, textos e elementos visuais são conceptuais; não representam um negócio real.</span></div>}
    </main>
  )
}
