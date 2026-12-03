import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, bindTabs, bindDemoForm } = runtime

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

export const render = (site) => {
  renderLegal(site)
  runtime.revealOnScroll([".legal-panel",".legal-faq",".legal-contact__warning"], { stagger: 62 })
}
