import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, localDate, bindDemoForm } = runtime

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

export const render = (site) => {
  renderClinic(site)
  runtime.revealOnScroll([".clinic-hero__assurance span",".clinic-specialty",".clinic-faq"], { stagger: 68 })
}
