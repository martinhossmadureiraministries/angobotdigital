import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, bindTabs, localDate, bindDemoForm } = runtime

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

export const render = (site) => {
  renderSchool(site)
  runtime.revealOnScroll([".school-hero__values span",".school-program-panel",".school-admission-step"], { stagger: 58 })
}
