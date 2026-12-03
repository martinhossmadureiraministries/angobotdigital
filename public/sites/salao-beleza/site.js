import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, localDate, formatKz, bindDemoForm } = runtime

const renderBeauty = (site) => {
    const categoryButtons = site.beautyCategories.map((category, index) => `<button type="button" class="beauty-filter${index === 0 ? ' is-active' : ''}" data-beauty-filter="${escapeHtml(category)}" aria-pressed="${index === 0}">${escapeHtml(category)}</button>`).join('')
    const services = site.beautyServices.map((service, index) => `
      <article class="beauty-service" data-beauty-card="${escapeHtml(service.id)}" data-beauty-category="${escapeHtml(service.category)}"><div class="beauty-service__top"><span>0${index + 1} · ${escapeHtml(service.category)}</span><b>${escapeHtml(service.duration)}</b></div><h3>${escapeHtml(service.name)}</h3><p>${escapeHtml(service.description)}</p><div class="beauty-service__bottom"><strong>${formatKz(service.priceKz)}</strong><button type="button" data-beauty-choose="${escapeHtml(service.id)}" aria-pressed="false">Escolher serviço <span>↗</span></button></div></article>`).join('')
    const serviceOptions = site.beautyServices.map((service) => `<option value="${escapeHtml(service.id)}">${escapeHtml(service.name)} · ${formatKz(service.priceKz)}</option>`).join('')
    const teamOptions = site.beautyTeam.map((member) => `<option value="${escapeHtml(member.id)}">${escapeHtml(member.name)} · ${escapeHtml(member.focus)}</option>`).join('')
    const times = site.beautyTimes.map((time) => `<option value="${escapeHtml(time)}">${escapeHtml(time)}</option>`).join('')
    const steps = site.beautySteps.map((step, index) => `<article><span>0${index + 1}</span><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.text)}</p></article>`).join('')

    const main = `
      <section class="beauty-hero" id="inicio"><div class="site-container beauty-hero__inner"><div class="beauty-hero__copy"><span class="beauty-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><a class="beauty-button" href="#servicos">${escapeHtml(site.primary)} <span>↘</span></a><div class="beauty-hero__signature"><i></i><span>UM MOMENTO PARA SI</span><i></i></div></div><figure class="beauty-hero__image"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption>LUME ATELIER <span>·</span> CUIDADO COM INTENÇÃO</figcaption></figure><span class="beauty-hero__monogram">L</span></div></section>
      <section class="beauty-services" id="servicos"><div class="site-container"><div class="beauty-section-head"><div><span class="beauty-kicker">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="beauty-filters" role="group" aria-label="Filtrar serviços">${categoryButtons}</div><div class="beauty-service-grid">${services}</div><small class="beauty-demo-note">${escapeHtml(site.beautyNote)}</small></div></section>
      <section class="beauty-ritual" id="sobre"><div class="site-container"><div class="beauty-section-head"><div><span class="beauty-kicker">${escapeHtml(site.storyEyebrow)}</span><h2>${escapeHtml(site.storyTitle)}</h2></div><p>${escapeHtml(site.storyCopy)}</p></div><div class="beauty-steps">${steps}</div></div></section>
      <section class="beauty-booking" id="contacto"><div class="site-container beauty-booking__inner"><div><span class="beauty-kicker">O SEU PRÓXIMO MOMENTO</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><div class="beauty-booking__note">${escapeHtml(site.secondary)}<br>Confirmação feita directamente pelo atelier.</div></div><form id="beauty-booking-form"><div class="beauty-form-row"><label>Serviço<select name="service" required><option value="">Escolha um serviço</option>${serviceOptions}</select></label><label>Profissional<select name="professional" required><option value="">Escolha uma opção</option>${teamOptions}</select></label></div><div class="beauty-form-row"><label>Data pretendida<input name="date" type="date" required></label><label>Hora preferida<select name="time" required><option value="">Escolher</option>${times}</select></label></div><label>O seu nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto de resposta<input name="contact" autocomplete="email" required placeholder="E-mail ou telefone"></label><button type="submit">Preparar pedido de marcação <span>↗</span></button><p id="beauty-booking-status" role="status" aria-live="polite"></p><small>Pedido demonstrativo. Nada é enviado ou guardado; confirme valores e disponibilidade com o atelier.</small></form></div></section>`

    mountSite(site, 'site-beauty', main, 'beauty-header', 'beauty-footer')
    const serviceSelect = root.querySelector('#beauty-booking-form select[name="service"]')
    const serviceButtons = [...root.querySelectorAll('[data-beauty-choose]')]
    const syncService = () => serviceButtons.forEach((button) => {
      const selected = button.dataset.beautyChoose === serviceSelect.value
      button.setAttribute('aria-pressed', String(selected))
      button.closest('.beauty-service').classList.toggle('is-selected', selected)
    })
    serviceButtons.forEach((button) => button.addEventListener('click', () => {
      serviceSelect.value = button.dataset.beautyChoose
      syncService()
      root.querySelector('#contacto').scrollIntoView({ behavior: 'smooth', block: 'start' })
      serviceSelect.focus({ preventScroll: true })
    }))
    serviceSelect.addEventListener('change', syncService)
    root.querySelectorAll('[data-beauty-filter]').forEach((button) => button.addEventListener('click', () => {
      const category = button.dataset.beautyFilter
      root.querySelectorAll('[data-beauty-filter]').forEach((item) => {
        const active = item === button
        item.classList.toggle('is-active', active)
        item.setAttribute('aria-pressed', String(active))
      })
      root.querySelectorAll('[data-beauty-card]').forEach((card) => { card.hidden = category !== 'Todos' && card.dataset.beautyCategory !== category })
    }))
    const dateInput = root.querySelector('#beauty-booking-form input[name="date"]')
    dateInput.min = localDate(new Date())
    bindDemoForm(root.querySelector('#beauty-booking-form'), root.querySelector('#beauty-booking-status'), (form) => {
      const service = site.beautyServices.find((item) => item.id === form.elements.service.value)
      const professional = site.beautyTeam.find((item) => item.id === form.elements.professional.value)
      return `Pedido demonstrativo para ${escapeHtml(service.name)} com ${escapeHtml(professional.name)}, ${escapeHtml(form.elements.date.value)} às ${escapeHtml(form.elements.time.value)}. Nada foi enviado ou guardado; a disponibilidade deve ser confirmada.`
    })
  }

export const render = (site) => {
  renderBeauty(site)
  runtime.revealOnScroll([".beauty-service",".beauty-steps article"], { stagger: 72 })
}
