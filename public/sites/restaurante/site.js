import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, bindTabs, localDate, bindDemoForm } = runtime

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

export const render = (site) => {
  renderRestaurant(site)
  runtime.revealOnScroll([".restaurant-intro",".restaurant-menu-item",".restaurant-hours"], { stagger: 64 })
}
