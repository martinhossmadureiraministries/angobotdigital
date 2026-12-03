import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, bindTabs, bindDemoForm } = runtime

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

export const render = (site) => {
  renderCompany(site)
  runtime.revealOnScroll([".company-capabilities span",".company-panel",".company-process__step"], { stagger: 72 })
}
