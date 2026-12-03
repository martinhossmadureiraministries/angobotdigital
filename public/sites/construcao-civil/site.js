import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, bindDemoForm } = runtime

const renderConstruction = (site) => {
    const scopes = site.constructionScopes.map((scope, index) => `
      <button type="button" class="build-scope" data-build-scope="${escapeHtml(scope.id)}" aria-pressed="false"><span>0${index + 1}</span><b>${escapeHtml(scope.name)}</b><small>${escapeHtml(scope.description)}</small><i>Explorar ↗</i></button>`).join('')
    const options = site.constructionScopes.map((scope) => `<option value="${escapeHtml(scope.id)}">${escapeHtml(scope.name)}</option>`).join('')
    const steps = site.constructionProcess.map((step, index) => `<article class="build-step"><span>0${index + 1}</span><div><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.text)}</p></div></article>`).join('')

    const main = `
      <section class="build-hero" id="inicio"><div class="site-container build-hero__inner"><div class="build-hero__copy"><span class="build-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><a class="build-button" href="#servicos">${escapeHtml(site.primary)} <span>↘</span></a><div class="build-hero__coordinates"><span>PROJECTO · PREPARAÇÃO · OBRA</span><b>PLANEAMENTO TÉCNICO COM CLAREZA</b></div></div><figure class="build-hero__visual"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption><span>LINHA FIRME / 001</span> UM PROJECTO, PASSO A PASSO</figcaption></figure></div></section>
      <section class="build-scopes" id="servicos"><div class="site-container"><div class="build-heading"><div><span class="build-kicker">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="build-scope-grid">${scopes}</div></div></section>
      <section class="build-process" id="sobre"><div class="site-container"><div class="build-process__head"><span class="build-kicker">O MÉTODO</span><h2>Decisões técnicas, em sequência.</h2><p>Da primeira conversa à entrega, cada fase depende de informação confirmada e coordenação entre as partes.</p></div><div class="build-process__timeline">${steps}</div><small>${escapeHtml(site.constructionNote)}</small></div></section>
      <section class="build-inquiry" id="contacto"><div class="site-container build-inquiry__inner"><div><span class="build-kicker">PREPARAR UMA AVALIAÇÃO</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><div class="build-inquiry__stamp">SEM ESTIMATIVAS AUTOMÁTICAS<br><span>Primeiro, percebemos o projecto.</span></div></div><form id="build-project-form"><label>Tipo de apoio<select name="scope" required><option value="">Escolha uma área</option>${options}</select></label><div class="build-form-row"><label>Localidade<input name="location" required placeholder="Município ou zona"></label><label>Área aproximada<select name="area" required><option value="">Escolher</option><option>Até 100 m²</option><option>101–300 m²</option><option>301–800 m²</option><option>Mais de 800 m²</option><option>Ainda por definir</option></select></label></div><label>Em que fase está o projecto?<select name="stage" required><option value="">Escolha a fase</option><option>Ideia inicial</option><option>Preparação do projecto</option><option>Pronto para avaliar execução</option><option>Obra em curso</option></select></label><label>O que gostaria de resolver?<textarea name="brief" rows="3" required placeholder="Descreva o objectivo sem incluir dados confidenciais"></textarea></label><label>Contacto de resposta<input name="contact" autocomplete="tel" required placeholder="Telefone ou e-mail"></label><button type="submit">Preparar resumo do projecto <span>↗</span></button><p id="build-project-status" role="status" aria-live="polite"></p><small>${escapeHtml(site.constructionNote)} Nenhum dado é enviado ou guardado.</small></form></div></section>`

    mountSite(site, 'site-construction', main, 'build-header', 'build-footer')
    const scopeSelect = root.querySelector('#build-project-form select[name="scope"]')
    root.querySelectorAll('[data-build-scope]').forEach((button) => button.addEventListener('click', () => {
      scopeSelect.value = button.dataset.buildScope
      root.querySelectorAll('[data-build-scope]').forEach((item) => {
        const active = item === button
        item.setAttribute('aria-pressed', String(active))
        item.classList.toggle('is-selected', active)
      })
      root.querySelector('#contacto').scrollIntoView({ behavior: 'smooth', block: 'start' })
      scopeSelect.focus({ preventScroll: true })
    }))
    scopeSelect.addEventListener('change', () => root.querySelectorAll('[data-build-scope]').forEach((button) => {
      const active = button.dataset.buildScope === scopeSelect.value
      button.setAttribute('aria-pressed', String(active))
      button.classList.toggle('is-selected', active)
    }))
    bindDemoForm(root.querySelector('#build-project-form'), root.querySelector('#build-project-status'), (form) => {
      const values = new FormData(form)
      const scope = site.constructionScopes.find((item) => item.id === values.get('scope'))
      return `Resumo demonstrativo: ${escapeHtml(scope.name)} · ${escapeHtml(values.get('location'))} · ${escapeHtml(values.get('stage'))} · ${escapeHtml(values.get('area'))}. Não é uma cotação. Nada foi enviado ou guardado.`
    })
  }

export const render = (site) => {
  renderConstruction(site)
  runtime.revealOnScroll([".build-scope",".build-step"], { stagger: 76 })
}
