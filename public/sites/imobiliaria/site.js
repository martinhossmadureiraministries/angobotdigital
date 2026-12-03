import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, bindDemoForm } = runtime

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

export const render = (site) => {
  renderRealEstate(site)
  runtime.revealOnScroll([".estate-property",".estate-process__step"], { stagger: 74 })
}
