import { useMemo, useState } from 'react'
import { ArrowRight, Search, Sparkles, X } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import TemplateCard from '../components/TemplateCard'
import { templates, templateCategories } from '../data/templates'
import { whatsappHref } from '../lib/contact'

function normalizeSearch(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export default function TemplatesPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [query, setQuery] = useState('')

  const filteredTemplates = useMemo(() => {
    const normalizedQuery = normalizeSearch(query)
    return templates.filter((template) => {
      const matchesCategory = selectedCategory === 'Todos' || template.category === selectedCategory
      const searchableText = normalizeSearch(`${template.name} ${template.category} ${template.description}`)
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery))
    })
  }, [query, selectedCategory])

  return (
    <main className="templates-page">
      <section className="templates-page-hero">
        <div className="templates-page-hero__glow" />
        <div className="container templates-page-hero__inner">
          <div className="templates-page-hero__copy">
            <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />BIBLIOTECA ANGOBOT</p>
            <h1>20 modelos<br /><span>de websites.</span></h1>
            <p>Explore 20 modelos demonstrativos por sector. Escolha um ponto de partida para a Angobot personalizar, ou solicite um website totalmente desenvolvido à sua medida.</p>
            <a className="button button--primary" href="#biblioteca">Ver as demonstrações <ArrowRight size={16} /></a>
          </div>
          <div className="templates-page-hero__art">
            <div className="template-orbit template-orbit--outer" />
            <div className="template-orbit template-orbit--inner" />
            <div className="template-hero-card template-hero-card--back"><span>DESIGN</span><i /></div>
            <div className="template-hero-card template-hero-card--middle"><span>DESENVOLVIMENTO</span><i /></div>
            <div className="template-hero-card template-hero-card--front">
              <span className="template-hero-card__index">01 — 20</span>
              <b>Um conceito.<br />Possibilidades<br /><em>sem limites.</em></b>
              <span className="template-hero-card__mark"><Sparkles size={18} /></span>
              <span className="template-hero-card__foot">FEITO PARA A SUA PRÓXIMA IDEIA</span>
            </div>
            <span className="templates-page-hero__caption">20 DEMONSTRAÇÕES <i /> PERSONALIZAÇÃO <i /> PROJECTOS À MEDIDA</span>
          </div>
        </div>
        <div className="templates-page-hero__bottom"><div className="container"><span>DEMONSTRAÇÕES DE WEBSITES</span><span>ANGOBOT DIGITAL AO <i /> 20 MODELOS</span></div></div>
      </section>

      <section className="section template-library" id="biblioteca">
        <div className="container">
          <div className="template-library__heading">
            <SectionHeading
              eyebrow="ESCOLHA UM PONTO DE PARTIDA"
              title={<>Encontre o modelo<br /><span className="text-accent">certo para o seu negócio.</span></>}
              description="Cada demonstração tem identidade visual, conteúdo e navegação próprios. A Angobot pode personalizar o website para a sua marca ou desenvolver outro projecto de raiz."
            />
            <div className="template-library__count"><span>{String(filteredTemplates.length).padStart(2, '0')}</span><small>demonstrações<br />disponíveis</small></div>
          </div>

          <div className="template-toolbar">
            <div className="template-filters" role="group" aria-label="Filtrar demonstrações por categoria">
              {templateCategories.map((category) => (
                <button
                  key={category}
                  className={`filter-chip${selectedCategory === category ? ' filter-chip--active' : ''}`}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="template-search">
              <label htmlFor="template-search-input" className="sr-only">Pesquisar modelos de website</label>
              <Search size={17} aria-hidden="true" />
              <input
                id="template-search-input"
                type="search"
                enterKeyHint="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Pesquisar modelos"
              />
              {query && <button type="button" onClick={() => setQuery('')} aria-label="Limpar pesquisa"><X size={15} /></button>}
            </div>
          </div>

          <p className="template-results" aria-live="polite">
            {filteredTemplates.length === templates.length ? 'A mostrar as 20 demonstrações' : `A mostrar ${filteredTemplates.length} ${filteredTemplates.length === 1 ? 'demonstração' : 'demonstrações'}`}
            <span>Pré-visualizações conceptuais, não websites publicados.</span>
          </p>

          {filteredTemplates.length > 0 ? (
            <div className="template-card-grid">
              {filteredTemplates.map((template) => <TemplateCard key={template.id} template={template} />)}
            </div>
          ) : (
            <div className="template-empty-state">
              <span className="template-empty-state__icon"><Search size={22} /></span>
              <h3>Não encontrámos esse modelo.</h3>
              <p>Experimente outra pesquisa ou veja todos os conceitos disponíveis.</p>
              <button className="button button--dark-outline" type="button" onClick={() => { setQuery(''); setSelectedCategory('Todos') }}>
                Limpar filtros <ArrowRight size={15} />
              </button>
            </div>
          )}

          <div className="template-library__bottom-note">
            <div><span className="template-library__spark"><Sparkles size={17} /></span><span><b>Encontrou um modelo para começar?</b><small>A Angobot pode personalizá-lo para a identidade e os objectivos do seu negócio.</small></span></div>
            <a className="text-link" href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para personalizar um dos modelos de website.')}
              target="_blank" rel="noreferrer">
              Solicitar orçamento <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <section className="template-end-cta">
        <div className="container template-end-cta__inner">
          <div><span className="eyebrow"><span className="eyebrow__line" />DESENVOLVIMENTO PERSONALIZADO</span><h2>Tem uma ideia diferente? <span>Criamos à sua medida.</span></h2></div>
          <a className="button button--primary" href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para um website totalmente desenvolvido à minha medida.')}
            target="_blank" rel="noreferrer">
            Solicitar orçamento <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </main>
  )
}
