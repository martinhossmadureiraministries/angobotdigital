import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, localDate, bindDemoForm } = runtime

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

export const render = (site) => {
  renderAgriculture(site)
  runtime.revealOnScroll([".agri-crop",".agri-stage"], { stagger: 70 })
}
