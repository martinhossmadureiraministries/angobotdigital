import * as runtime from '../site-runtime.js'
const { root, escapeHtml, mountSite, formatKz, bindDemoForm } = runtime

const renderShop = (site) => {
    const categoryButtons = site.shopCategories.map((category, index) => `<button type="button" class="shop-filter${index === 0 ? ' is-active' : ''}" data-shop-filter="${escapeHtml(category)}" aria-pressed="${index === 0}">${escapeHtml(category)}</button>`).join('')
    const products = site.products.map((product) => `
      <article class="shop-product" data-product-card="${escapeHtml(product.id)}" data-product-category="${escapeHtml(product.category)}"><div class="shop-product__art shop-product__art--${escapeHtml(product.visual)} shop-product__art--${escapeHtml(product.tone)}" aria-hidden="true"><span>${escapeHtml(product.badge)}</span><i></i><b>${escapeHtml(site.mark)}</b></div><div class="shop-product__meta"><span>${escapeHtml(product.category)}</span><span>${escapeHtml(product.badge)}</span></div><h3>${escapeHtml(product.name)}</h3><p>${escapeHtml(product.description)}</p><div class="shop-product__buy"><b>${formatKz(product.priceKz)}</b><button type="button" data-shop-add="${escapeHtml(product.id)}" aria-label="Adicionar ${escapeHtml(product.name)} ao cesto">Adicionar <span aria-hidden="true">+</span></button></div></article>`).join('')
    const cartDialogItems = site.products.map((product) => `<option value="${escapeHtml(product.id)}">${escapeHtml(product.name)}</option>`).join('')

    const main = `
      <section class="shop-hero" id="inicio"><div class="site-container shop-hero__inner"><div class="shop-hero__copy"><span class="shop-kicker">${escapeHtml(site.eyebrow)}</span><h1>${escapeHtml(site.headline)}</h1><p>${escapeHtml(site.lead)}</p><div class="shop-hero__actions"><a class="shop-button" href="#servicos">${escapeHtml(site.primary)} <span>↘</span></a><button type="button" class="shop-cart-open" id="shop-cart-open">Cesto <span id="shop-cart-count">0</span></button></div><small>Peças, valores e disponibilidade a confirmar com a loja.</small></div><figure class="shop-hero__image"><img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.imageAlt)}" fetchpriority="high"><figcaption>CASA KALU · OBJECTOS COM INTENÇÃO</figcaption></figure><span class="shop-hero__seal">CASA<br>KALU<br>AO</span></div></section>
      <section class="shop-catalogue" id="servicos"><div class="site-container"><div class="shop-catalogue__heading"><div><span class="shop-kicker">${escapeHtml(site.sectionEyebrow)}</span><h2>${escapeHtml(site.sectionTitle)}</h2></div><p>${escapeHtml(site.sectionIntro)}</p></div><div class="shop-tools"><div class="shop-filters" role="group" aria-label="Filtrar produtos">${categoryButtons}</div><button type="button" class="shop-cart-open shop-cart-open--small" data-open-cart>Ver cesto <span class="shop-cart-count-inline">0</span></button></div><div class="shop-product-grid">${products}</div><p id="shop-announcement" class="shop-announcement" role="status" aria-live="polite"></p><small class="shop-demo-note">${escapeHtml(site.shopNote)}</small></div></section>
      <section class="shop-story" id="sobre"><div class="site-container shop-story__inner"><span class="shop-story__stamp">CK<br>OBJECTOS<br>ESCOLHIDOS</span><div><span class="shop-kicker">${escapeHtml(site.storyEyebrow)}</span><h2>${escapeHtml(site.storyTitle)}</h2><p>${escapeHtml(site.storyCopy)}</p></div><div class="shop-story__notes"><span>Selecção com intenção</span><span>Peças para usar todos os dias</span><span>Informação clara antes de comprar</span></div></div></section>
      <section class="shop-contact" id="contacto"><div class="site-container shop-contact__inner"><div><span class="shop-kicker">PRECISA DE AJUDA?</span><h2>${escapeHtml(site.contactTitle)}</h2><p>${escapeHtml(site.contactCopy)}</p><small>Nenhuma encomenda ou pagamento é processado nesta demonstração.</small></div><form id="shop-question-form"><label>O seu nome<input name="name" autocomplete="name" required placeholder="Como se chama?"></label><label>Contacto de resposta<input name="contact" autocomplete="email" required placeholder="E-mail ou telefone"></label><label>Artigo ou categoria<select name="product"><option value="general">Pergunta geral</option>${cartDialogItems}</select></label><label>A sua questão<textarea name="message" rows="3" required placeholder="Escreva uma breve mensagem"></textarea></label><button type="submit">Preparar pergunta <span>↗</span></button><p id="shop-question-status" role="status" aria-live="polite"></p></form></div></section>
      <dialog class="shop-cart" id="shop-cart" aria-labelledby="shop-cart-title"><div class="shop-cart__header"><div><span class="shop-kicker">CASA KALU</span><h2 id="shop-cart-title">O seu cesto</h2></div><button type="button" class="shop-cart__close" aria-label="Fechar cesto" data-close-cart>×</button></div><div class="shop-cart__items" id="shop-cart-items"></div><div class="shop-cart__total"><span>Total ilustrativo</span><b id="shop-cart-total">0 Kz</b></div><p class="shop-cart__note">Valores e disponibilidade a confirmar. Este cesto existe apenas enquanto a página está aberta.</p><p id="shop-cart-status" role="status" aria-live="polite"></p><div class="shop-cart__actions"><button type="button" data-clear-cart>Limpar cesto</button><button type="button" data-demo-checkout>Simular encomenda</button></div></dialog>`

    mountSite(site, 'site-shop', main, 'shop-header', 'shop-footer')
    const cart = new Map()
    const productById = new Map(site.products.map((product) => [product.id, product]))
    const cartDialog = root.querySelector('#shop-cart')
    const cartItems = root.querySelector('#shop-cart-items')
    const updateCart = () => {
      const rows = [...cart.entries()].map(([id, quantity]) => {
        const product = productById.get(id)
        return `<article class="shop-cart-item" data-cart-item="${escapeHtml(id)}"><div><h3>${escapeHtml(product.name)}</h3><span>${quantity} × ${formatKz(product.priceKz)}</span></div><b>${formatKz(product.priceKz * quantity)}</b><div class="shop-cart-item__controls"><button type="button" data-cart-minus="${escapeHtml(id)}" aria-label="Diminuir ${escapeHtml(product.name)}">−</button><span>${quantity}</span><button type="button" data-cart-plus="${escapeHtml(id)}" aria-label="Aumentar ${escapeHtml(product.name)}">+</button><button type="button" data-cart-remove="${escapeHtml(id)}">Remover</button></div></article>`
      }).join('')
      const totalQuantity = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0)
      const totalPrice = [...cart.entries()].reduce((sum, [id, quantity]) => sum + productById.get(id).priceKz * quantity, 0)
      cartItems.innerHTML = rows || '<p class="shop-cart__empty">O cesto está vazio. Escolha uma peça para começar.</p>'
      root.querySelector('#shop-cart-count').textContent = String(totalQuantity)
      root.querySelector('.shop-cart-count-inline').textContent = String(totalQuantity)
      root.querySelector('#shop-cart-total').textContent = formatKz(totalPrice)
    }
    root.querySelectorAll('[data-shop-add]').forEach((button) => button.addEventListener('click', () => {
      const id = button.dataset.shopAdd
      cart.set(id, (cart.get(id) || 0) + 1)
      updateCart()
      root.querySelector('#shop-announcement').textContent = `${productById.get(id).name} adicionado ao cesto demonstrativo.`
    }))
    root.querySelectorAll('.shop-filter').forEach((button) => button.addEventListener('click', () => {
      const category = button.dataset.shopFilter
      root.querySelectorAll('.shop-filter').forEach((item) => {
        const active = item === button
        item.classList.toggle('is-active', active)
        item.setAttribute('aria-pressed', String(active))
      })
      root.querySelectorAll('[data-product-card]').forEach((card) => { card.hidden = category !== 'Todos' && card.dataset.productCategory !== category })
    }))
    root.querySelectorAll('.shop-cart-open').forEach((button) => button.addEventListener('click', () => cartDialog.showModal()))
    root.querySelector('[data-close-cart]').addEventListener('click', () => cartDialog.close())
    cartItems.addEventListener('click', (event) => {
      const button = event.target.closest('button')
      if (!button) return
      if (button.dataset.cartPlus) cart.set(button.dataset.cartPlus, (cart.get(button.dataset.cartPlus) || 0) + 1)
      if (button.dataset.cartMinus) {
        const next = (cart.get(button.dataset.cartMinus) || 0) - 1
        if (next > 0) cart.set(button.dataset.cartMinus, next)
        else cart.delete(button.dataset.cartMinus)
      }
      if (button.dataset.cartRemove) cart.delete(button.dataset.cartRemove)
      updateCart()
    })
    root.querySelector('[data-clear-cart]').addEventListener('click', () => {
      cart.clear()
      updateCart()
      root.querySelector('#shop-cart-status').textContent = 'Cesto demonstrativo limpo.'
    })
    root.querySelector('[data-demo-checkout]').addEventListener('click', () => {
      const status = root.querySelector('#shop-cart-status')
      status.textContent = cart.size ? 'Simulação concluída. Nenhum pedido foi enviado, guardado ou pago.' : 'Adicione uma peça ao cesto antes de testar esta demonstração.'
    })
    updateCart()
    bindDemoForm(root.querySelector('#shop-question-form'), root.querySelector('#shop-question-status'), (form) => {
      const product = productById.get(new FormData(form).get('product'))
      return `Pergunta de demonstração preparada${product ? ` sobre ${escapeHtml(product.name)}` : ''}. Nada foi enviado ou guardado.`
    })
  }

export const render = (site) => {
  renderShop(site)
  runtime.revealOnScroll([".shop-product",".shop-story__notes span"], { stagger: 54 })
}
