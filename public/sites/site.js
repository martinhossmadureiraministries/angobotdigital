(() => {
  const root = document.getElementById('site-root')
  const siteId = document.body.dataset.site
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])

  const renderError = () => {
    root.innerHTML = '<main class="site-error"><h1>Este modelo não está disponível.</h1><p>Verifique o endereço e tente novamente.</p></main>'
    root.setAttribute('aria-busy', 'false')
  }

  fetch('/sites/site-data.json')
    .then((response) => {
      if (!response.ok) throw new Error('Não foi possível carregar a demonstração.')
      return response.json()
    })
    .then((sites) => {
      const site = sites[siteId]
      if (!site) return renderError()

      const nav = site.nav.map(([label, target]) => (
        `<a href="#${escapeHtml(target)}">${escapeHtml(label)}</a>`
      )).join('')
      const highlights = site.highlights.map((highlight, index) => (
        `<span><i>0${index + 1}</i>${escapeHtml(highlight)}</span>`
      )).join('')
      const cards = site.cards.map((card, index) => (
        `<article class="service-card">
          <div class="service-card__top"><span>${escapeHtml(card.eyebrow)}</span><b>0${index + 1}</b></div>
          <h3>${escapeHtml(card.title)}</h3>
          <p>${escapeHtml(card.text)}</p>
          <a href="#contacto" aria-label="Saber mais sobre ${escapeHtml(card.title)}">Saber mais <span aria-hidden="true">↗</span></a>
        </article>`
      )).join('')

      document.title = `${site.brand} — ${site.descriptor}`
      const description = document.querySelector('meta[name="description"]')
      if (description) description.content = site.lead
      const themeColor = document.querySelector('meta[name="theme-color"]')
      if (themeColor) themeColor.content = site.accent

      root.innerHTML = `
        <div class="site-shell layout-${escapeHtml(site.layout)}" style="--site-accent:${escapeHtml(site.accent)}">
          <a class="skip-link" href="#conteudo">Saltar para o conteúdo</a>
          <header class="site-header">
            <div class="site-header__inner">
              <a class="site-brand" href="#inicio" aria-label="${escapeHtml(site.brand)} — início">
                <span class="site-brand__mark" aria-hidden="true">${escapeHtml(site.mark)}</span>
                <span class="site-brand__copy"><b>${escapeHtml(site.brand)}</b><small>${escapeHtml(site.descriptor)}</small></span>
              </a>
              <button class="site-menu-toggle" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="site-navigation"><span></span><span></span></button>
              <nav class="site-nav" id="site-navigation" aria-label="Navegação principal">${nav}</nav>
              <a class="site-header__cta" href="#contacto">${escapeHtml(site.secondary)} <span aria-hidden="true">↗</span></a>
            </div>
          </header>

          <main id="conteudo">
            <section class="site-hero" id="inicio">
              <div class="site-container site-hero__inner">
                <div class="site-hero__copy">
                  <span class="site-eyebrow"><i></i>${escapeHtml(site.eyebrow)}</span>
                  <h1>${escapeHtml(site.headline)}</h1>
                  <p>${escapeHtml(site.lead)}</p>
                  <div class="site-hero__actions">
                    <a class="site-button site-button--primary" href="#servicos">${escapeHtml(site.primary)} <span aria-hidden="true">↗</span></a>
                    <a class="site-button site-button--text" href="#contacto">${escapeHtml(site.secondary)} <span aria-hidden="true">→</span></a>
                  </div>
                  <span class="site-hero__note">Informação e serviços apresentados como exemplo.</span>
                </div>
                <figure class="site-hero__visual">
                  <img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high">
                  <figcaption><i></i>${escapeHtml(site.highlights[0])}</figcaption>
                  <span class="site-hero__index" aria-hidden="true">${escapeHtml(site.mark)} / 01</span>
                </figure>
              </div>
            </section>

            <div class="site-highlights" aria-label="Destaques">
              <div class="site-container site-highlights__inner">${highlights}</div>
            </div>

            <section class="site-section" id="servicos">
              <div class="site-container">
                <div class="site-section__heading">
                  <div><span class="site-eyebrow"><i></i>${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div>
                  <p>${escapeHtml(site.sectionIntro)}</p>
                </div>
                <div class="service-grid">${cards}</div>
              </div>
            </section>

            <section class="site-story" id="sobre">
              <div class="site-container site-story__inner">
                <div class="site-story__mark" aria-hidden="true"><span>${escapeHtml(site.mark)}</span><i></i><i></i><i></i></div>
                <div class="site-story__copy">
                  <span class="site-eyebrow"><i></i>${escapeHtml(site.storyEyebrow)}</span>
                  <h2>${escapeHtml(site.storyTitle)}</h2>
                  <p>${escapeHtml(site.storyCopy)}</p>
                  <a class="site-story__link" href="#contacto">Conheça melhor <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </section>

            <section class="site-contact" id="contacto">
              <div class="site-container site-contact__inner">
                <div class="site-contact__copy">
                  <span class="site-eyebrow"><i></i>FALE CONNOSCO</span>
                  <h2>${escapeHtml(site.contactTitle)}</h2>
                  <p>${escapeHtml(site.contactCopy)}</p>
                  <span class="site-contact__response"><i></i>Uma conversa começa com uma mensagem.</span>
                </div>
                <form class="site-contact__form" id="site-contact-form">
                  <label>O seu nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label>
                  <label>Contacto de resposta<input name="contact" autocomplete="email" required placeholder="E-mail ou telefone"></label>
                  <label>Como podemos ajudar?<textarea name="message" rows="3" required placeholder="Conte-nos brevemente o que procura"></textarea></label>
                  <button class="site-button site-button--primary" type="submit">Enviar mensagem <span aria-hidden="true">↗</span></button>
                  <p class="site-form-status" id="site-form-status" role="status" aria-live="polite"></p>
                </form>
              </div>
            </section>
          </main>

          <footer class="site-footer">
            <div class="site-container site-footer__inner">
              <a class="site-brand site-brand--footer" href="#inicio"><span class="site-brand__mark" aria-hidden="true">${escapeHtml(site.mark)}</span><span class="site-brand__copy"><b>${escapeHtml(site.brand)}</b><small>${escapeHtml(site.descriptor)}</small></span></a>
              <p>© ${new Date().getFullYear()} ${escapeHtml(site.brand)}. Todos os direitos reservados.</p>
              <a href="#inicio" class="site-footer__top">Voltar ao topo ↑</a>
            </div>
            <div class="site-container site-footer__disclaimer">Modelo demonstrativo. Marca, serviços e conteúdo são ilustrativos e devem ser substituídos antes da publicação.</div>
          </footer>
        </div>`

      const menuToggle = root.querySelector('.site-menu-toggle')
      const navigation = root.querySelector('.site-nav')
      menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true'
        menuToggle.setAttribute('aria-expanded', String(!isOpen))
        menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu')
        navigation.classList.toggle('site-nav--open', !isOpen)
      })
      navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false')
        menuToggle.setAttribute('aria-label', 'Abrir menu')
        navigation.classList.remove('site-nav--open')
      }))
      root.querySelector('#site-contact-form').addEventListener('submit', (event) => {
        event.preventDefault()
        root.querySelector('#site-form-status').textContent = 'Esta é uma demonstração. A mensagem não foi enviada.'
        event.currentTarget.reset()
      })
      root.setAttribute('aria-busy', 'false')
    })
    .catch(renderError)
})()
