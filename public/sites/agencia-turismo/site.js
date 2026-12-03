import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, localDate, bindDemoForm } = runtime

const renderTourism = (site) => {
    const filterButtons = site.tourStyles.map((style, index) => `<button type="button" class="tour-filter${index === 0 ? ' is-active' : ''}" data-tour-filter="${escapeHtml(style)}" aria-pressed="${index === 0}">${escapeHtml(style)}</button>`).join('')
    const destinations = site.tourDestinations.map((destination, index) => `
      <button type="button" class="tour-destination${index === 0 ? ' is-selected' : ''}" data-tour-destination="${escapeHtml(destination.id)}" data-tour-style="${escapeHtml(destination.style)}" aria-pressed="${index === 0}"><span class="tour-destination__symbol">${escapeHtml(destination.symbol)}</span><span class="tour-destination__body"><small>${escapeHtml(destination.style)} · ${escapeHtml(destination.duration)}</small><b>${escapeHtml(destination.name)}</b><span>${escapeHtml(destination.summary)}</span></span><i>Adicionar ideia ↗</i></button>`).join('')
    const destinationOptions = site.tourDestinations.map((destination) => `<option value="${escapeHtml(destination.id)}">${escapeHtml(destination.name)}</option>`).join('')
    const numberOptions = [1,2,3,4,5,6,7,8].map((number) => `<option value="${number}"${number === 2 ? ' selected' : ''}>${number} ${number === 1 ? 'viajante' : 'viajantes'}</option>`).join('')

    const main = `
      <section class="tour-hero" id="inicio"><div class="site-container tour-hero__inner"><div class="tour-hero__copy"><span class="tour-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><a class="tour-button" href="#servicos">${escapeHtml(site.primary)} <span>↘</span></a><div class="tour-hero__route"><span>IDEIA DE VIAGEM</span><i>✳</i><span>ROTEIRO AO SEU RITMO</span></div></div><figure class="tour-hero__visual"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption>KIMBO VIAGENS · LUGARES PARA DESCOBRIR</figcaption></figure><span class="tour-hero__compass" aria-hidden="true">N</span></div></section>
      <section class="tour-planner" id="servicos"><div class="site-container"><div class="tour-heading"><div><span class="tour-kicker">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="tour-planner__grid"><div><div class="tour-filters" role="group" aria-label="Filtrar ideias de viagem">${filterButtons}</div><div class="tour-destination-list">${destinations}</div><small>${escapeHtml(site.tourismNote)}</small></div><aside class="tour-shortlist"><span>O SEU ROTEIRO</span><h3>Comece por uma ideia.</h3><p id="tour-selection-status" role="status" aria-live="polite">Escolha um destino para iniciar o planeamento.</p><div class="tour-shortlist__mark">KV <i>✳</i> AO</div><a href="#contacto">Planear esta viagem <b>↘</b></a></aside></div></div></section>
      <section class="tour-story" id="sobre"><div class="site-container tour-story__inner"><span class="tour-story__seal">VIAJAR<br>COM<br>TEMPO</span><div><span class="tour-kicker">${escapeHtml(site.storyEyebrow)}</span><h2>${escapeHtml(site.storyTitle)}</h2><p>${escapeHtml(site.storyCopy)}</p></div><div class="tour-story__steps"><span><b>01</b> Conversar</span><span><b>02</b> Organizar</span><span><b>03</b> Confirmar</span></div></div></section>
      <section class="tour-contact" id="contacto"><div class="site-container tour-contact__inner"><div><span class="tour-kicker">PLANEAR UMA VIAGEM</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><div class="tour-contact__note">A disponibilidade e as condições são sempre confirmadas pela equipa.</div></div><form id="tour-plan-form"><label>Destino<select name="destination" required><option value="">Escolha uma ideia</option>${destinationOptions}</select></label><div class="tour-form-row"><label>Duração pretendida<select name="days" required><option value="">Escolher</option><option value="2">2 dias</option><option value="3">3 dias</option><option value="5">5 dias</option><option value="7">7 dias</option><option value="10">10 dias ou mais</option></select></label><label>Número de viajantes<select name="travellers" required>${numberOptions}</select></label></div><label>Data aproximada<input name="date" type="month" required></label><label>O seu nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto de resposta<input name="contact" autocomplete="email" required placeholder="E-mail ou telefone"></label><button type="submit">Preparar plano demonstrativo <span>↗</span></button><p id="tour-plan-status" role="status" aria-live="polite"></p><small>${escapeHtml(site.tourismNote)} Nenhum dado é enviado ou guardado.</small></form></div></section>`

    mountSite(site, 'site-tourism', main, 'tour-header', 'tour-footer')
    const destinationSelect = root.querySelector('#tour-plan-form select[name="destination"]')
    const destinationButtons = [...root.querySelectorAll('[data-tour-destination]')]
    const selectedStatus = root.querySelector('#tour-selection-status')
    const selectDestination = (id) => {
      const destination = site.tourDestinations.find((item) => item.id === id)
      if (!destination) return
      destinationSelect.value = id
      destinationButtons.forEach((button) => {
        const selected = button.dataset.tourDestination === id
        button.classList.toggle('is-selected', selected)
        button.setAttribute('aria-pressed', String(selected))
      })
      selectedStatus.textContent = `${destination.name} — ${destination.highlight}. Datas, transporte e condições a confirmar.`
    }
    selectDestination(site.tourDestinations[0].id)
    destinationButtons.forEach((button) => button.addEventListener('click', () => selectDestination(button.dataset.tourDestination)))
    destinationSelect.addEventListener('change', () => selectDestination(destinationSelect.value))
    root.querySelectorAll('[data-tour-filter]').forEach((button) => button.addEventListener('click', () => {
      const style = button.dataset.tourFilter
      root.querySelectorAll('[data-tour-filter]').forEach((item) => {
        const active = item === button
        item.classList.toggle('is-active', active)
        item.setAttribute('aria-pressed', String(active))
      })
      destinationButtons.forEach((destination) => { destination.hidden = style !== 'Todos' && destination.dataset.tourStyle !== style })
      const current = destinationButtons.find((destination) => destination.classList.contains('is-selected') && !destination.hidden)
      if (!current) {
        const firstVisible = destinationButtons.find((destination) => !destination.hidden)
        if (firstVisible) selectDestination(firstVisible.dataset.tourDestination)
      }
    }))
    root.querySelector('#tour-plan-form input[name="date"]').min = localDate(new Date()).slice(0,7)
    bindDemoForm(root.querySelector('#tour-plan-form'), root.querySelector('#tour-plan-status'), (form) => {
      const values = new FormData(form)
      const destination = site.tourDestinations.find((item) => item.id === values.get('destination'))
      return `Roteiro demonstrativo para ${escapeHtml(destination.name)} · ${escapeHtml(values.get('days'))} dias · ${escapeHtml(values.get('travellers'))} viajantes · ${escapeHtml(values.get('date'))}. Nada foi enviado ou guardado; confirme todos os detalhes antes de viajar.`
    })
  }

export const render = (site) => {
  renderTourism(site)
  runtime.revealOnScroll([".tour-destination",".tour-story__steps span"], { stagger: 76 })
}
