import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, localDate, bindDemoForm } = runtime

const renderEvents = (site) => {
    const kinds = site.eventKinds.map((kind, index) => `
      <button type="button" class="event-kind" data-event-kind="${escapeHtml(kind.id)}" aria-pressed="false"><span>0${index + 1} · ${escapeHtml(kind.format)}</span><b>${escapeHtml(kind.name)}</b><small>${escapeHtml(kind.description)}</small><i>Explorar formato ↗</i></button>`).join('')
    const kindOptions = site.eventKinds.map((kind) => `<option value="${escapeHtml(kind.id)}">${escapeHtml(kind.name)}</option>`).join('')
    const steps = site.eventPlanningSteps.map((step, index) => `<article class="event-step"><span>0${index + 1}</span><div><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.text)}</p></div></article>`).join('')
    const services = site.eventServices.map((service, index) => `<li><span>0${index + 1}</span>${escapeHtml(service)}</li>`).join('')

    const main = `
      <section class="event-hero" id="inicio"><div class="site-container event-hero__inner"><div class="event-hero__copy"><span class="event-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><div class="event-hero__actions"><a class="event-button" href="#servicos">${escapeHtml(site.primary)} <span>↘</span></a><a class="event-link" href="#contacto">${escapeHtml(site.secondary)} <b>↓</b></a></div><div class="event-hero__meta"><span>CONCEITO <i>·</i> PRODUÇÃO <i>·</i> COORDENAÇÃO</span><b>UMA IDEIA, BEM REALIZADA</b></div></div><figure class="event-hero__visual"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption><span>MARGEM EVENTOS</span><b>ENCONTROS<br>COM INTENÇÃO</b><i>AO / 001</i></figcaption><span class="event-hero__index" aria-hidden="true">M / 01</span></figure></div></section>
      <section class="event-formats" id="servicos"><div class="site-container"><div class="event-heading"><div><span class="event-kicker">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="event-kind-grid">${kinds}</div></div></section>
      <section class="event-production" id="sobre"><div class="site-container"><div class="event-production__head"><div><span class="event-kicker">POR TRÁS DE CADA ENCONTRO</span><h2>Uma sequência pensada para dar espaço ao momento.</h2></div><p>${escapeHtml(site.storyCopy)}</p></div><div class="event-timeline">${steps}</div><div class="event-production__services"><span>PRODUÇÃO PODE INCLUIR</span><ul>${services}</ul></div><small>${escapeHtml(site.eventNote)}</small></div></section>
      <section class="event-inquiry" id="contacto"><div class="site-container event-inquiry__inner"><div><span class="event-kicker">COMEÇAR PELO PRINCÍPIO</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><div class="event-inquiry__note"><b>PRIMEIRO, O CONTEXTO.</b><span>Este pedido não reserva um espaço, fornecedor ou data.</span></div></div><form id="event-plan-form"><label>Tipo de evento<select name="kind" required><option value="">Escolha um formato</option>${kindOptions}</select></label><div class="event-form-row"><label>Número estimado de pessoas<select name="guests" required><option value="">Escolher</option><option>Até 30 pessoas</option><option>31–80 pessoas</option><option>81–200 pessoas</option><option>Mais de 200 pessoas</option><option>Ainda por definir</option></select></label><label>Período pretendido<input name="date" type="month" required></label></div><label>Localidade ou espaço em mente<input name="location" required placeholder="Município, espaço ou ainda por definir"></label><label>Contacto de resposta<input name="contact" autocomplete="tel" required placeholder="Telefone ou e-mail"></label><button type="submit">Preparar resumo do evento <span>↗</span></button><p id="event-plan-status" role="status" aria-live="polite"></p><small>${escapeHtml(site.eventNote)} Nada é enviado ou guardado; não é uma reserva nem orçamento.</small></form></div></section>`

    mountSite(site, 'site-events', main, 'event-header', 'event-footer')
    const kindSelect = root.querySelector('#event-plan-form select[name="kind"]')
    const kindButtons = [...root.querySelectorAll('[data-event-kind]')]
    const syncKind = () => kindButtons.forEach((button) => {
      const selected = button.dataset.eventKind === kindSelect.value
      button.classList.toggle('is-selected', selected)
      button.setAttribute('aria-pressed', String(selected))
    })
    kindButtons.forEach((button) => button.addEventListener('click', () => {
      kindSelect.value = button.dataset.eventKind
      syncKind()
      root.querySelector('#contacto').scrollIntoView({ behavior: 'smooth', block: 'start' })
      kindSelect.focus({ preventScroll: true })
    }))
    kindSelect.addEventListener('change', syncKind)
    root.querySelector('#event-plan-form input[name="date"]').min = localDate(new Date()).slice(0, 7)
    bindDemoForm(root.querySelector('#event-plan-form'), root.querySelector('#event-plan-status'), (form) => {
      const values = new FormData(form)
      const kind = site.eventKinds.find((item) => item.id === values.get('kind'))
      return `Resumo demonstrativo para ${escapeHtml(kind.name)} · ${escapeHtml(values.get('guests'))} · ${escapeHtml(values.get('date'))} · ${escapeHtml(values.get('location'))}. Não é orçamento ou reserva. Nada foi enviado ou guardado.`
    })
  }

export const render = (site) => {
  renderEvents(site)
  runtime.revealOnScroll([".event-kind",".event-step",".event-production__services li"], { stagger: 60 })
}
