const root = typeof document !== 'undefined' ? document.getElementById('site-root') : null
const siteId = typeof document !== 'undefined' ? document.body?.dataset.site ?? '' : ''

const ACCENT_PATTERN = /^#[0-9a-fA-F]{3,8}$/

export const safeAccent = (value) => (ACCENT_PATTERN.test(String(value ?? '')) ? String(value) : '#168bff')

export { root, siteId }

export const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
})[character])

export const updateMetadata = (site) => {
  document.title = `${site.brand} — ${site.descriptor}`
  const description = document.querySelector('meta[name="description"]')
  if (description) description.content = site.lead
  const themeColor = document.querySelector('meta[name="theme-color"]')
  if (themeColor) themeColor.content = safeAccent(site.accent)
}

export const header = (site, className = '') => {
  const links = site.nav.map(([label, target]) => `<a href="#${escapeHtml(target)}">${escapeHtml(label)}</a>`).join('')
  return `
    <a class="skip-link" href="#conteudo">Saltar para o conteúdo</a>
    <header class="site-header unique-header ${className}">
      <div class="site-header__inner">
        <a class="site-brand" href="#inicio">
          <span class="site-brand__mark" aria-hidden="true">${escapeHtml(site.mark)}</span>
          <span class="site-brand__copy"><b>${escapeHtml(site.brand)}</b><small>${escapeHtml(site.descriptor)}</small></span>
        </a>
        <button class="site-menu-toggle" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="site-navigation"><span></span><span></span></button>
        <nav class="site-nav" id="site-navigation" aria-label="Navegação principal">${links}</nav>
        <a class="site-header__cta" href="#contacto">${escapeHtml(site.secondary)} <span aria-hidden="true">↗</span></a>
      </div>
    </header>`
}

export const footer = (site, className = '') => `
  <footer class="site-footer unique-footer ${className}">
    <div class="site-container site-footer__inner">
      <a class="site-brand site-brand--footer" href="#inicio"><span class="site-brand__mark" aria-hidden="true">${escapeHtml(site.mark)}</span><span class="site-brand__copy"><b>${escapeHtml(site.brand)}</b><small>${escapeHtml(site.descriptor)}</small></span></a>
      <p>© ${new Date().getFullYear()} ${escapeHtml(site.brand)}. Todos os direitos reservados.</p>
      <a href="#inicio" class="site-footer__top">Voltar ao topo ↑</a>
    </div>
    <div class="site-container site-footer__disclaimer">Modelo demonstrativo. Marcas, serviços, preços e contactos são ilustrativos e devem ser confirmados antes da publicação.</div>
  </footer>`

export const mountSite = (site, pageClass, main, headerClass = '', footerClass = '') => {
  if (!root) return
  updateMetadata(site)
  root.innerHTML = `
    <div class="site-shell ${pageClass}" style="--site-accent:${safeAccent(site.accent)}">
      ${header(site, headerClass)}
      <main id="conteudo">${main}</main>
      ${footer(site, footerClass)}
    </div>`
  bindNavigation()
  root.setAttribute('aria-busy', 'false')
}

export const bindNavigation = () => {
  const menuToggle = root?.querySelector('.site-menu-toggle')
  const navigation = root?.querySelector('.site-nav')
  if (!menuToggle || !navigation) return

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
}

export const bindTabs = (buttonSelector, panelSelector, buttonKey, panelKey) => {
  const buttons = [...(root?.querySelectorAll(buttonSelector) ?? [])]
  const panels = [...(root?.querySelectorAll(panelSelector) ?? [])]
  if (!buttons.length || !panels.length) return

  const activate = (button) => {
    const selected = button.dataset[buttonKey]
    buttons.forEach((item) => {
      const active = item === button
      item.classList.toggle('is-active', active)
      item.setAttribute('aria-selected', String(active))
      item.tabIndex = active ? 0 : -1
    })
    panels.forEach((panel) => { panel.hidden = panel.dataset[panelKey] !== selected })
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => activate(button))
    button.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
      event.preventDefault()
      const nextIndex = event.key === 'Home' ? 0
        : event.key === 'End' ? buttons.length - 1
          : (index + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length
      buttons[nextIndex].focus()
      activate(buttons[nextIndex])
    })
  })
}

export const localDate = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const formatKz = (amount) => `${new Intl.NumberFormat('pt-AO', { maximumFractionDigits: 0 }).format(Number(amount) || 0)} Kz`

export const bindDemoForm = (form, status, message) => {
  if (!form || !status) return
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    status.textContent = typeof message === 'function' ? message(form) : message
  })
}

export const renderError = () => {
  if (!root) return
  root.innerHTML = '<main class="site-error"><h1>Este modelo não está disponível.</h1><p>Verifique o endereço e tente novamente.</p></main>'
  root.setAttribute('aria-busy', 'false')
}
