import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, bindDemoForm } = runtime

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

export const render = (site) => {
  renderGym(site)
  runtime.revealOnScroll([".gym-program",".gym-class",".gym-space__points span"], { stagger: 64 })
}
