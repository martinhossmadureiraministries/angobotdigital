(() => {
  const root = document.getElementById('site-root')
  const siteId = document.body.dataset.site

  if (!root) return

  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])

  const updateMetadata = (site) => {
    document.title = `${site.brand} — ${site.descriptor}`
    const description = document.querySelector('meta[name="description"]')
    if (description) description.content = site.lead
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) themeColor.content = site.accent
  }

  const header = (site, className = '') => {
    const links = site.nav.map(([label, target]) => `<a href="#${escapeHtml(target)}">${escapeHtml(label)}</a>`).join('')
    return `
      <a class="skip-link" href="#conteudo">Saltar para o conteúdo</a>
      <header class="site-header unique-header ${className}">
        <div class="site-header__inner">
          <a class="site-brand" href="#inicio">
            <span class="site-brand__mark" aria-hidden="true">${escapeHtml(site.mark)}</span>
            <span class="site-brand__copy"><b>${escapeHtml(site.brand)}</b><small>${escapeHtml(site.descriptor)}</small></span>
          </a>
          <button class="site-menu-toggle" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="site-navigation"><span></span><span></span></button>
          <nav class="site-nav" id="site-navigation" aria-label="Navegação principal">${links}</nav>
          <a class="site-header__cta" href="#contacto">${escapeHtml(site.secondary)} <span aria-hidden="true">↗</span></a>
        </div>
      </header>`
  }

  const footer = (site, className = '') => `
    <footer class="site-footer unique-footer ${className}">
      <div class="site-container site-footer__inner">
        <a class="site-brand site-brand--footer" href="#inicio"><span class="site-brand__mark" aria-hidden="true">${escapeHtml(site.mark)}</span><span class="site-brand__copy"><b>${escapeHtml(site.brand)}</b><small>${escapeHtml(site.descriptor)}</small></span></a>
        <p>© ${new Date().getFullYear()} ${escapeHtml(site.brand)}. Todos os direitos reservados.</p>
        <a href="#inicio" class="site-footer__top">Voltar ao topo ↑</a>
      </div>
      <div class="site-container site-footer__disclaimer">Modelo demonstrativo. Marcas, serviços, preços e contactos são ilustrativos e devem ser confirmados antes da publicação.</div>
    </footer>`

  const mountSite = (site, pageClass, main, headerClass = '', footerClass = '') => {
    updateMetadata(site)
    root.innerHTML = `
      <div class="site-shell ${pageClass}" style="--site-accent:${escapeHtml(site.accent)}">
        ${header(site, headerClass)}
        <main id="conteudo">${main}</main>
        ${footer(site, footerClass)}
      </div>`
    bindNavigation()
    root.setAttribute('aria-busy', 'false')
  }

  const bindNavigation = () => {
    const menuToggle = root.querySelector('.site-menu-toggle')
    const navigation = root.querySelector('.site-nav')
    if (!menuToggle || !navigation) return

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true'
      menuToggle.setAttribute('aria-expanded', String(!isOpen))
      menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu')
      navigation.classList.toggle('site-nav--open', !isOpen)
    })
    navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false')
      menuToggle.setAttribute('aria-label', 'Abrir menu')
      navigation.classList.remove('site-nav--open')
    }))
  }

  const bindTabs = (buttonSelector, panelSelector, buttonKey, panelKey) => {
    const buttons = [...root.querySelectorAll(buttonSelector)]
    const panels = [...root.querySelectorAll(panelSelector)]
    if (!buttons.length || !panels.length) return

    const activate = (button) => {
      const selected = button.dataset[buttonKey]
      buttons.forEach((item) => {
        const active = item === button
        item.classList.toggle('is-active', active)
        item.setAttribute('aria-selected', String(active))
        item.tabIndex = active ? 0 : -1
      })
      panels.forEach((panel) => { panel.hidden = panel.dataset[panelKey] !== selected })
    }

    buttons.forEach((button, index) => {
      button.addEventListener('click', () => activate(button))
      button.addEventListener('keydown', (event) => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
        event.preventDefault()
        const nextIndex = event.key === 'Home' ? 0
          : event.key === 'End' ? buttons.length - 1
            : (index + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length
        buttons[nextIndex].focus()
        activate(buttons[nextIndex])
      })
    })
  }

  const localDate = (date) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const formatKz = (amount) => `${new Intl.NumberFormat('pt-AO', { maximumFractionDigits: 0 }).format(Number(amount) || 0)} Kz`

  const bindDemoForm = (form, status, message) => {
    if (!form || !status) return
    form.addEventListener('submit', (event) => {
      event.preventDefault()
      status.textContent = typeof message === 'function' ? message(form) : message
    })
  }

  const renderCompany = (site) => {
    const tabButtons = site.serviceTabs.map((tab, index) => `
      <button class="company-tab${index === 0 ? ' is-active' : ''}" id="company-tab-${tab.id}" type="button" role="tab" aria-selected="${index === 0}" aria-controls="company-panel-${tab.id}" tabindex="${index === 0 ? '0' : '-1'}" data-company-tab="${escapeHtml(tab.id)}">
        <span>${escapeHtml(tab.eyebrow)}</span><b>${escapeHtml(tab.label)}</b><i aria-hidden="true">↗</i>
      </button>`).join('')
    const tabPanels = site.serviceTabs.map((tab, index) => `
      <article class="company-panel" id="company-panel-${tab.id}" role="tabpanel" tabindex="0" aria-labelledby="company-tab-${tab.id}" data-company-panel="${escapeHtml(tab.id)}"${index ? ' hidden' : ''}>
        <div><span>${escapeHtml(tab.eyebrow)}</span><h3>${escapeHtml(tab.title)}</h3><p>${escapeHtml(tab.text)}</p></div>
        <ul>${tab.points.map((point) => `<li><i aria-hidden="true">✓</i>${escapeHtml(point)}</li>`).join('')}</ul>
      </article>`).join('')
    const process = site.process.map((item, index) => `
      <article class="company-process__step"><span>0${index + 1}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></article>`).join('')

    const main = `
      <section class="company-hero" id="inicio">
        <div class="site-container company-hero__inner">
          <div class="company-hero__copy">
            <span class="company-kicker"><i></i>${escapeHtml(site.eyebrow)}</span>
            <h1>${escapeHtml(site.headline)}</h1>
            <p>${escapeHtml(site.lead)}</p>
            <div class="company-hero__actions"><a class="company-button company-button--solid" href="#servicos">${escapeHtml(site.primary)} <span>↗</span></a><a class="company-text-link" href="#contacto">${escapeHtml(site.secondary)} <span>→</span></a></div>
            <div class="company-hero__signature"><span>CONSULTORIA INDEPENDENTE</span><i></i><span>ESTRATÉGIA · OPERAÇÕES · DIGITAL</span></div>
          </div>
          <figure class="company-hero__visual"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption><span>DA ANÁLISE À ACÇÃO</span><b>Decisões com contexto.</b><i>01 / 04</i></figcaption></figure>
        </div>
      </section>
      <section class="company-capabilities" aria-label="Áreas de trabalho"><div class="site-container">${site.highlights.map((item, index) => `<span><i>0${index + 1}</i>${escapeHtml(item)}</span>`).join('')}</div></section>
      <section class="company-services" id="servicos"><div class="site-container">
        <div class="company-section-heading"><div><span class="company-kicker"><i></i>${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div>
        <div class="company-explorer"><div class="company-tabs" role="tablist" aria-label="Explorar áreas de consultoria">${tabButtons}</div><div class="company-panels">${tabPanels}</div></div>
      </div></section>
      <section class="company-process" id="sobre"><div class="site-container"><div class="company-process__heading"><span class="company-kicker"><i></i>${escapeHtml(site.storyEyebrow)}</span><h2>${escapeHtml(site.storyTitle)}</h2><p>${escapeHtml(site.storyCopy)}</p></div><div class="company-process__timeline">${process}</div></div></section>
      <section class="company-brief" id="contacto"><div class="site-container company-brief__inner"><div><span class="company-kicker"><i></i>COMEÇAR UMA CONVERSA</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><small>Formulário demonstrativo — nenhum dado é enviado ou guardado.</small></div>
        <form class="company-brief__form" id="company-brief-form"><label>Área de actividade<select name="sector" required><option value="">Escolha uma área</option><option>Comércio</option><option>Serviços profissionais</option><option>Educação</option><option>Hotelaria e restauração</option><option>Outra área</option></select></label><label>Prioridade actual<select name="priority" required><option value="">Escolha uma prioridade</option><option>Definir uma estratégia</option><option>Organizar operações</option><option>Planear uma transformação digital</option></select></label><label>O que gostaria de melhorar?<textarea name="challenge" rows="3" placeholder="Uma frase sobre o desafio"></textarea></label><button class="company-button company-button--solid" type="submit">Criar resumo do projecto <span>↗</span></button><p id="company-brief-status" class="company-brief__status" role="status" aria-live="polite"></p></form>
      </div></section>`

    mountSite(site, 'site-company', main, 'company-header', 'company-footer')
    bindTabs('[data-company-tab]', '[data-company-panel]', 'companyTab', 'companyPanel')
    const form = root.querySelector('#company-brief-form')
    bindDemoForm(form, root.querySelector('#company-brief-status'), (submittedForm) => {
      const values = new FormData(submittedForm)
      const sector = escapeHtml(values.get('sector'))
      const priority = escapeHtml(values.get('priority'))
      const challenge = escapeHtml(values.get('challenge') || 'A aprofundar numa conversa.')
      return `Resumo de demonstração: ${sector} · ${priority} · ${challenge}. Nada foi enviado ou guardado.`
    })
  }

  const renderRestaurant = (site) => {
    const categoryTabs = site.menuCategories.map((category, index) => `
      <button class="restaurant-menu-tab${index === 0 ? ' is-active' : ''}" id="menu-tab-${category.id}" type="button" role="tab" aria-selected="${index === 0}" aria-controls="menu-panel-${category.id}" tabindex="${index === 0 ? '0' : '-1'}" data-menu-tab="${escapeHtml(category.id)}">${escapeHtml(category.label)}</button>`).join('')
    const menuPanels = site.menuCategories.map((category, index) => `
      <div class="restaurant-menu-list" id="menu-panel-${category.id}" role="tabpanel" tabindex="0" aria-labelledby="menu-tab-${category.id}" data-menu-panel="${escapeHtml(category.id)}"${index ? ' hidden' : ''}>
        ${category.items.map((item) => `<article class="restaurant-menu-item"><div><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.description)}</p></div><b>${escapeHtml(item.price)}</b></article>`).join('')}
      </div>`).join('')
    const hours = site.openingHours.map((item) => `<div><b>${escapeHtml(item.day)}</b><span>${escapeHtml(item.hours)}</span></div>`).join('')
    const times = site.reservationTimes.map((time) => `<option value="${escapeHtml(time)}">${escapeHtml(time)}</option>`).join('')

    const main = `
      <section class="restaurant-hero" id="inicio"><div class="restaurant-hero__photo"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"></div><div class="restaurant-hero__shade"></div>
        <div class="site-container restaurant-hero__inner"><div class="restaurant-hero__copy"><span class="restaurant-eyebrow">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><div><a class="restaurant-button" href="#servicos">${escapeHtml(site.primary)} <span>↗</span></a><a class="restaurant-link" href="#contacto">${escapeHtml(site.secondary)}</a></div></div><span class="restaurant-hero__note">COZINHA DE ESTAÇÃO <i></i> MESA MIMBA</span></div>
      </section>
      <section class="restaurant-intro" id="sobre"><div class="site-container"><span class="restaurant-eyebrow">UM LUGAR PARA FICAR MAIS UM POUCO</span><h2>${escapeHtml(site.storyTitle)}</h2><p>${escapeHtml(site.storyCopy)}</p></div></section>
      <section class="restaurant-menu" id="servicos"><div class="site-container"><div class="restaurant-menu__heading"><div><span class="restaurant-eyebrow">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="restaurant-menu__tabs" role="tablist" aria-label="Categorias do menu">${categoryTabs}</div><div class="restaurant-menu__content">${menuPanels}<aside class="restaurant-hours"><span class="restaurant-eyebrow">HORÁRIO</span><h3>À sua espera</h3>${hours}<small>${escapeHtml(site.menuNote)}</small></aside></div></div></section>
      <section class="restaurant-reservation" id="contacto"><div class="site-container restaurant-reservation__inner"><div><span class="restaurant-eyebrow">RESERVAS</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><span class="restaurant-reservation__stamp">MESA MIMBA <i>·</i> COZINHA DE PARTILHA</span></div><form id="restaurant-reservation-form" class="restaurant-reservation__form"><label>Nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto<input name="contact" autocomplete="tel" required placeholder="Telefone ou e-mail"></label><div class="restaurant-form-row"><label>Data<input name="date" type="date" required></label><label>Hora<select name="time" required><option value="">Escolher</option>${times}</select></label></div><label>Número de pessoas<select name="guests" required><option value="">Escolher</option>${[1,2,3,4,5,6,7,8].map((n)=>`<option value="${n}">${n} ${n===1?'pessoa':'pessoas'}</option>`).join('')}</select></label><button class="restaurant-button" type="submit">Pedir uma mesa <span>↗</span></button><p id="restaurant-reservation-status" class="restaurant-status" role="status" aria-live="polite"></p><small>Pedido de demonstração — a reserva só é confirmada pelo estabelecimento.</small></form></div></section>`

    mountSite(site, 'site-restaurante', main, 'restaurant-header', 'restaurant-footer')
    bindTabs('[data-menu-tab]', '[data-menu-panel]', 'menuTab', 'menuPanel')
    const dateInput = root.querySelector('#restaurant-reservation-form input[name="date"]')
    dateInput.min = localDate(new Date())
    bindDemoForm(root.querySelector('#restaurant-reservation-form'), root.querySelector('#restaurant-reservation-status'), (form) => {
      const values = new FormData(form)
      const date = escapeHtml(values.get('date'))
      const time = escapeHtml(values.get('time'))
      const guests = escapeHtml(values.get('guests'))
      return `Pedido de demonstração para ${guests} ${guests === '1' ? 'pessoa' : 'pessoas'}, ${date} às ${time}. Não foi enviado nem guardado, e não confirma a reserva.`
    })
  }

  const renderHotel = (site) => {
    const rooms = site.rooms.map((room, index) => `
      <article class="hotel-room${index === 0 ? ' is-selected' : ''}" data-room-card="${escapeHtml(room.id)}">
        <div class="hotel-room__photo hotel-room__photo--${escapeHtml(room.id)}"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(room.name)} — ${escapeHtml(site.imageAlt)}" loading="lazy"><span>${escapeHtml(room.kind)}</span></div>
        <div class="hotel-room__body"><div class="hotel-room__title"><h3>${escapeHtml(room.name)}</h3><span>Até ${escapeHtml(room.capacity)} hóspedes</span></div><p>${escapeHtml(room.description)}</p><ul>${room.amenities.map((amenity) => `<li>${escapeHtml(amenity)}</li>`).join('')}</ul><button type="button" class="hotel-room__select" aria-pressed="${index === 0}" data-room-select="${escapeHtml(room.id)}">${index === 0 ? 'Quarto seleccionado' : 'Escolher este quarto'} <span>↗</span></button></div>
      </article>`).join('')
    const features = site.stayFeatures.map((feature) => `<article><i></i><h3>${escapeHtml(feature.title)}</h3><p>${escapeHtml(feature.text)}</p></article>`).join('')

    const main = `
      <section class="hotel-hero" id="inicio"><img class="hotel-hero__image" src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><div class="hotel-hero__veil"></div><div class="site-container hotel-hero__copy"><span>CASA LUENA <i>·</i> HOSPITALIDADE</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><a href="#quartos" class="hotel-hero__link">${escapeHtml(site.primary)} <span>↓</span></a></div><span class="hotel-hero__index">ESTADIA <b>01 / CASA LUENA</b></span></section>
      <section class="hotel-booking" aria-label="Pesquisar estadia"><form id="hotel-search-form" class="site-container hotel-booking__inner"><label>CHEGADA<input name="arrival" type="date" required></label><label>PARTIDA<input name="departure" type="date" required></label><label>HÓSPEDES<select name="guests"><option value="1">1 hóspede</option><option value="2" selected>2 hóspedes</option><option value="3">3 hóspedes</option><option value="4">4 hóspedes</option></select></label><button type="submit">Ver opções <span>↗</span></button></form><p id="hotel-search-status" class="hotel-booking__status" role="status" aria-live="polite"></p></section>
      <section class="hotel-rooms" id="servicos"><span id="quartos" class="hotel-anchor"></span><div class="site-container"><div class="hotel-heading"><span>ENCONTRE O SEU ESPAÇO</span><h2>Uma estadia ao seu ritmo.</h2><p>Escolha uma configuração para ver os detalhes. A disponibilidade é sempre confirmada pela equipa.</p></div><div class="hotel-rooms__grid">${rooms}</div><p class="hotel-room-summary" id="hotel-room-summary" role="status" aria-live="polite">Quarto seleccionado: ${escapeHtml(site.rooms[0].name)} · até ${escapeHtml(site.rooms[0].capacity)} hóspedes.</p></div></section>
      <section class="hotel-experience" id="sobre"><div class="site-container"><div class="hotel-heading"><span>A EXPERIÊNCIA</span><h2>O essencial, cuidado com atenção.</h2></div><div class="hotel-experience__grid">${features}</div></div></section>
      <section class="hotel-contact" id="contacto"><div class="site-container hotel-contact__inner"><div><span>CONSULTAR DISPONIBILIDADE</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p></div><form id="hotel-inquiry-form" class="hotel-inquiry"><input type="hidden" name="room" value="${escapeHtml(site.rooms[0].id)}"><label>O seu nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto de resposta<input name="contact" autocomplete="email" required placeholder="E-mail ou telefone"></label><button type="submit">Preparar pedido <span>↗</span></button><p id="hotel-inquiry-status" role="status" aria-live="polite"></p><small>Nenhuma reserva é feita nesta demonstração.</small></form></div></section>`

    mountSite(site, 'site-hotel', main, 'hotel-header', 'hotel-footer')
    const search = root.querySelector('#hotel-search-form')
    const arrival = search.elements.arrival
    const departure = search.elements.departure
    const today = localDate(new Date())
    arrival.min = today
    departure.min = today
    arrival.addEventListener('change', () => { departure.min = arrival.value || today })
    search.addEventListener('submit', (event) => {
      event.preventDefault()
      const start = new Date(`${arrival.value}T12:00:00`)
      const end = new Date(`${departure.value}T12:00:00`)
      const days = Math.round((end - start) / 86400000)
      const status = root.querySelector('#hotel-search-status')
      if (!Number.isFinite(days) || days < 1) {
        status.textContent = 'Escolha uma data de partida posterior à chegada.'
        departure.focus()
        return
      }
      const guests = Number(search.elements.guests.value)
      const selectedRoom = root.querySelector('#hotel-inquiry-form input[name="room"]').value
      const room = site.rooms.find((item) => item.id === selectedRoom)
      if (guests > room.capacity) {
        status.textContent = `${room.name} comporta até ${room.capacity} hóspedes. Escolha uma opção com mais capacidade.`
        root.querySelector('#quartos').scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      status.textContent = `${days} ${days === 1 ? 'noite' : 'noites'} · ${guests} ${guests === 1 ? 'hóspede' : 'hóspedes'} · ${room.name}. A disponibilidade ainda precisa de confirmação.`
      root.querySelector('#quartos').scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    root.querySelectorAll('[data-room-select]').forEach((button) => button.addEventListener('click', () => {
      const room = site.rooms.find((item) => item.id === button.dataset.roomSelect)
      if (!room) return
      root.querySelectorAll('[data-room-card]').forEach((card) => card.classList.toggle('is-selected', card.dataset.roomCard === room.id))
      root.querySelector('#hotel-inquiry-form input[name="room"]').value = room.id
      root.querySelector('#hotel-room-summary').textContent = `Quarto seleccionado: ${room.name} · até ${room.capacity} hóspedes.`
      root.querySelectorAll('[data-room-select]').forEach((item) => {
        const selected = item === button
        item.setAttribute('aria-pressed', String(selected))
        item.innerHTML = selected ? 'Quarto seleccionado <span>✓</span>' : 'Escolher este quarto <span>↗</span>'
      })
    }))
    bindDemoForm(root.querySelector('#hotel-inquiry-form'), root.querySelector('#hotel-inquiry-status'), (form) => {
      const room = site.rooms.find((item) => item.id === new FormData(form).get('room'))
      return `Pedido de demonstração para ${room.name} preparado. Nada foi enviado ou guardado, e nenhum quarto foi reservado.`
    })
  }

  const renderClinic = (site) => {
    const specialties = site.specialties.map((specialty) => `
      <button type="button" class="clinic-specialty" aria-pressed="false" data-specialty="${escapeHtml(specialty.id)}"><span class="clinic-specialty__symbol" aria-hidden="true">+</span><b>${escapeHtml(specialty.name)}</b><p>${escapeHtml(specialty.description)}</p><span class="clinic-specialty__link">Pedir marcação <i>↗</i></span></button>`).join('')
    const options = site.specialties.map((specialty) => `<option value="${escapeHtml(specialty.id)}">${escapeHtml(specialty.name)}</option>`).join('')
    const faq = site.clinicFaq.map((item) => `<details class="clinic-faq"><summary>${escapeHtml(item.question)}<span>+</span></summary><p>${escapeHtml(item.answer)}</p></details>`).join('')
    const times = site.appointmentTimes.map((time) => `<option value="${escapeHtml(time)}">${escapeHtml(time)}</option>`).join('')

    const main = `
      <section class="clinic-hero" id="inicio"><div class="site-container clinic-hero__inner"><div class="clinic-hero__copy"><span class="clinic-kicker"><i>+</i> ${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><a class="clinic-hero__button" href="#marcacoes">${escapeHtml(site.secondary)} <span>↗</span></a><div class="clinic-hero__assurance"><span>Informação clara</span><span>Atendimento com respeito</span></div></div><figure class="clinic-hero__photo"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption>CONHECER · CUIDAR · ACOMPANHAR</figcaption></figure></div></section>
      <section class="clinic-specialties" id="servicos"><div class="site-container"><div class="clinic-heading"><span>ÁREAS DE ATENDIMENTO</span><h2>${escapeHtml(site.sectionTitle)}</h2><p>${escapeHtml(site.sectionIntro)}</p></div><div class="clinic-specialties__grid">${specialties}</div><small class="clinic-demo-note">As especialidades e condições de atendimento são exemplos e devem ser confirmadas pela clínica real.</small></div></section>
      <section class="clinic-appointment" id="contacto"><span id="marcacoes" class="clinic-anchor"></span><div class="site-container clinic-appointment__inner"><div><span class="clinic-kicker"><i>+</i> MARCAÇÕES</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><div class="clinic-appointment__steps"><span><b>01</b> Escolha a especialidade</span><span><b>02</b> Indique a sua preferência</span><span><b>03</b> Aguarde confirmação</span></div></div><form id="clinic-appointment-form" class="clinic-appointment__form"><label>Especialidade<select name="specialty" required><option value="">Escolha uma opção</option>${options}</select></label><div class="clinic-form-row"><label>Data pretendida<input name="date" type="date" required></label><label>Período<select name="time" required><option value="">Escolher</option>${times}</select></label></div><label>Nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto de resposta<input name="contact" autocomplete="email" required placeholder="E-mail ou telefone"></label><label class="clinic-consent"><input name="consent" type="checkbox" required><span>Compreendo que este formulário é apenas demonstrativo e não envia dados.</span></label><button type="submit">Preparar pedido de marcação <span>↗</span></button><p id="clinic-appointment-status" role="status" aria-live="polite"></p><small>Não inclua informação clínica sensível. Em caso de urgência, contacte os serviços de emergência locais.</small></form></div></section>
      <section class="clinic-faq-section" id="sobre"><div class="site-container clinic-faq-section__inner"><div class="clinic-heading"><span>INFORMAÇÃO ÚTIL</span><h2>Perguntas frequentes.</h2><p>Esclareça os passos antes de entrar em contacto com a equipa.</p></div><div>${faq}</div></div></section>`

    mountSite(site, 'site-clinica', main, 'clinic-header', 'clinic-footer')
    const dateInput = root.querySelector('#clinic-appointment-form input[name="date"]')
    dateInput.min = localDate(new Date())
    const specialtySelect = root.querySelector('#clinic-appointment-form select[name="specialty"]')
    const specialtyButtons = [...root.querySelectorAll('[data-specialty]')]
    const updateSpecialtySelection = () => specialtyButtons.forEach((button) => {
      const selected = button.dataset.specialty === specialtySelect.value
      button.classList.toggle('is-selected', selected)
      button.setAttribute('aria-pressed', String(selected))
    })
    specialtyButtons.forEach((button) => button.addEventListener('click', () => {
      specialtySelect.value = button.dataset.specialty
      updateSpecialtySelection()
      root.querySelector('#marcacoes').scrollIntoView({ behavior: 'smooth', block: 'start' })
      specialtySelect.focus({ preventScroll: true })
    }))
    specialtySelect.addEventListener('change', updateSpecialtySelection)
    bindDemoForm(root.querySelector('#clinic-appointment-form'), root.querySelector('#clinic-appointment-status'), (form) => {
      const specialty = form.elements.specialty.selectedOptions[0].textContent
      return `Pedido de demonstração para ${escapeHtml(specialty)} preparado. Nada foi enviado ou guardado; a clínica não recebeu os dados.`
    })
  }

  const renderSchool = (site) => {
    const programTabs = site.programs.map((program, index) => `
      <button class="school-program-tab${index === 0 ? ' is-active' : ''}" type="button" role="tab" aria-selected="${index === 0}" aria-controls="school-panel-${program.id}" tabindex="${index === 0 ? '0' : '-1'}" id="school-tab-${program.id}" data-school-tab="${escapeHtml(program.id)}"><span>0${index + 1}</span>${escapeHtml(program.label)}<i>↗</i></button>`).join('')
    const programPanels = site.programs.map((program, index) => `
      <article class="school-program-panel" id="school-panel-${program.id}" role="tabpanel" tabindex="0" aria-labelledby="school-tab-${program.id}" data-school-panel="${escapeHtml(program.id)}"${index ? ' hidden' : ''}><div><span>UM PERCURSO COM INTENÇÃO</span><h3>${escapeHtml(program.title)}</h3><p>${escapeHtml(program.text)}</p></div><ul>${program.focus.map((focus) => `<li><i>✓</i>${escapeHtml(focus)}</li>`).join('')}</ul></article>`).join('')
    const steps = site.admissionSteps.map((step, index) => `<article class="school-admission-step"><span>0${index + 1}</span><div><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.text)}</p></div></article>`).join('')

    const main = `
      <section class="school-hero" id="inicio"><div class="site-container school-hero__inner"><div class="school-hero__copy"><span class="school-kicker"><i>✳</i>${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><div class="school-hero__actions"><a class="school-button" href="#programas">${escapeHtml(site.primary)} <span>↗</span></a><a href="#visitas" class="school-text-link">${escapeHtml(site.secondary)} <span>→</span></a></div><div class="school-hero__values"><span>Aprender com curiosidade</span><span>Crescer em comunidade</span></div></div><figure class="school-hero__visual"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption>UM LUGAR PARA APRENDER E PERTENCER</figcaption><i class="school-hero__sun" aria-hidden="true">✳</i></figure></div></section>
      <section class="school-programs" id="servicos"><span id="programas" class="school-anchor"></span><div class="site-container"><div class="school-heading"><span>CAMINHOS DE APRENDIZAGEM</span><h2>${escapeHtml(site.sectionTitle)}</h2><p>${escapeHtml(site.sectionIntro)}</p></div><div class="school-program-explorer"><div class="school-program-tabs" role="tablist" aria-label="Escolher percurso de ensino">${programTabs}</div><div class="school-program-panels">${programPanels}</div></div></div></section>
      <section class="school-admissions" id="sobre"><div class="site-container"><div class="school-heading"><span>COMO COMEÇAR</span><h2>Uma conversa de cada vez.</h2><p>Conheça o processo e confirme as condições actuais directamente com a secretaria.</p></div><div class="school-admission-timeline">${steps}</div></div></section>
      <section class="school-visit" id="contacto"><span id="visitas" class="school-anchor"></span><div class="site-container school-visit__inner"><div><span class="school-kicker"><i>✳</i> VISITAR A ESCOLA</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><div class="school-visit__stamp">RAIZ DO SABER <i>·</i> APRENDER EM COMUNIDADE</div></div><form id="school-visit-form" class="school-visit__form"><label>Nome do encarregado<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto<input name="contact" autocomplete="email" required placeholder="E-mail ou telefone"></label><label>Percurso de interesse<select name="program" required>${site.programs.map((program) => `<option value="${escapeHtml(program.id)}">${escapeHtml(program.label)}</option>`).join('')}</select></label><label>Data preferida<input name="date" type="date" required></label><button type="submit">Pedir uma visita <span>↗</span></button><p id="school-visit-status" role="status" aria-live="polite"></p><small>Pedido demonstrativo. Nenhum dado é enviado ou guardado.</small></form></div></section>`

    mountSite(site, 'site-escola', main, 'school-header', 'school-footer')
    bindTabs('[data-school-tab]', '[data-school-panel]', 'schoolTab', 'schoolPanel')
    const dateInput = root.querySelector('#school-visit-form input[name="date"]')
    dateInput.min = localDate(new Date())
    const programSelect = root.querySelector('#school-visit-form select[name="program"]')
    const programTabButtons = [...root.querySelectorAll('[data-school-tab]')]
    programTabButtons.forEach((button) => button.addEventListener('click', () => { programSelect.value = button.dataset.schoolTab }))
    programSelect.addEventListener('change', () => {
      const selectedTab = programTabButtons.find((button) => button.dataset.schoolTab === programSelect.value)
      selectedTab?.click()
    })
    bindDemoForm(root.querySelector('#school-visit-form'), root.querySelector('#school-visit-status'), (form) => {
      const program = form.elements.program.selectedOptions[0].textContent
      return `Pedido de visita preparado para o percurso ${escapeHtml(program)}. Nada foi enviado ou guardado; a secretaria não recebeu os dados.`
    })
  }

  const renderRealEstate = (site) => {
    const propertyCards = site.properties.map((property) => `
      <article class="estate-property" data-property-card="${escapeHtml(property.id)}" data-purpose="${escapeHtml(property.purpose)}" data-type="${escapeHtml(property.type)}" data-area="${escapeHtml(property.areaName)}">
        <div class="estate-property__photo estate-property__photo--${escapeHtml(property.visual)}"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" loading="lazy"><span>${escapeHtml(property.purpose)}</span><button type="button" class="estate-save" data-property-save="${escapeHtml(property.id)}" aria-pressed="false" aria-label="Guardar ${escapeHtml(property.title)}">♡</button></div>
        <div class="estate-property__body"><div class="estate-property__meta"><span>${escapeHtml(property.type)} · ${escapeHtml(property.areaName)}</span><small>Ref. ${escapeHtml(property.reference)}</small></div><h3>${escapeHtml(property.title)}</h3><div class="estate-property__facts"><span>${escapeHtml(property.size)}</span>${property.bedrooms ? `<span>${escapeHtml(property.bedrooms)} quartos</span>` : '<span>Planta flexível</span>'}</div><ul>${property.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join('')}</ul><div class="estate-property__price"><span>Condições</span><b>${escapeHtml(property.price)}</b></div><button type="button" class="estate-property__contact" data-property-contact="${escapeHtml(property.id)}">Consultar este imóvel <span aria-hidden="true">↗</span></button></div>
      </article>`).join('')
    const purposeOptions = site.propertyPurposeOptions.map((purpose) => `<option value="${escapeHtml(purpose)}">${escapeHtml(purpose)}</option>`).join('')
    const typeOptions = site.propertyTypeOptions.map((type) => `<option value="${escapeHtml(type)}">${escapeHtml(type)}</option>`).join('')
    const areaOptions = site.propertyAreaOptions.map((area) => `<option value="${escapeHtml(area)}">${escapeHtml(area)}</option>`).join('')
    const propertiesAsOptions = site.properties.map((property) => `<option value="${escapeHtml(property.id)}">${escapeHtml(property.title)} · ${escapeHtml(property.areaName)}</option>`).join('')
    const steps = site.realEstateSteps.map((step, index) => `<article class="estate-process__step"><span>0${index + 1}</span><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.text)}</p></article>`).join('')

    const main = `
      <section class="estate-hero" id="inicio"><div class="site-container estate-hero__inner"><div class="estate-hero__copy"><span class="estate-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><a class="estate-button" href="#servicos">${escapeHtml(site.primary)} <span>↗</span></a><div class="estate-hero__note"><b>ESPAÇOS COM CONTEXTO</b><span>Compra · arrendamento · consultoria</span></div></div><figure class="estate-hero__visual"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption><span>01 / PESQUISA ACOMPANHADA</span><b>Uma decisão começa pelas perguntas certas.</b></figcaption></figure></div></section>
      <section class="estate-listings" id="servicos"><div class="site-container"><div class="estate-heading"><div><span class="estate-kicker">PESQUISA DE IMÓVEIS</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><form class="estate-filters" id="estate-filters" aria-label="Filtrar imóveis"><label>Finalidade<select name="purpose"><option value="">Comprar ou arrendar</option>${purposeOptions}</select></label><label>Tipo de imóvel<select name="type"><option value="">Todos os tipos</option>${typeOptions}</select></label><label>Zona<select name="area"><option value="">Todas as zonas</option>${areaOptions}</select></label><button type="reset">Limpar filtros</button></form><div class="estate-results"><p id="estate-results-count" role="status" aria-live="polite"></p><span id="estate-saved-count">0 imóveis guardados</span></div><div class="estate-property-grid" id="estate-property-grid">${propertyCards}</div><p class="estate-empty" id="estate-empty" hidden>Não encontrámos imóveis com estes filtros. Experimente outra combinação.</p><small class="estate-demo-note">${escapeHtml(site.propertyNote)}</small></div></section>
      <section class="estate-process" id="sobre"><div class="site-container"><div class="estate-heading"><div><span class="estate-kicker">UM PROCESSO MAIS CLARO</span><h2>Compare com calma. Decida com informação.</h2></div><p>Uma boa pesquisa não começa por uma lista interminável. Começa por perceber finalidade, contexto e condições.</p></div><div class="estate-process__grid">${steps}</div></div></section>
      <section class="estate-contact" id="contacto"><div class="site-container estate-contact__inner"><div><span class="estate-kicker">CONVERSAR COM UM CONSULTOR</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><small>Formulário demonstrativo — nenhum dado é enviado ou guardado.</small></div><form class="estate-inquiry" id="estate-inquiry-form"><label>Imóvel de interesse<select name="property"><option value="general">Pesquisa geral</option>${propertiesAsOptions}</select></label><label>O seu nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto de resposta<input name="contact" autocomplete="email" required placeholder="E-mail ou telefone"></label><label>O que procura?<textarea name="message" rows="3" required placeholder="Zona, finalidade ou características importantes"></textarea></label><button type="submit">Preparar pedido de contacto <span>↗</span></button><p id="estate-inquiry-status" role="status" aria-live="polite"></p></form></div></section>`

    mountSite(site, 'site-real-estate', main, 'estate-header', 'estate-footer')
    const filterForm = root.querySelector('#estate-filters')
    const propertyElements = [...root.querySelectorAll('[data-property-card]')]
    const updateProperties = () => {
      const filters = new FormData(filterForm)
      let visible = 0
      propertyElements.forEach((card) => {
        const matches = (!filters.get('purpose') || card.dataset.purpose === filters.get('purpose'))
          && (!filters.get('type') || card.dataset.type === filters.get('type'))
          && (!filters.get('area') || card.dataset.area === filters.get('area'))
        card.hidden = !matches
        if (matches) visible += 1
      })
      root.querySelector('#estate-results-count').textContent = `${visible} ${visible === 1 ? 'opção demonstrativa' : 'opções demonstrativas'}`
      root.querySelector('#estate-empty').hidden = visible !== 0
    }
    filterForm.addEventListener('change', updateProperties)
    filterForm.addEventListener('reset', () => setTimeout(updateProperties, 0))
    updateProperties()
    const savedProperties = new Set()
    root.querySelectorAll('[data-property-save]').forEach((button) => button.addEventListener('click', () => {
      const id = button.dataset.propertySave
      if (savedProperties.has(id)) savedProperties.delete(id)
      else savedProperties.add(id)
      const saved = savedProperties.has(id)
      button.setAttribute('aria-pressed', String(saved))
      button.setAttribute('aria-label', `${saved ? 'Remover dos guardados' : 'Guardar'} ${site.properties.find((property) => property.id === id).title}`)
      button.textContent = saved ? '♥' : '♡'
      const count = savedProperties.size
      root.querySelector('#estate-saved-count').textContent = `${count} ${count === 1 ? 'imóvel guardado' : 'imóveis guardados'}`
    }))
    const inquiryForm = root.querySelector('#estate-inquiry-form')
    const propertySelect = inquiryForm.elements.property
    root.querySelectorAll('[data-property-contact]').forEach((button) => button.addEventListener('click', () => {
      propertySelect.value = button.dataset.propertyContact
      root.querySelector('#contacto').scrollIntoView({ behavior: 'smooth', block: 'start' })
      inquiryForm.elements.name.focus({ preventScroll: true })
    }))
    bindDemoForm(inquiryForm, root.querySelector('#estate-inquiry-status'), (form) => {
      const values = new FormData(form)
      const selected = site.properties.find((property) => property.id === values.get('property'))
      return `Resumo de demonstração preparado${selected ? ` para ${escapeHtml(selected.title)}` : ''}. Nada foi enviado ou guardado; confirme as condições com a imobiliária.`
    })
  }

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

  const renderShop = (site) => {
    const categoryButtons = site.shopCategories.map((category, index) => `<button type="button" class="shop-filter${index === 0 ? ' is-active' : ''}" data-shop-filter="${escapeHtml(category)}" aria-pressed="${index === 0}">${escapeHtml(category)}</button>`).join('')
    const products = site.products.map((product) => `
      <article class="shop-product" data-product-card="${escapeHtml(product.id)}" data-product-category="${escapeHtml(product.category)}"><div class="shop-product__art shop-product__art--${escapeHtml(product.visual)} shop-product__art--${escapeHtml(product.tone)}" aria-hidden="true"><span>${escapeHtml(product.badge)}</span><i></i><b>${escapeHtml(site.mark)}</b></div><div class="shop-product__meta"><span>${escapeHtml(product.category)}</span><span>${escapeHtml(product.badge)}</span></div><h3>${escapeHtml(product.name)}</h3><p>${escapeHtml(product.description)}</p><div class="shop-product__buy"><b>${formatKz(product.priceKz)}</b><button type="button" data-shop-add="${escapeHtml(product.id)}" aria-label="Adicionar ${escapeHtml(product.name)} ao cesto">Adicionar <span aria-hidden="true">+</span></button></div></article>`).join('')
    const cartDialogItems = site.products.map((product) => `<option value="${escapeHtml(product.id)}">${escapeHtml(product.name)}</option>`).join('')

    const main = `
      <section class="shop-hero" id="inicio"><div class="site-container shop-hero__inner"><div class="shop-hero__copy"><span class="shop-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><div class="shop-hero__actions"><a class="shop-button" href="#servicos">${escapeHtml(site.primary)} <span>↘</span></a><button type="button" class="shop-cart-open" id="shop-cart-open">Cesto <span id="shop-cart-count">0</span></button></div><small>Peças, valores e disponibilidade a confirmar com a loja.</small></div><figure class="shop-hero__image"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption>CASA KALU · OBJECTOS COM INTENÇÃO</figcaption></figure><span class="shop-hero__seal">CASA<br>KALU<br>AO</span></div></section>
      <section class="shop-catalogue" id="servicos"><div class="site-container"><div class="shop-catalogue__heading"><div><span class="shop-kicker">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="shop-tools"><div class="shop-filters" role="group" aria-label="Filtrar produtos">${categoryButtons}</div><button type="button" class="shop-cart-open shop-cart-open--small" data-open-cart>Ver cesto <span class="shop-cart-count-inline">0</span></button></div><div class="shop-product-grid">${products}</div><p id="shop-announcement" class="shop-announcement" role="status" aria-live="polite"></p><small class="shop-demo-note">${escapeHtml(site.shopNote)}</small></div></section>
      <section class="shop-story" id="sobre"><div class="site-container shop-story__inner"><span class="shop-story__stamp">CK<br>OBJECTOS<br>ESCOLHIDOS</span><div><span class="shop-kicker">${escapeHtml(site.storyEyebrow)}</span><h2>${escapeHtml(site.storyTitle)}</h2><p>${escapeHtml(site.storyCopy)}</p></div><div class="shop-story__notes"><span>Selecção com intenção</span><span>Peças para usar todos os dias</span><span>Informação clara antes de comprar</span></div></div></section>
      <section class="shop-contact" id="contacto"><div class="site-container shop-contact__inner"><div><span class="shop-kicker">PRECISA DE AJUDA?</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><small>Nenhuma encomenda ou pagamento é processado nesta demonstração.</small></div><form id="shop-question-form"><label>O seu nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto de resposta<input name="contact" autocomplete="email" required placeholder="E-mail ou telefone"></label><label>Artigo ou categoria<select name="product"><option value="general">Pergunta geral</option>${cartDialogItems}</select></label><label>A sua questão<textarea name="message" rows="3" required placeholder="Escreva uma breve mensagem"></textarea></label><button type="submit">Preparar pergunta <span>↗</span></button><p id="shop-question-status" role="status" aria-live="polite"></p></form></div></section>
      <dialog class="shop-cart" id="shop-cart" aria-labelledby="shop-cart-title"><div class="shop-cart__header"><div><span class="shop-kicker">CASA KALU</span><h2 id="shop-cart-title">O seu cesto</h2></div><button type="button" class="shop-cart__close" aria-label="Fechar cesto" data-close-cart>×</button></div><div class="shop-cart__items" id="shop-cart-items"></div><div class="shop-cart__total"><span>Total ilustrativo</span><b id="shop-cart-total">0 Kz</b></div><p class="shop-cart__note">Valores e disponibilidade a confirmar. Este cesto existe apenas enquanto a página está aberta.</p><p id="shop-cart-status" role="status" aria-live="polite"></p><div class="shop-cart__actions"><button type="button" data-clear-cart>Limpar cesto</button><button type="button" data-demo-checkout>Simular encomenda</button></div></dialog>`

    mountSite(site, 'site-shop', main, 'shop-header', 'shop-footer')
    const cart = new Map()
    const productById = new Map(site.products.map((product) => [product.id, product]))
    const cartDialog = root.querySelector('#shop-cart')
    const cartItems = root.querySelector('#shop-cart-items')
    const updateCart = () => {
      const rows = [...cart.entries()].map(([id, quantity]) => {
        const product = productById.get(id)
        return `<article class="shop-cart-item" data-cart-item="${escapeHtml(id)}"><div><h3>${escapeHtml(product.name)}</h3><span>${quantity} × ${formatKz(product.priceKz)}</span></div><b>${formatKz(product.priceKz * quantity)}</b><div class="shop-cart-item__controls"><button type="button" data-cart-minus="${escapeHtml(id)}" aria-label="Diminuir ${escapeHtml(product.name)}">−</button><span>${quantity}</span><button type="button" data-cart-plus="${escapeHtml(id)}" aria-label="Aumentar ${escapeHtml(product.name)}">+</button><button type="button" data-cart-remove="${escapeHtml(id)}">Remover</button></div></article>`
      }).join('')
      const totalQuantity = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0)
      const totalPrice = [...cart.entries()].reduce((sum, [id, quantity]) => sum + productById.get(id).priceKz * quantity, 0)
      cartItems.innerHTML = rows || '<p class="shop-cart__empty">O cesto está vazio. Escolha uma peça para começar.</p>'
      root.querySelector('#shop-cart-count').textContent = String(totalQuantity)
      root.querySelector('.shop-cart-count-inline').textContent = String(totalQuantity)
      root.querySelector('#shop-cart-total').textContent = formatKz(totalPrice)
    }
    root.querySelectorAll('[data-shop-add]').forEach((button) => button.addEventListener('click', () => {
      const id = button.dataset.shopAdd
      cart.set(id, (cart.get(id) || 0) + 1)
      updateCart()
      root.querySelector('#shop-announcement').textContent = `${productById.get(id).name} adicionado ao cesto demonstrativo.`
    }))
    root.querySelectorAll('.shop-filter').forEach((button) => button.addEventListener('click', () => {
      const category = button.dataset.shopFilter
      root.querySelectorAll('.shop-filter').forEach((item) => {
        const active = item === button
        item.classList.toggle('is-active', active)
        item.setAttribute('aria-pressed', String(active))
      })
      root.querySelectorAll('[data-product-card]').forEach((card) => { card.hidden = category !== 'Todos' && card.dataset.productCategory !== category })
    }))
    root.querySelectorAll('.shop-cart-open').forEach((button) => button.addEventListener('click', () => cartDialog.showModal()))
    root.querySelector('[data-close-cart]').addEventListener('click', () => cartDialog.close())
    cartItems.addEventListener('click', (event) => {
      const button = event.target.closest('button')
      if (!button) return
      if (button.dataset.cartPlus) cart.set(button.dataset.cartPlus, (cart.get(button.dataset.cartPlus) || 0) + 1)
      if (button.dataset.cartMinus) {
        const next = (cart.get(button.dataset.cartMinus) || 0) - 1
        if (next > 0) cart.set(button.dataset.cartMinus, next)
        else cart.delete(button.dataset.cartMinus)
      }
      if (button.dataset.cartRemove) cart.delete(button.dataset.cartRemove)
      updateCart()
    })
    root.querySelector('[data-clear-cart]').addEventListener('click', () => {
      cart.clear()
      updateCart()
      root.querySelector('#shop-cart-status').textContent = 'Cesto demonstrativo limpo.'
    })
    root.querySelector('[data-demo-checkout]').addEventListener('click', () => {
      const status = root.querySelector('#shop-cart-status')
      status.textContent = cart.size ? 'Simulação concluída. Nenhum pedido foi enviado, guardado ou pago.' : 'Adicione uma peça ao cesto antes de testar esta demonstração.'
    })
    updateCart()
    bindDemoForm(root.querySelector('#shop-question-form'), root.querySelector('#shop-question-status'), (form) => {
      const product = productById.get(new FormData(form).get('product'))
      return `Pergunta de demonstração preparada${product ? ` sobre ${escapeHtml(product.name)}` : ''}. Nada foi enviado ou guardado.`
    })
  }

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

  const renderGym = (site) => {
    const programs = site.gymPrograms.map((program, index) => `
      <article class="gym-program"><span>0${index + 1} · MOVIMENTO</span><h3>${escapeHtml(program.name)}</h3><p>${escapeHtml(program.text)}</p><button type="button" data-gym-program="${escapeHtml(program.id)}" aria-pressed="false">Explorar sessões <i aria-hidden="true">↗</i></button></article>`).join('')
    const dayButtons = site.gymDays.map((day, index) => `<button type="button" class="gym-day${index === 0 ? ' is-active' : ''}" data-gym-day="${escapeHtml(day)}" aria-pressed="${index === 0}"><span>0${index + 1}</span>${escapeHtml(day)}</button>`).join('')
    const classes = site.gymClasses.map((session) => `
      <article class="gym-class" data-gym-class-card="${escapeHtml(session.id)}" data-day="${escapeHtml(session.day)}"><time>${escapeHtml(session.time)}</time><div><span>${escapeHtml(session.type)} · ${escapeHtml(session.duration)}</span><h3>${escapeHtml(session.name)}</h3><p>${escapeHtml(session.level)} · ${escapeHtml(session.coach)}</p></div><button type="button" data-gym-class="${escapeHtml(session.id)}">Escolher <i>↗</i></button></article>`).join('')
    const programOptions = site.gymPrograms.map((program) => `<option value="${escapeHtml(program.id)}">${escapeHtml(program.name)}</option>`).join('')
    const dayOptions = site.gymDays.map((day) => `<option value="${escapeHtml(day)}">${escapeHtml(day)}</option>`).join('')
    const times = [...new Set([...site.gymClasses.map((session) => session.time), '08:00', '09:00', '12:00'])].sort().map((time) => `<option value="${time}">${time}</option>`).join('')

    const main = `
      <section class="gym-hero" id="inicio"><div class="gym-hero__image"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"></div><div class="gym-hero__shade"></div><div class="site-container gym-hero__inner"><div><span class="gym-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><div class="gym-hero__actions"><a class="gym-button" href="#servicos">${escapeHtml(site.primary)} <span>↘</span></a><a href="#horarios" class="gym-text-link">Ver horários <span>↓</span></a></div><div class="gym-hero__stats"><span><b>01</b> Acompanhamento próximo</span><span><b>02</b> Progresso ao seu ritmo</span></div></div><span class="gym-hero__seal">PULSO<br><i>TREINO · MOVIMENTO</i></span></div></section>
      <section class="gym-programs" id="servicos"><div class="site-container"><div class="gym-heading"><div><span class="gym-kicker">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="gym-program-grid">${programs}</div></div></section>
      <section class="gym-schedule" id="horarios"><div class="site-container"><div class="gym-heading"><div><span class="gym-kicker">PLANEIE A SUA SESSÃO</span><h2>Encontre um ritmo que encaixa.</h2></div><p>Explore o horário demonstrativo. Aulas, lotação e instrutores devem ser confirmados directamente com o centro.</p></div><div class="gym-schedule__layout"><div class="gym-day-list" role="group" aria-label="Escolher dia da semana">${dayButtons}</div><div><p id="gym-day-status" class="gym-day-status" role="status" aria-live="polite"></p><div class="gym-class-list">${classes}</div></div></div><small class="gym-note">${escapeHtml(site.gymNote)}</small></div></section>
      <section class="gym-space" id="sobre"><div class="site-container gym-space__inner"><div><span class="gym-kicker">${escapeHtml(site.storyEyebrow)}</span><h2>${escapeHtml(site.storyTitle)}</h2><p>${escapeHtml(site.storyCopy)}</p></div><div class="gym-space__points"><article><span>01</span><div><h3>Conhecer o seu ponto de partida</h3><p>Objectivos e experiência ajudam a orientar uma primeira conversa.</p></div></article><article><span>02</span><div><h3>Escolher uma rotina possível</h3><p>Modalidade e frequência devem ajustar-se à disponibilidade de cada pessoa.</p></div></article><article><span>03</span><div><h3>Rever o progresso com cuidado</h3><p>O treino é uma demonstração; acompanhamento e condições devem ser confirmados.</p></div></article></div></div></section>
      <section class="gym-visit" id="contacto"><div class="site-container gym-visit__inner"><div><span class="gym-kicker">PRIMEIRO PASSO</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><div class="gym-visit__tag">Uma visita para conhecer o espaço e conversar sobre os seus objectivos.</div></div><form id="gym-trial-form"><label>Foco de treino<select name="program" required><option value="">Escolha uma modalidade</option>${programOptions}</select></label><div class="gym-form-row"><label>Dia preferido<select name="day" required>${dayOptions}</select></label><label>Hora preferida<select name="time" required><option value="">Escolher</option>${times}</select></label></div><label>O seu nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto de resposta<input name="contact" autocomplete="tel" required placeholder="Telefone ou e-mail"></label><button type="submit">Preparar pedido de visita <span>↗</span></button><p id="gym-trial-status" role="status" aria-live="polite"></p><small>Pedido demonstrativo. Nada é enviado ou guardado; confirme horários e condições com o centro.</small></form></div></section>`

    mountSite(site, 'site-gym', main, 'gym-header', 'gym-footer')
    const daySelect = root.querySelector('#gym-trial-form select[name="day"]')
    const timeSelect = root.querySelector('#gym-trial-form select[name="time"]')
    const programSelect = root.querySelector('#gym-trial-form select[name="program"]')
    const classCards = [...root.querySelectorAll('[data-gym-class-card]')]
    const dayButtonsElements = [...root.querySelectorAll('[data-gym-day]')]
    const showDay = (day) => {
      classCards.forEach((card) => { card.hidden = card.dataset.day !== day })
      dayButtonsElements.forEach((button) => {
        const active = button.dataset.gymDay === day
        button.classList.toggle('is-active', active)
        button.setAttribute('aria-pressed', String(active))
      })
      root.querySelector('#gym-day-status').textContent = `Sessões demonstrativas para ${day}.`
    }
    dayButtonsElements.forEach((button) => button.addEventListener('click', () => showDay(button.dataset.gymDay)))
    root.querySelectorAll('[data-gym-program]').forEach((button) => button.addEventListener('click', () => {
      programSelect.value = button.dataset.gymProgram
      root.querySelectorAll('[data-gym-program]').forEach((item) => {
        const active = item === button
        item.setAttribute('aria-pressed', String(active))
        item.closest('.gym-program').classList.toggle('is-selected', active)
      })
      root.querySelector('#contacto').scrollIntoView({ behavior: 'smooth', block: 'start' })
      programSelect.focus({ preventScroll: true })
    }))
    root.querySelectorAll('[data-gym-class]').forEach((button) => button.addEventListener('click', () => {
      const session = site.gymClasses.find((item) => item.id === button.dataset.gymClass)
      if (!session) return
      const day = session.day
      daySelect.value = day
      timeSelect.value = session.time
      programSelect.value = session.programId
      showDay(day)
      root.querySelector('#contacto').scrollIntoView({ behavior: 'smooth', block: 'start' })
      programSelect.focus({ preventScroll: true })
    }))
    daySelect.addEventListener('change', () => showDay(daySelect.value))
    showDay(site.gymDays[0])
    bindDemoForm(root.querySelector('#gym-trial-form'), root.querySelector('#gym-trial-status'), (form) => {
      const program = site.gymPrograms.find((item) => item.id === form.elements.program.value)
      return `Pedido demonstrativo para ${escapeHtml(program.name)}, ${escapeHtml(form.elements.day.value)} às ${escapeHtml(form.elements.time.value)}. Nada foi enviado ou guardado; a equipa deverá confirmar a visita.`
    })
  }

  const renderConstruction = (site) => {
    const scopes = site.constructionScopes.map((scope, index) => `
      <button type="button" class="build-scope" data-build-scope="${escapeHtml(scope.id)}" aria-pressed="false"><span>0${index + 1}</span><b>${escapeHtml(scope.name)}</b><small>${escapeHtml(scope.description)}</small><i>Explorar ↗</i></button>`).join('')
    const options = site.constructionScopes.map((scope) => `<option value="${escapeHtml(scope.id)}">${escapeHtml(scope.name)}</option>`).join('')
    const steps = site.constructionProcess.map((step, index) => `<article class="build-step"><span>0${index + 1}</span><div><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.text)}</p></div></article>`).join('')

    const main = `
      <section class="build-hero" id="inicio"><div class="site-container build-hero__inner"><div class="build-hero__copy"><span class="build-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><a class="build-button" href="#servicos">${escapeHtml(site.primary)} <span>↘</span></a><div class="build-hero__coordinates"><span>PROJECTO · PREPARAÇÃO · OBRA</span><b>PLANEAMENTO TÉCNICO COM CLAREZA</b></div></div><figure class="build-hero__visual"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption><span>LINHA FIRME / 001</span> UM PROJECTO, PASSO A PASSO</figcaption></figure></div></section>
      <section class="build-scopes" id="servicos"><div class="site-container"><div class="build-heading"><div><span class="build-kicker">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="build-scope-grid">${scopes}</div></div></section>
      <section class="build-process" id="sobre"><div class="site-container"><div class="build-process__head"><span class="build-kicker">O MÉTODO</span><h2>Decisões técnicas, em sequência.</h2><p>Da primeira conversa à entrega, cada fase depende de informação confirmada e coordenação entre as partes.</p></div><div class="build-process__timeline">${steps}</div><small>${escapeHtml(site.constructionNote)}</small></div></section>
      <section class="build-inquiry" id="contacto"><div class="site-container build-inquiry__inner"><div><span class="build-kicker">PREPARAR UMA AVALIAÇÃO</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><div class="build-inquiry__stamp">SEM ESTIMATIVAS AUTOMÁTICAS<br><span>Primeiro, percebemos o projecto.</span></div></div><form id="build-project-form"><label>Tipo de apoio<select name="scope" required><option value="">Escolha uma área</option>${options}</select></label><div class="build-form-row"><label>Localidade<input name="location" required placeholder="Município ou zona"></label><label>Área aproximada<select name="area" required><option value="">Escolher</option><option>Até 100 m²</option><option>101–300 m²</option><option>301–800 m²</option><option>Mais de 800 m²</option><option>Ainda por definir</option></select></label></div><label>Em que fase está o projecto?<select name="stage" required><option value="">Escolha a fase</option><option>Ideia inicial</option><option>Preparação do projecto</option><option>Pronto para avaliar execução</option><option>Obra em curso</option></select></label><label>O que gostaria de resolver?<textarea name="brief" rows="3" required placeholder="Descreva o objectivo sem incluir dados confidenciais"></textarea></label><label>Contacto de resposta<input name="contact" autocomplete="tel" required placeholder="Telefone ou e-mail"></label><button type="submit">Preparar resumo do projecto <span>↗</span></button><p id="build-project-status" role="status" aria-live="polite"></p><small>${escapeHtml(site.constructionNote)} Nenhum dado é enviado ou guardado.</small></form></div></section>`

    mountSite(site, 'site-construction', main, 'build-header', 'build-footer')
    const scopeSelect = root.querySelector('#build-project-form select[name="scope"]')
    root.querySelectorAll('[data-build-scope]').forEach((button) => button.addEventListener('click', () => {
      scopeSelect.value = button.dataset.buildScope
      root.querySelectorAll('[data-build-scope]').forEach((item) => {
        const active = item === button
        item.setAttribute('aria-pressed', String(active))
        item.classList.toggle('is-selected', active)
      })
      root.querySelector('#contacto').scrollIntoView({ behavior: 'smooth', block: 'start' })
      scopeSelect.focus({ preventScroll: true })
    }))
    scopeSelect.addEventListener('change', () => root.querySelectorAll('[data-build-scope]').forEach((button) => {
      const active = button.dataset.buildScope === scopeSelect.value
      button.setAttribute('aria-pressed', String(active))
      button.classList.toggle('is-selected', active)
    }))
    bindDemoForm(root.querySelector('#build-project-form'), root.querySelector('#build-project-status'), (form) => {
      const values = new FormData(form)
      const scope = site.constructionScopes.find((item) => item.id === values.get('scope'))
      return `Resumo demonstrativo: ${escapeHtml(scope.name)} · ${escapeHtml(values.get('location'))} · ${escapeHtml(values.get('stage'))} · ${escapeHtml(values.get('area'))}. Não é uma cotação. Nada foi enviado ou guardado.`
    })
  }

  const renderLegal = (site) => {
    const tabs = site.legalAreas.map((area, index) => `
      <button type="button" class="legal-tab${index === 0 ? ' is-active' : ''}" id="legal-tab-${escapeHtml(area.id)}" role="tab" aria-selected="${index === 0}" aria-controls="legal-panel-${escapeHtml(area.id)}" tabindex="${index === 0 ? '0' : '-1'}" data-legal-tab="${escapeHtml(area.id)}"><span>0${index + 1}</span>${escapeHtml(area.name)}<i>↗</i></button>`).join('')
    const panels = site.legalAreas.map((area, index) => `
      <article class="legal-panel" id="legal-panel-${escapeHtml(area.id)}" role="tabpanel" tabindex="0" aria-labelledby="legal-tab-${escapeHtml(area.id)}" data-legal-panel="${escapeHtml(area.id)}"${index ? ' hidden' : ''}><div><span>ÁREA DE PRÁTICA</span><h3>${escapeHtml(area.name)}</h3><p>${escapeHtml(area.summary)}</p></div><ul>${area.topics.map((topic) => `<li>${escapeHtml(topic)}</li>`).join('')}</ul><button type="button" data-legal-contact="${escapeHtml(area.id)}">Pedir uma conversa <i>↗</i></button></article>`).join('')
    const areaOptions = site.legalAreas.map((area) => `<option value="${escapeHtml(area.id)}">${escapeHtml(area.name)}</option>`).join('')
    const questions = site.legalQuestions.map((item) => `<details class="legal-faq"><summary>${escapeHtml(item.question)}<span>+</span></summary><p>${escapeHtml(item.answer)}</p></details>`).join('')

    const main = `
      <section class="legal-hero" id="inicio"><div class="site-container legal-hero__inner"><div class="legal-hero__copy"><span class="legal-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><a class="legal-button" href="#servicos">${escapeHtml(site.primary)} <span>↘</span></a><div class="legal-hero__seal"><b>VL</b><span>RIGOR · ESCUTA · RESPONSABILIDADE</span></div></div><figure class="legal-hero__visual"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption>VÉRTICE LEGAL · CONSULTORIA</figcaption></figure></div></section>
      <section class="legal-practice" id="servicos"><div class="site-container"><div class="legal-heading"><div><span class="legal-kicker">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="legal-explorer"><div class="legal-tabs" role="tablist" aria-label="Explorar áreas jurídicas">${tabs}</div><div class="legal-panels">${panels}</div></div><small>${escapeHtml(site.legalNote)}</small></div></section>
      <section class="legal-faq-section" id="sobre"><div class="site-container legal-faq__inner"><div><span class="legal-kicker">ANTES DE FALAR CONNOSCO</span><h2>Informação responsável, desde o primeiro contacto.</h2><p>Uma conversa inicial ajuda a perceber o próximo passo. A análise jurídica depende sempre do contexto e de um profissional habilitado.</p></div><div>${questions}</div></div></section>
      <section class="legal-contact" id="contacto"><div class="site-container legal-contact__inner"><div><span class="legal-kicker">PEDIR UMA CONVERSA</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><div class="legal-contact__warning"><b>Não envie documentos ou detalhes confidenciais.</b><span>Este pedido é apenas demonstrativo e não estabelece uma relação advogado-cliente.</span></div></div><form id="legal-contact-form"><label>Área de interesse<select name="area" required><option value="">Escolha uma área</option>${areaOptions}</select></label><label>O seu nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto de resposta<input name="contact" autocomplete="email" required placeholder="E-mail ou telefone"></label><label>Tipo de conversa<select name="meeting" required><option value="">Escolha uma opção</option><option>Esclarecimento inicial</option><option>Informação sobre serviços</option><option>Outro assunto geral</option></select></label><label class="legal-consent"><input type="checkbox" name="privacy" required><span>Compreendo que não devo partilhar informação confidencial neste formulário demonstrativo.</span></label><button type="submit">Preparar pedido de conversa <span>↗</span></button><p id="legal-contact-status" role="status" aria-live="polite"></p><small>${escapeHtml(site.legalNote)} Nada é enviado ou guardado.</small></form></div></section>`

    mountSite(site, 'site-legal', main, 'legal-header', 'legal-footer')
    bindTabs('[data-legal-tab]', '[data-legal-panel]', 'legalTab', 'legalPanel')
    const areaSelect = root.querySelector('#legal-contact-form select[name="area"]')
    root.querySelectorAll('[data-legal-contact]').forEach((button) => button.addEventListener('click', () => {
      areaSelect.value = button.dataset.legalContact
      root.querySelector('#contacto').scrollIntoView({ behavior: 'smooth', block: 'start' })
      areaSelect.focus({ preventScroll: true })
    }))
    bindDemoForm(root.querySelector('#legal-contact-form'), root.querySelector('#legal-contact-status'), (form) => {
      const area = site.legalAreas.find((item) => item.id === form.elements.area.value)
      return `Pedido demonstrativo de conversa sobre ${escapeHtml(area.name)} preparado. Nada foi enviado ou guardado; este formulário não constitui aconselhamento jurídico.`
    })
  }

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

  const renderNgo = (site) => {
    const tabs = site.ngoFocusAreas.map((area, index) => `
      <button type="button" class="ngo-tab${index === 0 ? ' is-active' : ''}" id="ngo-tab-${escapeHtml(area.id)}" role="tab" aria-selected="${index === 0}" aria-controls="ngo-panel-${escapeHtml(area.id)}" tabindex="${index === 0 ? '0' : '-1'}" data-ngo-tab="${escapeHtml(area.id)}"><span>0${index + 1}</span><b>${escapeHtml(area.category)}</b><i>↗</i></button>`).join('')
    const panels = site.ngoFocusAreas.map((area, index) => `
      <article class="ngo-panel" id="ngo-panel-${escapeHtml(area.id)}" role="tabpanel" tabindex="0" aria-labelledby="ngo-tab-${escapeHtml(area.id)}" data-ngo-panel="${escapeHtml(area.id)}"${index ? ' hidden' : ''}><span>ÁREA DE PARTICIPAÇÃO</span><h3>${escapeHtml(area.title)}</h3><p>${escapeHtml(area.summary)}</p><ul>${area.participation.map((option) => `<li>${escapeHtml(option)}</li>`).join('')}</ul><button type="button" data-ngo-interest="${escapeHtml(area.id)}" data-ngo-type="${escapeHtml(area.participation[0])}">Conversar sobre esta iniciativa <i>↗</i></button></article>`).join('')
    const areaOptions = site.ngoFocusAreas.map((area) => `<option value="${escapeHtml(area.id)}">${escapeHtml(area.category)} · ${escapeHtml(area.title)}</option>`).join('')
    const participationOptions = [...new Set([...site.ngoParticipationTypes, ...site.ngoFocusAreas.flatMap((area) => area.participation)])].map((type) => `<option value="${escapeHtml(type)}">${escapeHtml(type)}</option>`).join('')

    const main = `
      <section class="ngo-hero" id="inicio"><div class="site-container ngo-hero__inner"><div class="ngo-hero__copy"><span class="ngo-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><a class="ngo-button" href="#servicos">${escapeHtml(site.primary)} <span>↘</span></a><div class="ngo-hero__principles"><span><b>01</b> ESCUTAR</span><i></i><span><b>02</b> COLABORAR</span><i></i><span><b>03</b> AGIR</span></div></div><figure class="ngo-hero__visual"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption>RAIZ COMUNITÁRIA <span>·</span> INICIATIVAS LOCAIS</figcaption><span class="ngo-hero__seal">COM<br>AS<br>PESSOAS</span></figure></div></section>
      <section class="ngo-focus" id="servicos"><div class="site-container"><div class="ngo-heading"><div><span class="ngo-kicker">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="ngo-explorer"><div class="ngo-tabs" role="tablist" aria-label="Explorar áreas de participação">${tabs}</div><div class="ngo-panels">${panels}</div></div><small>${escapeHtml(site.ngoNote)}</small></div></section>
      <section class="ngo-approach" id="sobre"><div class="site-container ngo-approach__inner"><div><span class="ngo-kicker">${escapeHtml(site.storyEyebrow)}</span><h2>${escapeHtml(site.storyTitle)}</h2><p>${escapeHtml(site.storyCopy)}</p></div><div class="ngo-approach__steps"><article><b>01</b><div><h3>Escuta</h3><p>Conhecer prioridades e recursos no contexto local.</p></div></article><article><b>02</b><div><h3>Colaboração</h3><p>Definir possibilidades com pessoas e parceiros.</p></div></article><article><b>03</b><div><h3>Acompanhamento</h3><p>Rever os próximos passos com transparência.</p></div></article><small>Etapas exemplificativas; não representam um programa activo.</small></div></div></section>
      <section class="ngo-participate" id="contacto"><div class="site-container ngo-participate__inner"><div><span class="ngo-kicker">UMA CONVERSA, NÃO UMA INSCRIÇÃO</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><div class="ngo-no-donation"><b>SEM DONATIVOS NESTA DEMONSTRAÇÃO</b><span>Não recolhemos pagamentos, promessas de contribuição ou inscrições reais.</span></div></div><form id="ngo-interest-form"><label>Área que lhe interessa<select name="area" required><option value="">Escolha uma iniciativa</option>${areaOptions}</select></label><label>Como gostaria de participar?<select name="participation" required><option value="">Escolha uma possibilidade</option>${participationOptions}</select></label><label>O seu nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto de resposta<input name="contact" autocomplete="email" required placeholder="E-mail ou telefone"></label><label>Uma nota (opcional)<textarea name="message" rows="3" placeholder="Partilhe apenas informação geral"></textarea></label><button type="submit">Preparar pedido de informação <span>↗</span></button><p id="ngo-interest-status" role="status" aria-live="polite"></p><small>${escapeHtml(site.ngoNote)} Este formulário demonstrativo não cria inscrição nem envia ou guarda dados.</small></form></div></section>`

    mountSite(site, 'site-ngo', main, 'ngo-header', 'ngo-footer')
    bindTabs('[data-ngo-tab]', '[data-ngo-panel]', 'ngoTab', 'ngoPanel')
    const areaSelect = root.querySelector('#ngo-interest-form select[name="area"]')
    const participationSelect = root.querySelector('#ngo-interest-form select[name="participation"]')
    root.querySelectorAll('[data-ngo-interest]').forEach((button) => button.addEventListener('click', () => {
      areaSelect.value = button.dataset.ngoInterest
      participationSelect.value = button.dataset.ngoType
      root.querySelector('#contacto').scrollIntoView({ behavior: 'smooth', block: 'start' })
      areaSelect.focus({ preventScroll: true })
    }))
    bindDemoForm(root.querySelector('#ngo-interest-form'), root.querySelector('#ngo-interest-status'), (form) => {
      const values = new FormData(form)
      const area = site.ngoFocusAreas.find((item) => item.id === values.get('area'))
      return `Pedido demonstrativo de informação sobre ${escapeHtml(area.category)} · ${escapeHtml(values.get('participation'))}. Não é uma inscrição ou donativo. Nada foi enviado ou guardado.`
    })
  }

  const renderAgriculture = (site) => {
    const filterButtons = site.agriCategories.map((category, index) => `<button type="button" class="agri-filter${index === 0 ? ' is-active' : ''}" data-agri-filter="${escapeHtml(category)}" aria-pressed="${index === 0}">${escapeHtml(category)}</button>`).join('')
    const crops = site.agriCrops.map((crop, index) => `
      <article class="agri-crop" data-agri-crop-card="${escapeHtml(crop.id)}" data-agri-category="${escapeHtml(crop.category)}"><div class="agri-crop__mark" aria-hidden="true"><span>${escapeHtml(crop.symbol)}</span><i>0${index + 1}</i></div><div class="agri-crop__body"><span>${escapeHtml(crop.category)} · EXEMPLO</span><h3>${escapeHtml(crop.name)}</h3><p>${escapeHtml(crop.description)}</p></div><div class="agri-crop__bottom"><small>UNIDADE A CONFIRMAR<br><b>${escapeHtml(crop.unit)}</b></small><button type="button" data-agri-select="${escapeHtml(crop.id)}" aria-pressed="false">Preparar pedido <i>↗</i></button></div></article>`).join('')
    const cropOptions = site.agriCrops.map((crop) => `<option value="${escapeHtml(crop.id)}">${escapeHtml(crop.name)} · ${escapeHtml(crop.category)}</option>`).join('')
    const stages = site.agriStages.map((stage, index) => `<article class="agri-stage"><span>0${index + 1}</span><h3>${escapeHtml(stage.title)}</h3><p>${escapeHtml(stage.text)}</p></article>`).join('')

    const main = `
      <section class="agri-hero" id="inicio"><div class="site-container agri-hero__inner"><div class="agri-hero__copy"><span class="agri-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><div class="agri-hero__actions"><a class="agri-button" href="#servicos">${escapeHtml(site.primary)} <span>↘</span></a><a class="agri-link" href="#contacto">${escapeHtml(site.secondary)} <b>↓</b></a></div><div class="agri-hero__coordinates"><span>PRODUÇÃO <i>·</i> ORIGEM <i>·</i> PLANEAMENTO</span><b>INFORMAÇÃO A CONFIRMAR COM A OPERAÇÃO</b></div></div><figure class="agri-hero__visual"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption>TERRA NOBRE <span>·</span> CAMPO E PRODUÇÃO</figcaption><span class="agri-hero__seal">TN<br><i>DESDE A ORIGEM</i></span></figure></div></section>
      <section class="agri-catalogue" id="servicos"><div class="site-container"><div class="agri-heading"><div><span class="agri-kicker">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="agri-tools"><div class="agri-filters" role="group" aria-label="Filtrar culturas demonstrativas">${filterButtons}</div><span class="agri-stock-label"><i></i> EXEMPLOS · DISPONIBILIDADE NÃO CONFIRMADA</span></div><div class="agri-crop-grid">${crops}</div><small>${escapeHtml(site.agriNote)}</small></div></section>
      <section class="agri-cycle" id="sobre"><div class="site-container"><div class="agri-heading"><div><span class="agri-kicker">DO PLANEAMENTO À ENTREGA</span><h2>Um ciclo ligado à terra e à procura.</h2></div><p>${escapeHtml(site.storyCopy)}</p></div><div class="agri-stage-grid">${stages}</div><small>${escapeHtml(site.agriNote)}</small></div></section>
      <section class="agri-request" id="contacto"><div class="site-container agri-request__inner"><div><span class="agri-kicker">PLANEAMENTO DE FORNECIMENTO</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><div class="agri-request__notice"><b>SEM STOCK OU PREÇO AUTOMÁTICO</b><span>É necessário confirmar produto, época, volume, logística e condições.</span></div></div><form id="agri-order-form"><label>Produto de interesse<select name="crop" required><option value="">Escolha um exemplo</option>${cropOptions}</select></label><div class="agri-form-row"><label>Quantidade aproximada<input name="quantity" type="number" min="0.1" step="0.1" required placeholder="Ex.: 10"></label><label>Unidade pretendida<input name="unit" required placeholder="Ex.: kg, sacos, caixas"></label></div><div class="agri-form-row"><label>Localidade de entrega<input name="location" required placeholder="Município ou província"></label><label>Período pretendido<input name="period" type="month" required></label></div><label>Contacto de resposta<input name="contact" autocomplete="tel" required placeholder="Telefone ou e-mail"></label><button type="submit">Preparar pedido demonstrativo <span>↗</span></button><p id="agri-order-status" role="status" aria-live="polite"></p><small>${escapeHtml(site.agriNote)} Nada é enviado ou guardado; não é uma encomenda.</small></form></div></section>`

    mountSite(site, 'site-agriculture', main, 'agri-header', 'agri-footer')
    const cropSelect = root.querySelector('#agri-order-form select[name="crop"]')
    const unitInput = root.querySelector('#agri-order-form input[name="unit"]')
    const cropButtons = [...root.querySelectorAll('[data-agri-select]')]
    const syncCrop = () => cropButtons.forEach((button) => {
      const selected = button.dataset.agriSelect === cropSelect.value
      button.setAttribute('aria-pressed', String(selected))
      button.closest('.agri-crop').classList.toggle('is-selected', selected)
    })
    const chooseCrop = (id) => {
      const crop = site.agriCrops.find((item) => item.id === id)
      if (!crop) return
      cropSelect.value = crop.id
      unitInput.value = crop.unit
      syncCrop()
    }
    cropButtons.forEach((button) => button.addEventListener('click', () => {
      chooseCrop(button.dataset.agriSelect)
      root.querySelector('#contacto').scrollIntoView({ behavior: 'smooth', block: 'start' })
      cropSelect.focus({ preventScroll: true })
    }))
    cropSelect.addEventListener('change', () => {
      const crop = site.agriCrops.find((item) => item.id === cropSelect.value)
      if (crop) unitInput.value = crop.unit
      syncCrop()
    })
    root.querySelectorAll('[data-agri-filter]').forEach((button) => button.addEventListener('click', () => {
      const category = button.dataset.agriFilter
      root.querySelectorAll('[data-agri-filter]').forEach((item) => {
        const active = item === button
        item.classList.toggle('is-active', active)
        item.setAttribute('aria-pressed', String(active))
      })
      root.querySelectorAll('[data-agri-crop-card]').forEach((card) => { card.hidden = category !== 'Todos' && card.dataset.agriCategory !== category })
    }))
    root.querySelector('#agri-order-form input[name="period"]').min = localDate(new Date()).slice(0, 7)
    bindDemoForm(root.querySelector('#agri-order-form'), root.querySelector('#agri-order-status'), (form) => {
      const values = new FormData(form)
      const crop = site.agriCrops.find((item) => item.id === values.get('crop'))
      return `Pedido demonstrativo de informação: ${escapeHtml(crop.name)} · ${escapeHtml(values.get('quantity'))} ${escapeHtml(values.get('unit'))} · ${escapeHtml(values.get('location'))} · ${escapeHtml(values.get('period'))}. Disponibilidade, preço e transporte a confirmar. Nada foi enviado ou guardado.`
    })
  }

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

  const renderGeneric = (site) => {
    const nav = site.nav.map(([label, target]) => `<a href="#${escapeHtml(target)}">${escapeHtml(label)}</a>`).join('')
    const highlights = site.highlights.map((highlight, index) => `<span><i>0${index + 1}</i>${escapeHtml(highlight)}</span>`).join('')
    const cards = site.cards.map((card, index) => `
      <article class="service-card"><div class="service-card__top"><span>${escapeHtml(card.eyebrow)}</span><b>0${index + 1}</b></div><h3>${escapeHtml(card.title)}</h3><p>${escapeHtml(card.text)}</p><a href="#contacto" aria-label="Saber mais sobre ${escapeHtml(card.title)}">Saber mais <span aria-hidden="true">↗</span></a></article>`).join('')

    updateMetadata(site)
    root.innerHTML = `
      <div class="site-shell layout-${escapeHtml(site.layout)}" style="--site-accent:${escapeHtml(site.accent)}">
        <a class="skip-link" href="#conteudo">Saltar para o conteúdo</a>
        <header class="site-header"><div class="site-header__inner"><a class="site-brand" href="#inicio"><span class="site-brand__mark" aria-hidden="true">${escapeHtml(site.mark)}</span><span class="site-brand__copy"><b>${escapeHtml(site.brand)}</b><small>${escapeHtml(site.descriptor)}</small></span></a><button class="site-menu-toggle" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="site-navigation"><span></span><span></span></button><nav class="site-nav" id="site-navigation" aria-label="Navegação principal">${nav}</nav><a class="site-header__cta" href="#contacto">${escapeHtml(site.secondary)} <span aria-hidden="true">↗</span></a></div></header>
        <main id="conteudo">
          <section class="site-hero" id="inicio"><div class="site-container site-hero__inner"><div class="site-hero__copy"><span class="site-eyebrow"><i></i>${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><div class="site-hero__actions"><a class="site-button site-button--primary" href="#servicos">${escapeHtml(site.primary)} <span aria-hidden="true">↗</span></a><a class="site-button site-button--text" href="#contacto">${escapeHtml(site.secondary)} <span aria-hidden="true">→</span></a></div><span class="site-hero__note">Informação e serviços apresentados como exemplo.</span></div><figure class="site-hero__visual"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption><i></i>${escapeHtml(site.highlights[0])}</figcaption><span class="site-hero__index" aria-hidden="true">${escapeHtml(site.mark)} / 01</span></figure></div></section>
          <div class="site-highlights" aria-label="Destaques"><div class="site-container site-highlights__inner">${highlights}</div></div>
          <section class="site-section" id="servicos"><div class="site-container"><div class="site-section__heading"><div><span class="site-eyebrow"><i></i>${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="service-grid">${cards}</div></div></section>
          <section class="site-story" id="sobre"><div class="site-container site-story__inner"><div class="site-story__mark" aria-hidden="true"><span>${escapeHtml(site.mark)}</span><i></i><i></i><i></i></div><div class="site-story__copy"><span class="site-eyebrow"><i></i>${escapeHtml(site.storyEyebrow)}</span><h2>${escapeHtml(site.storyTitle)}</h2><p>${escapeHtml(site.storyCopy)}</p><a class="site-story__link" href="#contacto">Conheça melhor <span aria-hidden="true">↗</span></a></div></div></section>
          <section class="site-contact" id="contacto"><div class="site-container site-contact__inner"><div class="site-contact__copy"><span class="site-eyebrow"><i></i>FALE CONNOSCO</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><span class="site-contact__response"><i></i>Uma conversa começa com uma mensagem.</span></div><form class="site-contact__form" id="site-contact-form"><label>O seu nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto de resposta<input name="contact" autocomplete="email" required placeholder="E-mail ou telefone"></label><label>Como podemos ajudar?<textarea name="message" rows="3" required placeholder="Conte-nos brevemente o que procura"></textarea></label><button class="site-button site-button--primary" type="submit">Enviar mensagem <span aria-hidden="true">↗</span></button><p class="site-form-status" id="site-form-status" role="status" aria-live="polite"></p></form></div></section>
        </main>
        ${footer(site)}
      </div>`
    bindNavigation()
    bindDemoForm(root.querySelector('#site-contact-form'), root.querySelector('#site-form-status'), 'Esta é uma demonstração. A mensagem não foi enviada nem guardada.')
    root.setAttribute('aria-busy', 'false')
  }

  const renderError = () => {
    root.innerHTML = '<main class="site-error"><h1>Este modelo não está disponível.</h1><p>Verifique o endereço e tente novamente.</p></main>'
    root.setAttribute('aria-busy', 'false')
  }

  fetch('/sites/site-data.json')
    .then((response) => {
      if (!response.ok) throw new Error('Não foi possível carregar a demonstração.')
      return response.json()
    })
    .then((sites) => {
      const site = sites[siteId]
      if (!site) return renderError()

      const renderers = {
        empresa: renderCompany,
        restaurante: renderRestaurant,
        hotel: renderHotel,
        clinica: renderClinic,
        escola: renderSchool,
        imobiliaria: renderRealEstate,
        'portfolio-pessoal': renderPortfolio,
        'loja-online': renderShop,
        'salao-beleza': renderBeauty,
        barbearia: renderBarber,
        ginasio: renderGym,
        'construcao-civil': renderConstruction,
        'escritorio-juridico': renderLegal,
        'transportes-logistica': renderLogistics,
        'agencia-turismo': renderTourism,
        eventos: renderEvents,
        ong: renderNgo,
        agricultura: renderAgriculture,
        'startup-tecnologica': renderStartup,
        'curriculo-digital': renderResume,
      }
      const renderer = renderers[siteId] || renderGeneric
      renderer(site)
    })
    .catch(renderError)
})()
