import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, bindDemoForm } = runtime

const renderLogistics = (site) => {
    const services = site.transportServices.map((service, index) => `
      <button type="button" class="route-service" data-route-service="${escapeHtml(service.id)}" aria-pressed="false"><span>0${index + 1}</span><b>${escapeHtml(service.name)}</b><small>${escapeHtml(service.text)}</small><i>Seleccionar ↗</i></button>`).join('')
    const serviceOptions = site.transportServices.map((service) => `<option value="${escapeHtml(service.id)}">${escapeHtml(service.name)}</option>`).join('')
    const locationOptions = site.transportLocations.map((location) => `<option value="${escapeHtml(location)}">${escapeHtml(location)}</option>`).join('')
    const cargoOptions = site.cargoTypes.map((cargo) => `<option value="${escapeHtml(cargo)}">${escapeHtml(cargo)}</option>`).join('')
    const steps = site.transportProcess.map((step, index) => `<article class="route-step"><span>0${index + 1}</span><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.text)}</p></article>`).join('')

    const main = `
      <section class="route-hero" id="inicio"><div class="route-hero__image"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"></div><div class="route-hero__shade"></div><div class="site-container route-hero__inner"><div><span class="route-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><a class="route-button" href="#servicos">${escapeHtml(site.primary)} <span>↘</span></a><div class="route-hero__line"><i></i><span>ORIGEM</span><b>→</b><span>DESTINO</span></div></div><div class="route-hero__code"><span>ROTA AZUL</span><b>LOGÍSTICA<br>EM CONTEXTO</b><i>AO / 001</i></div></div></section>
      <section class="route-services" id="servicos"><div class="site-container"><div class="route-heading"><div><span class="route-kicker">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="route-service-grid">${services}</div></div></section>
      <section class="route-process" id="sobre"><div class="site-container"><div class="route-heading"><div><span class="route-kicker">COORDENAÇÃO OPERACIONAL</span><h2>Cada etapa, com a informação certa.</h2></div><p>Uma solicitação bem preparada ajuda a equipa a avaliar requisitos antes de confirmar uma operação.</p></div><div class="route-process__grid">${steps}</div><small>${escapeHtml(site.transportNote)}</small></div></section>
      <section class="route-quote" id="contacto"><div class="site-container route-quote__inner"><div><span class="route-kicker">PREPARAR UM PEDIDO</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><div class="route-quote__notice">SEM PREÇO AUTOMÁTICO <i></i> COBERTURA A CONFIRMAR</div></div><form id="route-quote-form"><label>Serviço<select name="service" required><option value="">Escolha o tipo de apoio</option>${serviceOptions}</select></label><div class="route-form-row"><label>Origem<select name="origin" required><option value="">Escolher localidade</option>${locationOptions}</select></label><label>Destino<select name="destination" required><option value="">Escolher localidade</option>${locationOptions}</select></label></div><div class="route-form-row"><label>Tipo de carga<select name="cargo" required><option value="">Escolher</option>${cargoOptions}</select></label><label>Peso aproximado<select name="weight" required><option value="">Escolher</option><option>Até 500 kg</option><option>501 kg–2 t</option><option>Mais de 2 t</option><option>A confirmar</option></select></label></div><label>Período pretendido<input name="period" required placeholder="Ex.: primeira quinzena de Janeiro"></label><label>Contacto de resposta<input name="contact" autocomplete="tel" required placeholder="Telefone ou e-mail"></label><button type="submit">Preparar pedido de cotação <span>↗</span></button><p id="route-quote-status" role="status" aria-live="polite"></p><small>${escapeHtml(site.transportNote)} Nenhum dado é enviado ou guardado.</small></form></div></section>`

    mountSite(site, 'site-logistics', main, 'route-header', 'route-footer')
    const serviceSelect = root.querySelector('#route-quote-form select[name="service"]')
    root.querySelectorAll('[data-route-service]').forEach((button) => button.addEventListener('click', () => {
      serviceSelect.value = button.dataset.routeService
      root.querySelectorAll('[data-route-service]').forEach((item) => {
        const active = item === button
        item.setAttribute('aria-pressed', String(active))
        item.classList.toggle('is-selected', active)
      })
      root.querySelector('#contacto').scrollIntoView({ behavior: 'smooth', block: 'start' })
      serviceSelect.focus({ preventScroll: true })
    }))
    serviceSelect.addEventListener('change', () => root.querySelectorAll('[data-route-service]').forEach((button) => {
      const active = button.dataset.routeService === serviceSelect.value
      button.setAttribute('aria-pressed', String(active))
      button.classList.toggle('is-selected', active)
    }))
    const originSelect = root.querySelector('#route-quote-form select[name="origin"]')
    const destinationSelect = root.querySelector('#route-quote-form select[name="destination"]')
    destinationSelect.addEventListener('change', () => {
      if (originSelect.value && originSelect.value === destinationSelect.value) {
        root.querySelector('#route-quote-status').textContent = 'Seleccione localidades diferentes para origem e destino.'
        destinationSelect.focus()
      }
    })
    bindDemoForm(root.querySelector('#route-quote-form'), root.querySelector('#route-quote-status'), (form) => {
      const values = new FormData(form)
      if (values.get('origin') === values.get('destination')) return 'Seleccione localidades diferentes para origem e destino. Nada foi enviado ou guardado.'
      const service = site.transportServices.find((item) => item.id === values.get('service'))
      return `Pedido demonstrativo de ${escapeHtml(service.name)}: ${escapeHtml(values.get('origin'))} → ${escapeHtml(values.get('destination'))}, ${escapeHtml(values.get('cargo'))}, ${escapeHtml(values.get('weight'))}. Cobertura, prazo e preço serão confirmados pela equipa. Nada foi enviado ou guardado.`
    })
  }

export const render = (site) => {
  renderLogistics(site)
  runtime.revealOnScroll([".route-service",".route-step"], { stagger: 68 })
}
