import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Database,
  Globe,
  MapPin,
  MessageCircle,
  MousePointerClick,
  Share2,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import TemplateCard from '../components/TemplateCard'
import TemplatePreview from '../components/TemplatePreview'
import { templates } from '../data/templates'
import { whatsappHref, WHATSAPP_DISPLAY } from '../lib/contact'
import { Link } from 'react-router-dom'

const services = [
  {
    number: '01',
    title: 'Websites e presença online',
    text: 'Criamos e renovamos a presença online da sua empresa, do primeiro website a projectos personalizados.',
    details: ['Websites institucionais, lojas online e landing pages', 'Sites para profissionais e projectos personalizados', 'Redesign, domínio e alojamento'],
    request: 'um website, loja online, landing page, redesign, domínio ou alojamento',
    icon: Globe,
  },
  {
    number: '02',
    title: 'Aplicações digitais',
    text: 'Desenvolvemos aplicações digitais para responder a necessidades específicas de empresas e profissionais.',
    details: ['Criação de aplicações digitais à medida', 'Funcionalidades pensadas para o seu negócio', 'Acompanhamento da definição à implementação'],
    request: 'uma aplicação digital à medida',
    icon: Code2,
  },
  {
    number: '03',
    title: 'Sistemas à medida',
    text: 'Criamos sistemas digitais personalizados, com funcionalidades definidas a partir dos processos do seu negócio.',
    details: ['Desenvolvimento de sistemas digitais personalizados', 'Funcionalidades alinhadas aos requisitos do projecto', 'Implementação ajustada à sua operação'],
    request: 'um sistema digital à medida',
    icon: Database,
  },
  {
    number: '04',
    title: 'Automação de processos',
    text: 'Automatizamos tarefas e fluxos de trabalho para simplificar operações e reduzir trabalho manual.',
    details: ['Análise de tarefas e processos repetitivos', 'Simplificação de fluxos de trabalho digitais', 'Soluções definidas após conhecer a sua operação'],
    request: 'automação dos processos do meu negócio',
    icon: Zap,
  },
  {
    number: '05',
    title: 'Automação de redes sociais',
    text: 'Automatizamos tarefas e rotinas nas redes sociais, com fluxos adaptados à actividade e aos objectivos da sua marca.',
    details: ['Automação de tarefas recorrentes nas redes sociais', 'Fluxos ajustados aos seus canais e objectivos', 'Configuração definida consigo'],
    request: 'automação das minhas redes sociais',
    icon: Share2,
  },
  {
    number: '06',
    title: 'Suporte de TI e segurança digital',
    text: 'Apoiamos a instalação, configuração e utilização segura das ferramentas digitais do seu negócio.',
    details: ['Suporte e diagnóstico técnico de TI', 'Instalação e configuração de software', 'Segurança digital e orientação preventiva'],
    request: 'suporte de TI, instalação de software ou segurança digital',
    icon: ShieldCheck,
  },
]

const processSteps = [
  { number: '01', title: 'Primeiro contacto', text: 'Falamos sobre o desafio, a actividade e os resultados que procura.' },
  { number: '02', title: 'Levantamento das necessidades', text: 'Percebemos os seus objectivos, processos, ferramentas e prioridades.' },
  { number: '03', title: 'Proposta e orçamento', text: 'Apresentamos a abordagem, o âmbito do trabalho e o orçamento.' },
  { number: '04', title: 'Implementação da solução', text: 'Desenvolvemos, configuramos ou automatizamos conforme o projecto acordado.' },
  { number: '05', title: 'Testes e validação', text: 'Revemos o trabalho consigo e confirmamos os pontos definidos.' },
  { number: '06', title: 'Entrega e orientação', text: 'Apresentamos a solução e orientamos a equipa para os próximos passos.' },
]

const projectCategories = [
  {
    number: '01',
    title: 'Website Essencial',
    text: 'Para apresentar o seu negócio e a sua actividade com uma presença profissional na internet.',
    request: 'Website Essencial',
  },
  {
    number: '02',
    title: 'Website Profissional',
    text: 'Para empresas, profissionais e empreendedores que precisam de comunicar a sua oferta online.',
    request: 'Website Profissional',
  },
  {
    number: '03',
    title: 'Website Personalizado',
    text: 'Para projectos com identidade visual, estrutura e funcionalidades desenvolvidas à medida.',
    request: 'Website Personalizado',
  },
]

const advantages = [
  {
    number: '01',
    title: 'Pensado para o seu negócio',
    text: 'Começamos por compreender os seus objectivos, o seu público e o contexto da sua operação.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Design com intenção',
    text: 'Cada ecrã tem um propósito: tornar a experiência clara e a sua marca memorável.',
    icon: MousePointerClick,
  },
  {
    number: '03',
    title: 'Tecnologia preparada para crescer',
    text: 'Construímos bases sólidas e flexíveis, adequadas às próximas etapas do seu projecto.',
    icon: Code2,
  },
  {
    number: '04',
    title: 'Parceria próxima',
    text: 'Comunicação directa, decisões partilhadas e acompanhamento ao longo do processo.',
    icon: ShieldCheck,
  },
]

const templateById = (id: string) => templates.find((template) => template.id === id) ?? templates[0]

const conceptProjects = [
  {
    template: templateById('restaurante'),
    sector: 'Restauração & hospitalidade',
    title: 'Uma mesa para a marca',
    copy: 'Conceito de experiência digital para um restaurante contemporâneo.',
    deliverable: 'Experiência de marca · Web',
  },
  {
    template: templateById('imobiliaria'),
    sector: 'Arquitectura & imobiliário',
    title: 'Espaço com identidade',
    copy: 'Estudo visual para apresentar projectos, espaços e novas possibilidades.',
    deliverable: 'Direcção visual · Website',
  },
  {
    template: templates[18],
    sector: 'Tecnologia & SaaS',
    title: 'Ideias em movimento',
    copy: 'Uma página de produto digital com foco em clareza e descoberta.',
    deliverable: 'Produto digital · UI/UX',
  },
]

function HeroRobot() {
  return (
    <div className="hero-visual hero-visual--robot">
      <img
        className="hero-visual__image"
        src="/images/brand/clean-tech-robot.webp"
        alt="Robot ANGOBOT branco e azul num cenário tecnológico claro."
        width={1400}
        height={1400}
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero-robot-badge">
        <span className="hero-robot-badge__icon"><Sparkles size={16} aria-hidden="true" /></span>
        <span><b>Ideias em movimento</b><small>Do conceito à solução digital</small></span>
      </div>
      <div className="hero-robot-caption"><span>TECNOLOGIA COM PROPÓSITO</span><i /> FEITO EM ANGOLA</div>
    </div>
  )
}

export default function HomePage() {
  const featuredTemplates = [templateById('empresa'), templateById('hotel'), templateById('escola')]

  return (
    <>
      <main>
        <section className="hero-section" id="inicio">
          <div className="hero-section__backdrop" />
          <div className="container hero-section__inner">
            <div className="hero-copy">
              <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />AGÊNCIA ANGOLANA <i /> CUÍTO · BIÉ</p>
              <h1>Tecnologia para <span>o seu negócio avançar.</span></h1>
              <p className="hero-copy__lead">Criamos websites, aplicações e sistemas; automatizamos processos e tarefas nas redes sociais; e prestamos suporte de TI.</p>
              <div className="hero-copy__actions">
                <a className="button button--primary" href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre os vossos serviços digitais para o meu negócio.')}
                  target="_blank" rel="noreferrer">
                  Falar sobre um projecto <ArrowUpRight size={17} />
                </a>
                <a className="button button--ghost" href="#servicos">Conhecer serviços <ArrowRight size={16} /></a>
              </div>
              <div className="hero-note">
                <span className="hero-note__icon"><Zap size={15} /></span>
                <span>Websites, aplicações, sistemas e automação digital.<br /><b>Tecnologia ao serviço do seu negócio.</b></span>
              </div>
            </div>
            <HeroRobot />
          </div>
          <a className="hero-scroll" href="#sobre"><span className="hero-scroll__line" />Desça para descobrir</a>
          <div className="hero-index"><span>01</span><i /> 04</div>
        </section>

        <div className="capability-strip" aria-label="Áreas de actuação">
          <div className="container capability-strip__inner">
            <span>WEBSITES</span>
            <i />
            <span>APLICAÇÕES E SISTEMAS</span>
            <i />
            <span>AUTOMAÇÃO DE PROCESSOS</span>
            <i />
            <span>AUTOMAÇÃO DE REDES SOCIAIS</span>
            <i />
            <span>SUPORTE DE TI</span>
            <i />
            <span>SEGURANÇA DIGITAL</span>
          </div>
        </div>

        <section className="section about-section" id="sobre">
          <div className="container about-grid">
            <div className="about-copy">
              <SectionHeading
                eyebrow="QUEM SOMOS"
                title={<>O seu negócio merece<br /><span className="text-accent">um futuro sem limites.</span></>}
              />
              <p className="about-copy__lead">A ANGOBOT DIGITAL AO é uma empresa angolana de tecnologia. Criamos websites, aplicações e sistemas; automatizamos processos e tarefas nas redes sociais; e prestamos suporte de TI.</p>
              <p className="about-copy__text">Também ajudamos com instalação de software e segurança digital. Começamos por compreender o desafio e os objectivos do seu negócio para definir consigo a solução mais adequada.</p>
              <a className="text-link" href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Quero conhecer melhor a vossa abordagem.')}
                target="_blank" rel="noreferrer">Conheça a nossa abordagem <ArrowUpRight size={16} /></a>
            </div>
            <div className="about-visual about-visual--brand">
              <img
                className="about-visual__image"
                src="/images/brand/robot-flyer.webp"
                alt=""
                width={1400}
                height={1400}
                loading="lazy"
                decoding="async"
              />
              <div className="about-visual__topline"><span>UMA IDEIA, NOVAS POSSIBILIDADES</span><span>AO · 01</span></div>
              <div className="about-visual__logo-card">
                <img
                  src="/images/brand/angobot-logo.webp"
                  alt="Logótipo ANGOBOT DIGITAL AO"
                  width={900}
                  height={900}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="about-visual__foot"><span>ESTRATÉGIA <i /> EXECUÇÃO <i /> EVOLUÇÃO</span><ArrowUpRight size={17} /></div>
            </div>
          </div>
          <div className="container about-values">
            <div><span>01</span><b>Escutamos antes de criar</b></div>
            <div><span>02</span><b>Desenhamos para pessoas</b></div>
            <div><span>03</span><b>Construímos para durar</b></div>
          </div>
        </section>

        <section className="section services-section" id="servicos">
          <div className="container">
            <div className="services-heading-row">
              <SectionHeading
                eyebrow="SOLUÇÕES DIGITAIS"
                title={<>Tecnologia para cada<br /><span className="text-accent">etapa do seu negócio.</span></>}
                description="Websites, aplicações e sistemas; automação de processos e tarefas nas redes sociais; suporte de TI — soluções definidas a partir das necessidades da sua empresa."
              />
              <div className="services-heading-aside"><span className="services-heading-aside__number">06</span><span>áreas de<br />actuação</span><ArrowUpRight size={17} /></div>
            </div>
            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <article className="service-card" key={service.number}>
                    <div className="service-card__top"><span>{service.number}</span><span className="service-card__icon"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></span></div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <ul className="service-card__details">
                      {service.details.map((detail) => <li key={detail}><Check size={13} aria-hidden="true" /><span>{detail}</span></li>)}
                    </ul>
                    <a href={whatsappHref(`Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para ${service.request}.`)} target="_blank" rel="noreferrer" aria-label={`Solicitar orçamento para ${service.title}`}>
                      <span>Solicitar orçamento</span><ArrowUpRight size={15} />
                    </a>
                  </article>
                )
              })}
            </div>
            <div className="services-footer-note"><span className="services-footer-note__line" /><span>Não sabe qual solução se enquadra? Conte-nos o desafio.</span><a href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre os serviços digitais mais adequados ao meu negócio.')}
              target="_blank" rel="noreferrer">Falar connosco <ArrowUpRight size={15} /></a></div>
          </div>
        </section>

        <section className="section projects-section" id="projectos">
          <div className="container">
            <div className="projects-heading-row">
              <SectionHeading
                eyebrow="PORTFÓLIO · ESTUDOS DE CONCEITO"
                title={<>Ideias com espaço<br />para <span className="text-accent">crescer.</span></>}
                description="Estudos de conceito para diferentes sectores. Uma amostra da atenção ao detalhe que levamos a cada projecto."
                light
              />
              <div className="projects-heading-index"><span>01—03</span><i /> CONCEITOS</div>
            </div>
            <div className="projects-grid">
              {conceptProjects.map((project, index) => (
                <article className="project-card" key={project.template.id}>
                  <div className="project-card__artwork">
                    <TemplatePreview template={project.template} />
                    <span className="project-card__concept">ESTUDO DE CONCEITO</span>
                    <span className="project-card__number">0{index + 1}</span>
                  </div>
                  <div className="project-card__body">
                    <div className="project-card__meta"><span>{project.sector}</span><span>{project.deliverable}</span></div>
                    <h3>{project.title}</h3>
                    <p>{project.copy}</p>
                    <Link to="/templates" className="project-card__link">Explorar modelos <ArrowUpRight size={15} /></Link>
                  </div>
                </article>
              ))}
            </div>
            <p className="projects-footnote"><span /> Estes exemplos são estudos visuais demonstrativos, não projectos apresentados como trabalhos de clientes.</p>
          </div>
        </section>

        <section className="section templates-feature-section" id="templates">
          <div className="container">
            <div className="templates-feature-heading">
              <SectionHeading
                eyebrow="DEMONSTRAÇÕES ANGOBOT"
                title={<>Encontre um modelo<br /><span className="text-accent">para personalizar.</span></>}
                description="Explore demonstrações de websites por sector. A Angobot pode personalizar o modelo escolhido para a identidade e os objectivos do seu negócio."
              />
              <Link className="button button--dark-outline" to="/templates">Ver as 20 demonstrações <ArrowUpRight size={16} /></Link>
            </div>
            <div className="template-card-grid template-card-grid--featured">
              {featuredTemplates.map((template) => <TemplateCard key={template.id} template={template} />)}
            </div>
            <div className="templates-feature-footer"><span>01—20 <i /> DEMONSTRAÇÕES</span><span>Pontos de partida que a Angobot pode personalizar para o seu negócio.</span></div>
          </div>
        </section>

        <section className="section custom-development-section" id="desenvolvimento-personalizado">
          <div className="container custom-development-grid">
            <div className="custom-development-copy">
              <p className="eyebrow"><span className="eyebrow__line" />SOLUÇÕES DIGITAIS À MEDIDA</p>
              <h2>Tem um desafio diferente?<br /><span>Criamos uma solução consigo.</span></h2>
              <p>Se precisa de um website, aplicação, sistema ou automação, analisamos o contexto e definimos consigo a abordagem para o projecto.</p>
              <ul className="custom-development-points">
                <li><Check size={16} /> Objectivos e âmbito definidos consigo</li>
                <li><Check size={16} /> Tecnologia ajustada à necessidade</li>
                <li><Check size={16} /> Implementação e orientação técnica</li>
              </ul>
              <div className="custom-development-actions">
                <a className="button button--primary" href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre uma solução digital à medida para o meu negócio.')}
                  target="_blank" rel="noreferrer">Falar sobre o projecto <ArrowUpRight size={16} /></a>
                <Link className="text-link" to="/templates">Ver os modelos de website <ArrowRight size={15} /></Link>
              </div>
            </div>
            <div className="custom-development-visual" role="img" aria-label="Etapas de uma solução digital personalizada: objectivos, solução e implementação">
              <div className="custom-development-visual__top"><span>SOLUÇÃO PERSONALIZADA</span><span>ANGOBOT · AO</span></div>
              <div className="custom-development-visual__content">
                <span className="custom-development-visual__mark">A<span>·</span></span>
                <p>UM DESAFIO.<br /><b>A SOLUÇÃO DIGITAL CERTA.</b></p>
              </div>
              <div className="custom-development-visual__steps">
                <span><i>01</i> OBJECTIVOS</span>
                <span><i>02</i> SOLUÇÃO</span>
                <span><i>03</i> IMPLEMENTAÇÃO</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section process-section" id="processo">
          <div className="container">
            <div className="process-heading-row">
              <SectionHeading
                eyebrow="PROCESSO DE TRABALHO"
                title={<>Da primeira conversa<br /><span className="text-accent">à solução implementada.</span></>}
                description="Avaliamos a necessidade, alinhamos o âmbito e acompanhamos a implementação da solução acordada."
              />
              <span className="process-heading-count">06 <small>ETAPAS</small></span>
            </div>
            <ol className="process-grid">
              {processSteps.map((step) => (
                <li className="process-step" key={step.number}>
                  <span className="process-step__number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section plans-section" id="planos">
          <div className="container">
            <div className="plans-heading-row">
              <SectionHeading
                eyebrow="WEBSITES · CATEGORIAS DE PROJECTO"
                title={<>Um website adequado<br /><span className="text-accent">à sua necessidade.</span></>}
                description="Estas categorias ajudam a enquadrar o projecto. O âmbito e o orçamento são definidos depois de conhecermos as suas necessidades."
              />
              <span className="plans-heading-note">ORÇAMENTO<br />SOB CONSULTA</span>
            </div>
            <div className="plans-grid">
              {projectCategories.map((category) => (
                <article className={`plan-card${category.number === '03' ? ' plan-card--custom' : ''}`} key={category.number}>
                  <div className="plan-card__top"><span>{category.number}</span><span>CATEGORIA</span></div>
                  <h3>{category.title}</h3>
                  <p>{category.text}</p>
                  <a className="button button--outline" href={whatsappHref(`Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para ${category.request}.`)}
                    target="_blank" rel="noreferrer">Solicitar orçamento <ArrowUpRight size={15} /></a>
                </article>
              ))}
            </div>
            <p className="plans-disclaimer">Sem preços pré-definidos ou pacotes fechados. A proposta é preparada após o levantamento das necessidades do projecto.</p>
          </div>
        </section>

        <section className="section advantages-section" id="vantagens">
          <div className="container">
            <div className="advantages-heading-row">
              <SectionHeading
                eyebrow="PORQUÊ ANGOBOT"
                title={<>Mais do que entregar<br /><span className="text-accent">um produto digital.</span></>}
                description="Uma equipa que pensa no contexto completo: as pessoas, os processos e a próxima oportunidade."
                light
              />
              <div className="advantages-emblem"><span>AO</span><i /><span>DIGITAL<br />BY DESIGN</span></div>
            </div>
            <div className="advantages-grid">
              {advantages.map((advantage) => {
                const Icon = advantage.icon
                return (
                  <article className="advantage-card" key={advantage.number}>
                    <div className="advantage-card__header"><span>{advantage.number}</span><Icon size={21} strokeWidth={1.6} /></div>
                    <h3>{advantage.title}</h3>
                    <p>{advantage.text}</p>
                    <span className="advantage-card__line" />
                  </article>
                )
              })}
            </div>
            <div className="advantages-endline"><span>CLAREZA</span><i /><span>COLABORAÇÃO</span><i /><span>IMPACTO</span></div>
          </div>
        </section>

        <section className="contact-section" id="contactos">
          <div className="contact-section__glow" />
          <div className="container contact-section__inner">
            <div className="contact-section__copy">
              <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />WHATSAPP COMERCIAL · ANGOLA</p>
              <h2>Vamos encontrar<br /><span>a solução certa?</span></h2>
              <p>Fale connosco pelo WhatsApp sobre websites, aplicações, sistemas, automação ou suporte de TI.</p>
              <a className="button button--primary button--contact" href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre os vossos serviços para o meu negócio.')}
                target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> Falar connosco pelo WhatsApp <ArrowUpRight size={17} />
              </a>
              <div className="contact-socials" aria-label="Redes sociais da ANGOBOT DIGITAL AO">
                <span className="contact-socials__label">ACOMPANHE A ANGOBOT</span>
                <a className="contact-socials__link" href="https://ao.linkedin.com/in/angobot-digital-a519a03ab" target="_blank" rel="noreferrer">
                  <span className="contact-socials__mark" aria-hidden="true">in</span> LinkedIn <ArrowUpRight size={13} />
                </a>
                <a className="contact-socials__link" href="https://www.facebook.com/angobotdigital/" target="_blank" rel="noreferrer">
                  <span className="contact-socials__mark" aria-hidden="true">f</span> Facebook <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
            <div className="contact-card">
              <div className="contact-card__top"><span>SEDE · CUÍTO, BIÉ, ANGOLA</span><span className="contact-card__pulse" /></div>
              <div className="contact-card__welcome">
                <div className="contact-card__welcome-copy">
                  <span>ANGOBOT DIGITAL AO</span>
                  <strong>Olá! Vamos conversar sobre a sua ideia?</strong>
                </div>
                <div className="contact-card__mascot-wrap" aria-hidden="true">
                  <img
                    className="contact-card__mascot"
                    src="/images/brand/robot-mascot.webp"
                    alt=""
                    width={497}
                    height={777}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <p>WhatsApp comercial</p>
              <a href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre os vossos serviços digitais.')}
                target="_blank" rel="noreferrer" aria-label={`Contactar a ANGOBOT DIGITAL AO pelo WhatsApp comercial ${WHATSAPP_DISPLAY}`}>{WHATSAPP_DISPLAY}<ArrowUpRight size={18} /></a>
              <div className="contact-card__location"><MapPin size={14} strokeWidth={1.8} /><span>Agência angolana sediada no Cuíto, província do Bié.</span></div>
              <div className="contact-card__divider" />
              <div className="contact-card__availability"><i /> Pedidos de informação e orçamento pelo WhatsApp</div>
              <div className="contact-card__signature">ANGOBOT <span>DIGITAL AO</span></div>
            </div>
          </div>
          <div className="contact-section__footer"><div className="container"><span>ANGOLA <i /> ABERTO AO MUNDO</span><span>O FUTURO DIGITAL COMEÇA AQUI.</span></div></div>
        </section>
      </main>
    </>
  )
}
