import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, bindTabs, bindDemoForm } = runtime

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

export const render = (site) => {
  renderNgo(site)
  runtime.revealOnScroll([".ngo-panel",".ngo-approach__steps article"], { stagger: 82 })
}
