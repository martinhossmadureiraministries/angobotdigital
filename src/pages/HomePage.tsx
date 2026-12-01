import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Globe,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  MousePointerClick,
  PenTool,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Workflow,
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
    title: 'Desenvolvimento de websites',
    text: 'Websites, portais e aplicações web rápidos, responsivos e pensados para transformar visitas em oportunidades.',
    icon: Globe,
  },
  {
    number: '02',
    title: 'Lojas virtuais',
    text: 'Uma montra digital clara, com uma experiência de compra simples em qualquer ecrã.',
    icon: ShoppingBag,
  },
  {
    number: '03',
    title: 'Aplicações móveis',
    text: 'Aplicações iOS e Android desenhadas à medida das pessoas que as vão usar.',
    icon: Smartphone,
  },
  {
    number: '04',
    title: 'Sistemas de gestão',
    text: 'Ferramentas web para organizar operações, informação e decisões num só lugar.',
    icon: LayoutDashboard,
  },
  {
    number: '05',
    title: 'UI/UX Design',
    text: 'Interfaces intuitivas, acessíveis e visualmente consistentes com a sua marca.',
    icon: PenTool,
  },
  {
    number: '06',
    title: 'Automação de atendimento e processos',
    text: 'Bots e fluxos inteligentes para responder aos clientes 24/7 e reduzir tarefas repetitivas.',
    icon: Workflow,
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

function HeroDashboard() {
  return (
    <div className="hero-visual" aria-label="Ilustração de uma interface digital ANGOBOT">
      <div className="hero-visual__halo hero-visual__halo--one" />
      <div className="hero-visual__halo hero-visual__halo--two" />
      <div className="hero-visual__grid" />
      <div className="floating-chip floating-chip--top">
        <span className="floating-chip__icon"><Sparkles size={15} /></span>
        <span><b>Ideias em movimento</b><small>do conceito ao lançamento</small></span>
      </div>
      <div className="dashboard-mockup">
        <div className="dashboard-mockup__topbar">
          <span className="dashboard-mockup__brandmark">A<span>·</span></span>
          <span className="dashboard-mockup__crumb">ESPAÇO DE TRABALHO <b>/</b> VISÃO GERAL</span>
          <span className="dashboard-mockup__avatar">A</span>
        </div>
        <div className="dashboard-mockup__body">
          <div className="dashboard-mockup__rail">
            <span className="rail-dot rail-dot--active"><LayoutDashboard size={14} /></span>
            <span className="rail-dot"><Globe size={14} /></span>
            <span className="rail-dot"><Zap size={14} /></span>
            <span className="rail-divider" />
            <span className="rail-dot"><Workflow size={14} /></span>
          </div>
          <div className="dashboard-mockup__content">
            <div className="dashboard-mockup__heading">
              <div><span>O PRÓXIMO PASSO</span><h3>Começa com uma boa ideia.</h3></div>
              <span className="dashboard-mockup__date">PROJECTO 01 <ArrowUpRight size={13} /></span>
            </div>
            <div className="dashboard-mockup__cards">
              <div className="dash-tile dash-tile--blue">
                <span className="dash-tile__top"><span>01 / ESTRATÉGIA</span><Compass size={15} /></span>
                <b>Visão clara.<br />Direcção certa.</b>
                <span className="dash-tile__bar"><i /></span>
              </div>
              <div className="dash-tile dash-tile--light">
                <span className="dash-tile__top"><span>02 / DESIGN</span><PenTool size={15} /></span>
                <div className="dash-design-art"><i /><i /><i /><b /></div>
                <span className="dash-tile__caption">A experiência ganha forma</span>
              </div>
              <div className="dash-tile dash-tile--dark">
                <span className="dash-tile__top"><span>03 / TECNOLOGIA</span><Code2 size={15} /></span>
                <div className="dash-code"><span>&lt;idea</span> <b>becomes</b><br /><span>&nbsp; digital /&gt;</span></div>
                <span className="dash-tile__caption">Pronto para o que vem a seguir</span>
              </div>
            </div>
            <div className="dashboard-mockup__footer">
              <span><i className="status-dot" /> A ideia está a ganhar forma.</span>
              <span>ANGOBOT DIGITAL AO <b>·</b> 2026</span>
            </div>
          </div>
        </div>
      </div>
      <div className="floating-chip floating-chip--bottom">
        <span className="floating-chip__check"><Check size={15} /></span>
        <span><b>Experiências digitais</b><small>feitas à medida</small></span>
      </div>
      <div className="hero-visual__orbit hero-visual__orbit--one" />
      <div className="hero-visual__orbit hero-visual__orbit--two" />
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
              <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />EMPRESA ANGOLANA <i /> CUÍTO · BIÉ</p>
              <h1>O futuro digital<br /><span>começa aqui.</span></h1>
              <p className="hero-copy__lead">Ajudamos PMEs e empreendedores locais a automatizar o atendimento e a transformar ideias em websites, aplicações e sistemas digitais.</p>
              <div className="hero-copy__actions">
                <a className="button button--primary" href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre um projecto digital.')}
                  target="_blank" rel="noreferrer">
                  Vamos conversar <ArrowUpRight size={17} />
                </a>
                <a className="button button--ghost" href="#servicos">Explorar serviços <ArrowRight size={16} /></a>
              </div>
              <div className="hero-note">
                <span className="hero-note__icon"><Zap size={15} /></span>
                <span>Estratégia, design e tecnologia.<br /><b>Um parceiro para o seu próximo passo.</b></span>
              </div>
            </div>
            <HeroDashboard />
          </div>
          <a className="hero-scroll" href="#sobre"><span className="hero-scroll__line" />Desça para descobrir</a>
          <div className="hero-index"><span>01</span><i /> 04</div>
        </section>

        <div className="capability-strip" aria-label="Áreas de actuação">
          <div className="container capability-strip__inner">
            <span>TECNOLOGIA COM PROPÓSITO</span>
            <i />
            <span>DESIGN QUE LIGA</span>
            <i />
            <span>SOLUÇÕES PARA CRESCER</span>
            <i />
            <span>FEITO EM ANGOLA</span>
          </div>
        </div>

        <section className="section about-section" id="sobre">
          <div className="container about-grid">
            <div className="about-copy">
              <SectionHeading
                eyebrow="QUEM SOMOS"
                title={<>O seu negócio merece<br /><span className="text-accent">um futuro sem limites.</span></>}
              />
              <p className="about-copy__lead">Sediada no Cuíto, província do Bié, a ANGOBOT DIGITAL AO é uma empresa angolana focada em automação, transformação digital e desenvolvimento de aplicações e sites.</p>
              <p className="about-copy__text">Apoiamos pequenas e médias empresas e empreendedores locais a modernizar processos, melhorar o atendimento ao cliente e fortalecer a presença online — sem complexidade técnica.</p>
              <a className="text-link" href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Quero conhecer melhor a vossa abordagem.')}
                target="_blank" rel="noreferrer">Conheça a nossa abordagem <ArrowUpRight size={16} /></a>
            </div>
            <div className="about-visual">
              <div className="about-visual__topline"><span>UMA IDEIA, NOVAS POSSIBILIDADES</span><span>AO · 01</span></div>
              <div className="about-orbit about-orbit--outer" />
              <div className="about-orbit about-orbit--inner" />
              <div className="about-visual__core">
                <span className="about-visual__symbol">A<span>·</span></span>
                <span>ANGOBOT<br />DIGITAL AO</span>
              </div>
              <div className="about-visual__node about-visual__node--one"><Sparkles size={17} /><span>Ideia</span></div>
              <div className="about-visual__node about-visual__node--two"><PenTool size={17} /><span>Design</span></div>
              <div className="about-visual__node about-visual__node--three"><Code2 size={17} /><span>Tecnologia</span></div>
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
                eyebrow="O QUE FAZEMOS"
                title={<>Soluções digitais.<br /><span className="text-accent">Pensadas para si.</span></>}
                description="Da primeira conversa ao produto final, reunimos as competências necessárias para levar a sua ideia mais longe."
              />
              <div className="services-heading-aside"><span className="services-heading-aside__number">06</span><span>especialidades<br />para avançar</span><ArrowUpRight size={17} /></div>
            </div>
            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <article className="service-card" key={service.number}>
                    <div className="service-card__top"><span>{service.number}</span><span className="service-card__icon"><Icon size={20} strokeWidth={1.7} /></span></div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <a href={whatsappHref(`Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre ${service.title.toLowerCase()}.`)} target="_blank" rel="noreferrer" aria-label={`Falar sobre ${service.title}`}>
                      <span>Vamos falar sobre isto</span><ArrowUpRight size={15} />
                    </a>
                  </article>
                )
              })}
            </div>
            <div className="services-footer-note"><span className="services-footer-note__line" /><span>Um projecto começa com uma conversa.</span><a href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de falar sobre uma solução digital à medida.')}
              target="_blank" rel="noreferrer">Fale-nos da sua ideia <ArrowUpRight size={15} /></a></div>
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
                eyebrow="BIBLIOTECA ANGOBOT"
                title={<>Uma boa base para<br /><span className="text-accent">a sua próxima ideia.</span></>}
                description="Explore conceitos de website por sector. Escolha um ponto de partida e personalize-o com a identidade do seu negócio."
              />
              <Link className="button button--dark-outline" to="/templates">Explorar os 20 templates <ArrowUpRight size={16} /></Link>
            </div>
            <div className="template-card-grid template-card-grid--featured">
              {featuredTemplates.map((template) => <TemplateCard key={template.id} template={template} />)}
            </div>
            <div className="templates-feature-footer"><span>01—20 <i /> MODELOS CONCEPTUAIS</span><span>Pré-visualizações originais, criadas para esta biblioteca.</span></div>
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
              <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />O PRÓXIMO PASSO É SEU</p>
              <h2>Tem uma ideia?<br /><span>Vamos dar-lhe forma.</span></h2>
              <p>Conte-nos o que está a construir. A primeira conversa é o começo de algo bem pensado.</p>
              <a className="button button--primary button--contact" href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Tenho uma ideia e gostaria de conversar sobre como a podemos desenvolver.')}
                target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> Iniciar conversa no WhatsApp <ArrowUpRight size={17} />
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
              <p>WhatsApp comercial</p>
              <a href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre os vossos serviços.')}
                target="_blank" rel="noreferrer">{WHATSAPP_DISPLAY}<ArrowUpRight size={18} /></a>
              <div className="contact-card__location"><MapPin size={14} strokeWidth={1.8} /><span>Empresa angolana sediada no Cuíto, província do Bié.</span></div>
              <div className="contact-card__divider" />
              <div className="contact-card__availability"><i /> Fale com a equipa pelo WhatsApp</div>
              <div className="contact-card__signature">ANGOBOT <span>DIGITAL AO</span></div>
            </div>
          </div>
          <div className="contact-section__footer"><div className="container"><span>ANGOLA <i /> ABERTO AO MUNDO</span><span>O FUTURO DIGITAL COMEÇA AQUI.</span></div></div>
        </section>
      </main>
    </>
  )
}
