import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, localDate, formatKz, bindDemoForm } = runtime

const renderBarber = (site) => {
    const services = site.barberServices.map((service, index) => `
      <article class="barber-service" data-barber-service-card="${escapeHtml(service.id)}"><span>0${index + 1}</span><div><h3>${escapeHtml(service.name)}</h3><p>${escapeHtml(service.description)}</p></div><div><b>${formatKz(service.priceKz)}</b><small>${escapeHtml(service.duration)}</small></div><button type="button" data-barber-service="${escapeHtml(service.id)}" aria-pressed="false">Escolher <i>↗</i></button></article>`).join('')
    const serviceOptions = site.barberServices.map((service) => `<option value="${escapeHtml(service.id)}">${escapeHtml(service.name)} · ${formatKz(service.priceKz)}</option>`).join('')
    const barberCards = site.barbers.map((barber) => `
      <button type="button" class="barber-profile${barber.id === 'equipa' ? ' is-selected' : ''}" data-barber-select="${escapeHtml(barber.id)}" aria-pressed="${barber.id === 'equipa'}"><span class="barber-profile__initials">${escapeHtml(barber.initials)}</span><b>${escapeHtml(barber.name)}</b><small>${escapeHtml(barber.focus)}</small></button>`).join('')
    const barberOptions = site.barbers.map((barber) => `<option value="${escapeHtml(barber.id)}"${barber.id === 'equipa' ? ' selected' : ''}>${escapeHtml(barber.name)}</option>`).join('')
    const styleCards = site.barberStyles.map((style) => `
      <button type="button" class="barber-style" data-barber-style="${escapeHtml(style.id)}" aria-pressed="false"><span class="barber-style__art barber-style__art--${escapeHtml(style.visual)}"><i></i></span><b>${escapeHtml(style.name)}</b><small>${escapeHtml(style.description)}</small></button>`).join('')
    const styleOptions = site.barberStyles.map((style) => `<option value="${escapeHtml(style.id)}">${escapeHtml(style.name)}</option>`).join('')
    const times = site.barberTimes.map((time) => `<option value="${escapeHtml(time)}">${escapeHtml(time)}</option>`).join('')

    const main = `
      <section class="barber-hero" id="inicio"><div class="barber-hero__image"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"></div><div class="barber-hero__shade"></div><div class="site-container barber-hero__inner"><div><span class="barber-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><div class="barber-hero__actions"><a class="barber-button" href="#servicos">${escapeHtml(site.primary)} <span>↘</span></a><a href="#contacto" class="barber-text-link">${escapeHtml(site.secondary)}</a></div></div><span class="barber-hero__seal">CASA<br>BARBEIRO<br><i>DESDE SEMPRE</i></span></div></section>
      <section class="barber-services" id="servicos"><div class="site-container"><div class="barber-section-heading"><div><span class="barber-kicker">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="barber-service-list">${services}</div><small class="barber-note">${escapeHtml(site.barberNote)}</small></div></section>
      <section class="barber-styles" id="sobre"><div class="site-container"><div class="barber-section-heading"><div><span class="barber-kicker">REFERÊNCIAS DE CORTE</span><h2>Traga uma ideia. Afinamos o detalhe.</h2></div><p>Escolha uma referência visual para iniciar a conversa. O resultado é sempre adaptado ao seu cabelo e preferência.</p></div><div class="barber-style-grid">${styleCards}</div><div class="barber-team"><div><span class="barber-kicker">QUEM ESTÁ NA CADEIRA</span><h3>Escolha com quem quer conversar.</h3></div><div class="barber-team__grid">${barberCards}</div></div></div></section>
      <section class="barber-booking" id="contacto"><div class="site-container barber-booking__inner"><div><span class="barber-kicker">A SUA PRÓXIMA VISITA</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><div class="barber-hours"><b>CASA BARBEIRO</b><span>Atendimento mediante confirmação de horário.</span></div></div><form id="barber-booking-form"><label>Serviço<select name="service" required><option value="">Escolha o serviço</option>${serviceOptions}</select></label><div class="barber-form-row"><label>Barbeiro<select name="barber" required>${barberOptions}</select></label><label>Estilo de referência<select name="style"><option value="">Sem referência específica</option>${styleOptions}</select></label></div><div class="barber-form-row"><label>Data pretendida<input name="date" type="date" required></label><label>Hora preferida<select name="time" required><option value="">Escolher</option>${times}</select></label></div><label>O seu nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto de resposta<input name="contact" autocomplete="tel" required placeholder="Telefone ou e-mail"></label><button type="submit">Preparar pedido de marcação <span>↗</span></button><p id="barber-booking-status" role="status" aria-live="polite"></p><small>Pedido demonstrativo. Nenhum dado é enviado ou guardado; confirme serviços e valores com a barbearia.</small></form></div></section>`

    mountSite(site, 'site-barber', main, 'barber-header', 'barber-footer')
    const serviceSelect = root.querySelector('#barber-booking-form select[name="service"]')
    const serviceButtons = [...root.querySelectorAll('[data-barber-service]')]
    const syncBarberService = () => serviceButtons.forEach((button) => {
      const selected = button.dataset.barberService === serviceSelect.value
      button.setAttribute('aria-pressed', String(selected))
      button.closest('.barber-service').classList.toggle('is-selected', selected)
    })
    serviceButtons.forEach((button) => button.addEventListener('click', () => {
      serviceSelect.value = button.dataset.barberService
      syncBarberService()
      root.querySelector('#contacto').scrollIntoView({ behavior: 'smooth', block: 'start' })
      serviceSelect.focus({ preventScroll: true })
    }))
    serviceSelect.addEventListener('change', syncBarberService)
    const barberSelect = root.querySelector('#barber-booking-form select[name="barber"]')
    const barberButtons = [...root.querySelectorAll('[data-barber-select]')]
    const syncBarber = () => barberButtons.forEach((button) => {
      const selected = button.dataset.barberSelect === barberSelect.value
      button.setAttribute('aria-pressed', String(selected))
      button.classList.toggle('is-selected', selected)
    })
    barberButtons.forEach((button) => button.addEventListener('click', () => {
      barberSelect.value = button.dataset.barberSelect
      syncBarber()
    }))
    barberSelect.addEventListener('change', syncBarber)
    const styleSelect = root.querySelector('#barber-booking-form select[name="style"]')
    const styleButtons = [...root.querySelectorAll('[data-barber-style]')]
    const syncStyle = () => styleButtons.forEach((button) => {
      const selected = button.dataset.barberStyle === styleSelect.value
      button.setAttribute('aria-pressed', String(selected))
      button.classList.toggle('is-selected', selected)
    })
    styleButtons.forEach((button) => button.addEventListener('click', () => {
      styleSelect.value = button.dataset.barberStyle
      syncStyle()
    }))
    styleSelect.addEventListener('change', syncStyle)
    const dateInput = root.querySelector('#barber-booking-form input[name="date"]')
    dateInput.min = localDate(new Date())
    bindDemoForm(root.querySelector('#barber-booking-form'), root.querySelector('#barber-booking-status'), (form) => {
      const service = site.barberServices.find((item) => item.id === form.elements.service.value)
      const barber = site.barbers.find((item) => item.id === form.elements.barber.value)
      const style = site.barberStyles.find((item) => item.id === form.elements.style.value)
      return `Pedido demonstrativo: ${escapeHtml(service.name)} com ${escapeHtml(barber.name)}${style ? `, referência ${escapeHtml(style.name)}` : ''}, ${escapeHtml(form.elements.date.value)} às ${escapeHtml(form.elements.time.value)}. Nada foi enviado ou guardado; a barbearia deverá confirmar o horário.`
    })
  }

export const render = (site) => {
  renderBarber(site)
  runtime.revealOnScroll([".barber-service",".barber-style",".barber-profile"], { stagger: 56 })
}
