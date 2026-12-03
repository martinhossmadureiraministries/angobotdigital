import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, bindTabs, bindDemoForm } = runtime

const renderStartup = (site) => {
    const tabs = site.productDemoAreas.map((area, index) => `<button type="button" class="startup-tab${index === 0 ? ' is-active' : ''}" id="startup-tab-${escapeHtml(area.id)}" role="tab" aria-selected="${index === 0}" aria-controls="startup-panel-${escapeHtml(area.id)}" tabindex="${index === 0 ? '0' : '-1'}" data-startup-tab="${escapeHtml(area.id)}"><span>0${index + 1}</span>${escapeHtml(area.label)}</button>`).join('')
    const panels = site.productDemoAreas.map((area, index) => `
      <article class="startup-panel" id="startup-panel-${escapeHtml(area.id)}" role="tabpanel" tabindex="0" aria-labelledby="startup-tab-${escapeHtml(area.id)}" data-startup-panel="${escapeHtml(area.id)}"${index ? ' hidden' : ''}><div class="startup-panel__head"><div><span>ESPAÇO DEMONSTRATIVO</span><h3>${escapeHtml(area.title)}</h3></div><i aria-hidden="true">•••</i></div><p>${escapeHtml(area.summary)}</p><div class="startup-metric-grid">${area.cards.map((card) => `<article><span>${escapeHtml(card.label)}</span><b>${escapeHtml(card.value)}</b><small>${escapeHtml(card.note)}</small></article>`).join('')}</div><div class="startup-task-list"><div><span>PRÓXIMOS PASSOS</span><small>Estado apenas nesta página</small></div>${area.tasks.map((task, taskIndex) => `<button type="button" class="startup-task" data-startup-task aria-pressed="false"><i aria-hidden="true"></i><span>${escapeHtml(task)}</span><b>0${taskIndex + 1}</b></button>`).join('')}</div></article>`).join('')
    const roadmap = site.startupRoadmap.map((step, index) => `<article class="startup-step"><span>0${index + 1}</span><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.text)}</p></article>`).join('')

    const main = `
      <section class="startup-hero" id="inicio"><div class="site-container startup-hero__inner"><div class="startup-hero__copy"><span class="startup-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><div class="startup-hero__actions"><a class="startup-button" href="#servicos">${escapeHtml(site.primary)} <span>↘</span></a><a class="startup-text-link" href="#contacto">${escapeHtml(site.secondary)} <b>↓</b></a></div><div class="startup-hero__proof"><span><i></i> AMBIENTE DE TESTE</span><span>DADOS FICTÍCIOS · SEM SINCRONIZAÇÃO</span></div></div><figure class="startup-hero__visual"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption><span>PRODUTO · EQUIPA · TECNOLOGIA</span><b>KUBA WORKSPACE</b></figcaption><span class="startup-hero__visual-mark" aria-hidden="true">KT</span></figure></div></section>
      <section class="startup-product" id="servicos"><div class="site-container"><div class="startup-product__heading"><div><span class="startup-kicker">PRÉ-VISUALIZAÇÃO DO PRODUTO</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="startup-demo"><aside class="startup-sidebar"><a href="#inicio" class="startup-sidebar__brand"><i>KT</i><span>KUBA <b>WORKSPACE</b></span></a><span class="startup-sidebar__label">ESPAÇO DE TRABALHO</span><div class="startup-sidebar__items" aria-hidden="true"><span class="is-active" data-startup-nav="visao-geral"><i>◫</i> Visão geral</span><span data-startup-nav="projectos"><i>▦</i> Projectos</span><span data-startup-nav="equipa"><i>◉</i> Equipa</span></div><div class="startup-sidebar__profile"><i>DEMO</i><span>Ambiente<br>ilustrativo</span></div></aside><div class="startup-workspace"><div class="startup-workspace__top"><span>Espaço demonstrativo <i>/</i> Produto</span><span class="startup-demo-badge"><i></i> SEM CONTA</span></div><div class="startup-workspace__welcome"><div><span>PRÉ-VISUALIZAÇÃO INTERACTIVA</span><h3>Uma janela para o produto.</h3></div><span class="startup-workspace__date">DADOS DE EXEMPLO</span></div><div class="startup-tabs" role="tablist" aria-label="Pré-visualizações do produto">${tabs}</div><div class="startup-panels">${panels}</div><small class="startup-demo-note">${escapeHtml(site.startupNote)} Esta interface não guarda alterações.</small></div></div></div></section>
      <section class="startup-roadmap" id="sobre"><div class="site-container"><div class="startup-product__heading"><div><span class="startup-kicker">DA NECESSIDADE À UTILIZAÇÃO</span><h2>Construir tecnologia começa por ouvir.</h2></div><p>${escapeHtml(site.storyCopy)}</p></div><div class="startup-roadmap__grid">${roadmap}</div><small>${escapeHtml(site.startupNote)}</small></div></section>
      <section class="startup-contact" id="contacto"><div class="site-container startup-contact__inner"><div><span class="startup-kicker">PEDIR INFORMAÇÃO</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><div class="startup-contact__notice"><b>DEMONSTRAÇÃO, NÃO ONBOARDING</b><span>Não cria conta, não liga integrações e não inicia uma subscrição.</span></div></div><form id="startup-demo-form"><label>Nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><div class="startup-form-row"><label>Organização<input name="company" autocomplete="organization" required placeholder="Nome da equipa ou organização"></label><label>Dimensão da equipa<select name="team" required><option value="">Escolher</option><option>1–5 pessoas</option><option>6–20 pessoas</option><option>21–50 pessoas</option><option>Mais de 50 pessoas</option><option>Ainda por definir</option></select></label></div><label>Contacto profissional<input name="contact" autocomplete="email" required placeholder="E-mail ou telefone"></label><label>Desafio que gostaria de explorar<textarea name="challenge" rows="3" required placeholder="Descreva o processo em termos gerais"></textarea></label><button type="submit">Preparar pedido demonstrativo <span>↗</span></button><p id="startup-demo-status" role="status" aria-live="polite"></p><small>${escapeHtml(site.startupNote)} Nada é enviado ou guardado; não é criado um utilizador.</small></form></div></section>`

    mountSite(site, 'site-startup', main, 'startup-header', 'startup-footer')
    bindTabs('[data-startup-tab]', '[data-startup-panel]', 'startupTab', 'startupPanel')
    const startupNav = [...root.querySelectorAll('[data-startup-nav]')]
    const syncStartupNav = () => {
      const selectedTab = root.querySelector('[data-startup-tab][aria-selected="true"]')
      startupNav.forEach((item) => item.classList.toggle('is-active', item.dataset.startupNav === selectedTab?.dataset.startupTab))
    }
    root.querySelectorAll('[data-startup-tab]').forEach((button) => {
      button.addEventListener('click', syncStartupNav)
      button.addEventListener('keydown', syncStartupNav)
    })
    root.querySelectorAll('[data-startup-task]').forEach((button) => button.addEventListener('click', () => {
      const done = button.getAttribute('aria-pressed') === 'true'
      button.setAttribute('aria-pressed', String(!done))
      button.classList.toggle('is-done', !done)
    }))
    bindDemoForm(root.querySelector('#startup-demo-form'), root.querySelector('#startup-demo-status'), (form) => {
      const values = new FormData(form)
      return `Pedido demonstrativo para a equipa ${escapeHtml(values.get('company'))} (${escapeHtml(values.get('team'))}) preparado. Não foi criada uma conta nem enviada ou guardada qualquer informação.`
    })
  }

export const render = (site) => {
  renderStartup(site)
  runtime.revealOnScroll([".startup-metric-grid article",".startup-roadmap__grid article",".startup-task"], { stagger: 50 })
}
