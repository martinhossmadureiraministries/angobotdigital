import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, localDate, bindDemoForm } = runtime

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

export const render = (site) => {
  renderHotel(site)
  runtime.revealOnScroll([".hotel-booking",".hotel-room",".hotel-experience__grid article"], { stagger: 80 })
}
