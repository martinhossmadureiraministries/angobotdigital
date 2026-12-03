import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, bindDemoForm } = runtime

const renderPortfolio = (site) => {
    const filterButtons = site.portfolioFilters.map((filter, index) => `<button type="button" class="portfolio-filter${index === 0 ? ' is-active' : ''}" data-portfolio-filter="${escapeHtml(filter)}" aria-pressed="${index === 0}">${escapeHtml(filter)}</button>`).join('')
    const projectCards = site.projects.map((project, index) => `
      <button type="button" class="portfolio-project${index === 0 ? ' is-active' : ''}" data-project-select="${escapeHtml(project.id)}" data-project-category="${escapeHtml(project.category)}" aria-pressed="${index === 0}">
        <span class="portfolio-project__art" style="--project-tone:${escapeHtml(project.palette[0])};--project-paper:${escapeHtml(project.palette[1])}"><i>${escapeHtml(project.year)}</i><b>${escapeHtml(project.title)}</b><small>${escapeHtml(project.category)}</small><span>${escapeHtml(project.palette[2])}</span></span>
        <span class="portfolio-project__caption"><b>${escapeHtml(project.title)}</b><small>${escapeHtml(project.category)}</small></span>
      </button>`).join('')
    const renderProject = (project) => `
      <div class="portfolio-case__visual" style="--project-tone:${escapeHtml(project.palette[0])};--project-paper:${escapeHtml(project.palette[1])};--project-ink:${escapeHtml(project.palette[2])}"><span>${escapeHtml(project.year)} · ${escapeHtml(project.client)}</span><b>${escapeHtml(project.title)}</b><i>ESTUDO DE CASO</i><div>${project.palette.map((colour) => `<span role="img" aria-label="Amostra de cor ${escapeHtml(colour)}" style="--swatch:${escapeHtml(colour)}"></span>`).join('')}</div></div>
      <div class="portfolio-case__copy"><span class="portfolio-kicker">${escapeHtml(project.category)} · ${escapeHtml(project.year)}</span><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.summary)}</p><dl><div><dt>O desafio</dt><dd>${escapeHtml(project.challenge)}</dd></div><div><dt>A abordagem</dt><dd>${escapeHtml(project.approach)}</dd></div></dl><h4>Entregáveis</h4><ul>${project.deliverables.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul><small>Projecto conceptual. Não representa um cliente ou trabalho publicado.</small></div>`
    const initialProject = site.projects[0]

    const main = `
      <section class="portfolio-hero" id="inicio"><div class="site-container portfolio-hero__inner"><div class="portfolio-hero__copy"><span class="portfolio-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><a href="#servicos" class="portfolio-link">${escapeHtml(site.primary)} <span>↘</span></a><div class="portfolio-hero__byline"><span>ANA LUMU</span><i></i><span>DESIGN INDEPENDENTE · LUANDA</span></div></div><figure class="portfolio-hero__image"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption>IDEIA · SISTEMA · APLICAÇÃO</figcaption></figure><span class="portfolio-hero__index">A / L<br>2026</span></div></section>
      <section class="portfolio-work" id="servicos"><div class="site-container"><div class="portfolio-work__heading"><div><span class="portfolio-kicker">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="portfolio-filters" role="group" aria-label="Filtrar projectos">${filterButtons}</div><div class="portfolio-work__layout"><div class="portfolio-project-grid">${projectCards}</div><article class="portfolio-case" id="portfolio-case" aria-live="polite">${renderProject(initialProject)}</article></div><small class="portfolio-demo-note">${escapeHtml(site.portfolioNote)}</small></div></section>
      <section class="portfolio-profile" id="sobre"><div class="site-container portfolio-profile__inner"><span class="portfolio-profile__mark">AL</span><div><span class="portfolio-kicker">${escapeHtml(site.storyEyebrow)}</span><h2>${escapeHtml(site.storyTitle)}</h2><p>${escapeHtml(site.storyCopy)}</p></div><div class="portfolio-profile__facts"><span><b>01</b> Escuta e contexto</span><span><b>02</b> Conceito e sistema</span><span><b>03</b> Aplicação cuidada</span></div></div></section>
      <section class="portfolio-contact" id="contacto"><div class="site-container portfolio-contact__inner"><div><span class="portfolio-kicker">PRÓXIMO PROJECTO</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><small>Formulário de demonstração. Nenhum dado é enviado ou guardado.</small></div><form id="portfolio-contact-form"><label>O seu nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto de resposta<input name="contact" autocomplete="email" required placeholder="E-mail ou telefone"></label><label>Tipo de projecto<select name="projectType" required><option value="">Escolha uma área</option><option>Identidade visual</option><option>Direcção de arte</option><option>Design digital</option><option>Outro desafio</option></select></label><label>Uma nota sobre a ideia<textarea name="message" rows="3" placeholder="O que gostaria de explorar?"></textarea></label><button type="submit">Preparar conversa <span>↗</span></button><p id="portfolio-contact-status" role="status" aria-live="polite"></p></form></div></section>`

    mountSite(site, 'site-portfolio', main, 'portfolio-header', 'portfolio-footer')
    const cards = [...root.querySelectorAll('[data-project-select]')]
    const casePanel = root.querySelector('#portfolio-case')
    const selectProject = (id) => {
      const project = site.projects.find((item) => item.id === id)
      if (!project) return
      cards.forEach((card) => {
        const selected = card.dataset.projectSelect === id
        card.classList.toggle('is-active', selected)
        card.setAttribute('aria-pressed', String(selected))
      })
      casePanel.innerHTML = renderProject(project)
    }
    cards.forEach((card) => card.addEventListener('click', () => selectProject(card.dataset.projectSelect)))
    root.querySelectorAll('[data-portfolio-filter]').forEach((button) => button.addEventListener('click', () => {
      const filter = button.dataset.portfolioFilter
      root.querySelectorAll('[data-portfolio-filter]').forEach((item) => {
        const active = item === button
        item.classList.toggle('is-active', active)
        item.setAttribute('aria-pressed', String(active))
      })
      cards.forEach((card) => { card.hidden = filter !== 'Todos' && card.dataset.projectCategory !== filter })
      const selected = cards.find((card) => card.classList.contains('is-active') && !card.hidden) || cards.find((card) => !card.hidden)
      if (selected) selectProject(selected.dataset.projectSelect)
    }))
    bindDemoForm(root.querySelector('#portfolio-contact-form'), root.querySelector('#portfolio-contact-status'), (form) => {
      const values = new FormData(form)
      return `Conversa demonstrativa sobre ${escapeHtml(values.get('projectType'))} preparada. Nada foi enviado ou guardado.`
    })
  }

export const render = (site) => {
  renderPortfolio(site)
  runtime.revealOnScroll([".portfolio-project",".portfolio-case",".portfolio-profile__mark"], { stagger: 88 })
}
