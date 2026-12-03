import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, bindDemoForm } = runtime

const renderResume = (site) => {
    const categories = site.resumeCategories.map((category, index) => `<button type="button" class="resume-filter${index === 0 ? ' is-active' : ''}" data-resume-filter="${escapeHtml(category)}" aria-pressed="${index === 0}">${escapeHtml(category)}</button>`).join('')
    const entries = site.resumeTimeline.map((entry, index) => `
      <article class="resume-entry" data-resume-entry="${escapeHtml(entry.id)}" data-resume-category="${escapeHtml(entry.category)}"><div class="resume-entry__date"><span>0${index + 1}</span><b>${escapeHtml(entry.periodo)}</b></div><div class="resume-entry__body"><span>${escapeHtml(entry.category)} · ${escapeHtml(entry.place)}</span><h3>${escapeHtml(entry.title)}</h3><p>${escapeHtml(entry.description)}</p><button type="button" data-resume-topic="${escapeHtml(entry.category)}">Falar sobre este tema <i>↗</i></button></div><i class="resume-entry__node" aria-hidden="true"></i></article>`).join('')
    const skills = site.resumeSkills.map((skill, index) => `<span><i>0${index + 1}</i>${escapeHtml(skill)}</span>`).join('')
    const topics = ['Colaboração em produto','Experiência e percurso','Formação e competências','Outra conversa'].map((topic) => `<option value="${escapeHtml(topic)}">${escapeHtml(topic)}</option>`).join('')

    const main = `
      <section class="resume-hero" id="inicio"><div class="site-container resume-hero__inner"><div class="resume-hero__copy"><span class="resume-kicker">PERFIL PROFISSIONAL <i></i> DEMONSTRAÇÃO</span><h1>${escapeHtml(site.brand)}<span>.</span></h1><h2>${escapeHtml(site.descriptor)}</h2><p>${escapeHtml(site.lead)}</p><div class="resume-hero__actions"><a class="resume-button" href="#servicos">${escapeHtml(site.primary)} <span>↘</span></a><a class="resume-link" href="#contacto">${escapeHtml(site.secondary)} <b>↓</b></a></div><div class="resume-hero__signature"><span>UX</span><i></i><span>PRODUCT</span><i></i><span>INTERFACES</span></div></div><figure class="resume-hero__portrait"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption><span>PORTFÓLIO EXEMPLO</span><b>PERFIL<br>ILUSTRATIVO</b></figcaption><span class="resume-hero__stamp">MS<br><i>AO</i></span></figure><div class="resume-hero__side">CURRÍCULO DIGITAL <b>01 — 04</b></div></div></section>
      <section class="resume-skills" id="servicos"><div class="site-container"><div class="resume-section-heading"><div><span class="resume-kicker">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="resume-skills__grid">${skills}</div><div class="resume-focus-grid">${site.cards.map((card, index) => `<article><span>0${index + 1} · ${escapeHtml(card.eyebrow)}</span><h3>${escapeHtml(card.title)}</h3><p>${escapeHtml(card.text)}</p></article>`).join('')}</div></div></section>
      <section class="resume-career" id="sobre"><div class="site-container"><div class="resume-section-heading"><div><span class="resume-kicker">${escapeHtml(site.storyEyebrow)}</span><h2>${escapeHtml(site.storyTitle)}</h2></div><p>${escapeHtml(site.storyCopy)}</p></div><div class="resume-career__filters" role="group" aria-label="Filtrar o percurso">${categories}</div><div class="resume-timeline">${entries}</div><p class="resume-timeline-status" id="resume-filter-status" role="status" aria-live="polite">A mostrar todo o percurso demonstrativo.</p><small>${escapeHtml(site.resumeNote)}</small></div></section>
      <section class="resume-contact" id="contacto"><div class="site-container resume-contact__inner"><div><span class="resume-kicker">ABRIR UMA CONVERSA</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><div class="resume-contact__note"><b>INFORMAÇÃO ILUSTRATIVA</b><span>Identidade, qualificações, datas, projectos e experiência não são verificáveis nesta demonstração.</span></div></div><form id="resume-contact-form"><label>Tema da conversa<select name="topic" required><option value="">Escolha um tema</option>${topics}</select></label><label>O seu nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto de resposta<input name="contact" autocomplete="email" required placeholder="E-mail ou telefone"></label><label>Contexto geral<textarea name="message" rows="3" required placeholder="Descreva brevemente o que procura"></textarea></label><button type="submit">Preparar mensagem demonstrativa <span>↗</span></button><p id="resume-contact-status" role="status" aria-live="polite"></p><small>${escapeHtml(site.resumeNote)} Nada é enviado ou guardado; não existe um ficheiro CV descarregável nesta demonstração.</small></form></div></section>`

    mountSite(site, 'site-resume', main, 'resume-header', 'resume-footer')
    const filterButtons = [...root.querySelectorAll('[data-resume-filter]')]
    const entriesElements = [...root.querySelectorAll('[data-resume-entry]')]
    filterButtons.forEach((button) => button.addEventListener('click', () => {
      const category = button.dataset.resumeFilter
      filterButtons.forEach((item) => {
        const active = item === button
        item.classList.toggle('is-active', active)
        item.setAttribute('aria-pressed', String(active))
      })
      let visible = 0
      entriesElements.forEach((entry) => {
        const show = category === 'Tudo' || entry.dataset.resumeCategory === category
        entry.hidden = !show
        if (show) visible += 1
      })
      root.querySelector('#resume-filter-status').textContent = `A mostrar ${visible} item(ns) de ${category === 'Tudo' ? 'todo o percurso' : category.toLowerCase()}.`
    }))
    const topicSelect = root.querySelector('#resume-contact-form select[name="topic"]')
    root.querySelectorAll('[data-resume-topic]').forEach((button) => button.addEventListener('click', () => {
      topicSelect.value = button.dataset.resumeTopic === 'Projectos' ? 'Colaboração em produto' : button.dataset.resumeTopic === 'Formação' ? 'Formação e competências' : 'Experiência e percurso'
      root.querySelector('#contacto').scrollIntoView({ behavior: 'smooth', block: 'start' })
      topicSelect.focus({ preventScroll: true })
    }))
    bindDemoForm(root.querySelector('#resume-contact-form'), root.querySelector('#resume-contact-status'), (form) => {
      const values = new FormData(form)
      return `Mensagem demonstrativa sobre ${escapeHtml(values.get('topic'))} preparada. Nada foi enviado ou guardado; confirme os dados do perfil antes de utilizar este modelo.`
    })
  }

export const render = (site) => {
  renderResume(site)
  runtime.revealOnScroll([".resume-focus-grid article",".resume-entry",".resume-skills__grid > span"], { stagger: 66 })
}
