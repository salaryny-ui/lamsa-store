/* لمسة — متجر الإكسسوارات — منطق الواجهة كاملًا. كل صفحة تحدد نوعها في <body data-page="..."> */

// ================= أدوات عامة =================
const $ = (selector, root = document) => root.querySelector(selector)
const CART_KEY = 'lamsa-cart'
const MAX_QTY = 99

const formatPrice = (value) => `${value.toLocaleString('en-US')} ₪`
const findProduct = (id) => PRODUCTS.find((p) => p.id === Number(id))
const findCategory = (id) => CATEGORIES.find((c) => c.id === id)

function escapeHtml(text) {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

// توحيد الحروف العربية في البحث: أ/إ/آ → ا، ة → ه، ى → ي، وحذف التشكيل
function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[ً-ٟـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim()
}

const ICONS = {
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>',
}

// ================= السلة + LocalStorage =================
// تُحفظ السلة كقائمة [{ id, qty }] فقط، والأسعار تُقرأ دائمًا من بيانات المنتجات
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY)) || []
    // نتجاهل أي عنصر تالف أو منتج لم يعد موجودًا
    return saved
      .filter((item) => findProduct(item.id) && Number.isInteger(item.qty) && item.qty > 0)
      .map((item) => ({ id: item.id, qty: Math.min(item.qty, MAX_QTY) }))
  } catch {
    return []
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart))
  updateCartCount()
}

function addToCart(id, qty = 1) {
  const cart = loadCart()
  const item = cart.find((i) => i.id === id)
  if (item) item.qty = Math.min(item.qty + qty, MAX_QTY)
  else cart.push({ id, qty: Math.min(qty, MAX_QTY) })
  saveCart(cart)
  toast(`تمت إضافة «${findProduct(id).name}» إلى السلة`, { href: 'cart.html', label: 'عرض السلة' })
}

function setQty(id, qty) {
  const cart = loadCart()
  const item = cart.find((i) => i.id === id)
  if (!item) return
  item.qty = Math.max(1, Math.min(qty, MAX_QTY))
  saveCart(cart)
}

function removeFromCart(id) {
  saveCart(loadCart().filter((i) => i.id !== id))
}

function cartTotals(cart) {
  return cart.reduce(
    (sum, item) => {
      sum.count += item.qty
      sum.total += item.qty * findProduct(item.id).price
      return sum
    },
    { count: 0, total: 0 },
  )
}

function updateCartCount() {
  const badge = $('[data-cart-count]')
  if (!badge) return
  const { count } = cartTotals(loadCart())
  badge.textContent = count > 99 ? '99+' : count
  badge.hidden = count === 0
  $('[data-cart-link]').setAttribute('aria-label', `سلة التسوق: ${count} قطعة`)
}

// ================= رسائل التنبيه =================
function toast(message, link) {
  let box = $('.toasts')
  if (!box) {
    box = document.createElement('div')
    box.className = 'toasts'
    box.setAttribute('role', 'status')
    box.setAttribute('aria-live', 'polite')
    document.body.append(box)
  }
  const el = document.createElement('div')
  el.className = 'toast'
  el.textContent = message
  if (link) {
    const a = document.createElement('a')
    a.href = link.href
    a.textContent = link.label
    el.append(a)
  }
  box.append(el)
  setTimeout(() => {
    el.classList.add('leaving')
    setTimeout(() => el.remove(), 200)
  }, 3200)
}

// ================= الرأس والتذييل (مشتركان بين كل الصفحات) =================
const NAV = [
  { href: 'index.html', label: 'الرئيسية', page: 'home' },
  { href: 'products.html', label: 'المنتجات', page: 'products' },
  { href: 'cart.html', label: 'سلة التسوق', page: 'cart' },
  { href: 'contact.html', label: 'تواصل معنا', page: 'contact' },
]

function renderLayout(page) {
  const activePage = page === 'product' ? 'products' : page
  const links = NAV.map(
    (l) => `<li><a href="${l.href}"${l.page === activePage ? ' aria-current="page"' : ''}>${l.label}</a></li>`,
  ).join('')

  $('[data-header]').outerHTML = `
    <a href="#main" class="skip-link">تخطَّ إلى المحتوى</a>
    <header class="site-header">
      <div class="container header-row">
        <a href="index.html" class="brand">
          <img src="images/logo.svg" alt="" width="64" height="64">
          <span><span class="brand-name">لمسة</span><span class="brand-tag">إكسسوارات وساعات ونظارات</span></span>
        </a>
        <nav class="nav" id="main-nav" aria-label="القائمة الرئيسية"><ul>${links}</ul></nav>
        <div class="header-actions">
          <a href="cart.html" class="icon-btn" data-cart-link>${ICONS.cart}<span class="cart-count" data-cart-count hidden></span></a>
          <button type="button" class="icon-btn menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="فتح القائمة">${ICONS.menu}</button>
        </div>
      </div>
    </header>`

  $('[data-footer]').outerHTML = `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-about">
          <img src="images/logo.svg" alt="" width="64" height="64" loading="lazy">
          <p>لمسة: منصة إكسسوارات مختارة بعناية — قلائد وأساور وخواتم وساعات ونظارات بجودة مضمونة وتوصيل سريع.</p>
        </div>
        <div><h3>روابط سريعة</h3><ul>${links}</ul></div>
        <div><h3>التصنيفات</h3><ul>${CATEGORIES.slice(0, 4).map((c) => `<li><a href="products.html?cat=${c.id}">${c.name}</a></li>`).join('')}</ul></div>
        <div><h3>تواصل معنا</h3><ul>
          <li><a href="tel:+970599000000" dir="ltr">+970 599 000 000</a></li>
          <li><a href="mailto:hello@lamsa.store">hello@lamsa.store</a></li>
          <li>غزة — فلسطين</li>
        </ul></div>
      </div>
      <p class="footer-copy">© ${new Date().getFullYear()} لمسة للإكسسوارات. جميع الحقوق محفوظة.</p>
    </footer>`

  const menuBtn = $('.menu-btn')
  menuBtn.addEventListener('click', () => {
    const open = $('#main-nav').classList.toggle('open')
    menuBtn.setAttribute('aria-expanded', open)
    menuBtn.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة')
  })
  updateCartCount()
}

// ================= مكوّنات قابلة لإعادة الاستخدام =================
// صورة المنتج، وإن لم توجد صورة: نقش فاتح + التصنيف بالذهبي + الاسم بالأخضر
function productThumb(p, eager = false) {
  if (p.image) return `<img class="thumb thumb-img" src="${p.image}" alt="${p.name}" width="800" height="600"${eager ? "" : " loading=\"lazy\""}>`
  return `<span class="thumb pattern-light" aria-hidden="true">
    <span class="thumb-kicker">${findCategory(p.category).name}</span>
    <span class="thumb-title">${p.name}</span>
  </span>`
}

function productCard(p) {
  return `<article class="card">
    <a href="product.html?id=${p.id}" class="card-media" tabindex="-1" aria-hidden="true">
      ${productThumb(p)}
      ${p.badge ? `<span class="chip chip-badge">${p.badge}</span>` : ''}
    </a>
    <div class="card-body">
      <h3><a href="product.html?id=${p.id}" class="card-title">${p.name}</a></h3>
      <div class="card-foot">
        <span class="price">${formatPrice(p.price)}</span>
        <button type="button" class="btn btn-primary" data-add="${p.id}" aria-label="أضف ${p.name} إلى السلة">${ICONS.cart}أضف</button>
      </div>
    </div>
  </article>`
}

// يربط أزرار «أضف» داخل حاوية مرة واحدة (تفويض الأحداث) فلا نعيد الربط عند كل رسم
function bindAddButtons(container) {
  container.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add]')
    if (btn) addToCart(Number(btn.dataset.add))
  })
}

function emptyState({ title, text, action }) {
  return `<div class="empty">
    <span class="empty-icon pattern-light" aria-hidden="true">${ICONS.cart}</span>
    <h2>${title}</h2>
    <p>${text}</p>
    ${action ? `<a href="${action.href}" class="btn btn-primary">${action.label}</a>` : ''}
  </div>`
}

// ================= الصفحات =================
function initHome() {
  $('[data-categories]').innerHTML = CATEGORIES.map((c) => {
    const count = PRODUCTS.filter((p) => p.category === c.id).length
    return `<a href="products.html?cat=${c.id}" class="cat-card">
      <span class="cat-icon" aria-hidden="true">${count}</span>
      <strong>${c.name}</strong><span>${c.note}</span>
    </a>`
  }).join('')

  const featured = $('[data-featured]')
  featured.innerHTML = PRODUCTS.filter((p) => p.badge).slice(0, 8).map(productCard).join('')
  bindAddButtons(featured)
}

function initProducts() {
  const params = new URLSearchParams(location.search)
  const state = {
    q: params.get('q') || '',
    cat: findCategory(params.get('cat')) ? params.get('cat') : 'all',
  }
  const grid = $('[data-grid]')
  const input = $('[data-search]')
  const filters = $('[data-filters]')
  input.value = state.q

  filters.innerHTML = [{ id: 'all', name: 'الكل' }, ...CATEGORIES]
    .map((c) => `<button type="button" class="filter" data-cat="${c.id}">${c.name}</button>`)
    .join('')

  function render() {
    const q = normalize(state.q)
    const list = PRODUCTS.filter(
      (p) => (state.cat === 'all' || p.category === state.cat) && normalize(p.name).includes(q),
    )

    filters.querySelectorAll('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === state.cat))
    $('[data-count]').textContent = `${list.length} منتج`
    grid.classList.toggle('grid', list.length > 0)
    grid.innerHTML = list.length
      ? list.map(productCard).join('')
      : emptyState({
          title: 'لا توجد نتائج',
          text: `لم نجد منتجات تطابق «${escapeHtml(state.q.trim())}»${state.cat !== 'all' ? ` في تصنيف ${findCategory(state.cat).name}` : ''}. جرّب كلمة أخرى أو تصنيفًا مختلفًا.`,
        })

    // نحفظ البحث والتصنيف في الرابط حتى يبقيا بعد التحديث أو المشاركة
    const url = new URLSearchParams()
    if (state.q.trim()) url.set('q', state.q.trim())
    if (state.cat !== 'all') url.set('cat', state.cat)
    history.replaceState(null, '', url.toString() ? `?${url}` : location.pathname)
  }

  input.addEventListener('input', () => { state.q = input.value; render() })
  $('[data-search-form]').addEventListener('submit', (e) => e.preventDefault())
  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]')
    if (!btn) return
    state.cat = btn.dataset.cat
    render()
  })
  bindAddButtons(grid)
  render()
}

function initProduct() {
  const p = findProduct(new URLSearchParams(location.search).get('id'))
  const root = $('[data-product]')
  if (!p) {
    document.title = 'المنتج غير موجود | لمسة'
    root.innerHTML = emptyState({
      title: 'المنتج غير موجود',
      text: 'ربما حُذف هذا المنتج أو أن الرابط غير صحيح.',
      action: { href: 'products.html', label: 'تصفّح المنتجات' },
    })
    $('[data-related-section]').remove()
    return
  }

  const cat = findCategory(p.category)
  document.title = `${p.name} | لمسة`
  $('[data-crumb-current]').textContent = p.name
  $('[data-title]').textContent = p.name

  let qty = 1
  root.innerHTML = `<div class="detail">
    <div class="detail-media">${productThumb(p, true)}</div>
    <div class="stack">
      <a href="products.html?cat=${cat.id}" class="kicker">${cat.name}</a>
      <h2>${p.name}</h2>
      <p class="price">${formatPrice(p.price)}</p>
      <p class="detail-desc">${p.description}</p>
      <ul class="specs">
        <li><span>الضمان</span><strong>${p.warranty}</strong></li>
        <li><span>الخامة</span><strong>${p.material}</strong></li>
        <li><span>التصنيف</span><strong>${cat.name}</strong></li>
      </ul>
      <div class="buy-row">
        <div class="qty" role="group" aria-label="الكمية">
          <button type="button" data-step="1" aria-label="زيادة الكمية">+</button>
          <output data-qty aria-live="polite">1</output>
          <button type="button" data-step="-1" aria-label="تقليل الكمية" disabled>−</button>
        </div>
        <button type="button" class="btn btn-primary" data-buy>${ICONS.cart}أضف إلى السلة</button>
      </div>
      <a href="products.html" class="link-more">العودة إلى المنتجات ${ICONS.arrow}</a>
    </div>
  </div>`

  root.addEventListener('click', (e) => {
    const step = e.target.closest('[data-step]')
    if (step) {
      qty = Math.max(1, Math.min(qty + Number(step.dataset.step), MAX_QTY))
      $('[data-qty]').textContent = qty
      $('[data-step="-1"]').disabled = qty === 1
      $('[data-step="1"]').disabled = qty === MAX_QTY
    }
    if (e.target.closest('[data-buy]')) addToCart(p.id, qty)
  })

  const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id)
  const fallback = PRODUCTS.filter((x) => x.category !== p.category && x.badge)
  const relatedGrid = $('[data-related]')
  relatedGrid.innerHTML = [...related, ...fallback].slice(0, 4).map(productCard).join('')
  bindAddButtons(relatedGrid)
}

function initCart() {
  const root = $('[data-cart]')

  function render() {
    const cart = loadCart()
    if (!cart.length) {
      root.innerHTML = emptyState({
        title: 'سلة التسوق فارغة',
        text: 'لم تضف أي منتج بعد. تصفّح الإكسسوارات وأضف ما يعجبك.',
        action: { href: 'products.html', label: 'تسوّق الآن' },
      })
      return
    }

    const { count, total } = cartTotals(cart)
    root.innerHTML = `<div class="cart-layout">
      <ul class="cart-list">${cart.map(({ id, qty }) => {
        const p = findProduct(id)
        return `<li class="cart-item">
          <a href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true">${productThumb(p)}</a>
          <div class="cart-item-info">
            <div class="cart-item-top">
              <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
              <button type="button" class="btn btn-text" data-remove="${p.id}" aria-label="حذف ${p.name} من السلة">${ICONS.trash}حذف</button>
            </div>
            <span class="unit-price">سعر القطعة: ${formatPrice(p.price)}</span>
            <div class="cart-item-bottom">
              <div class="qty" role="group" aria-label="كمية ${p.name}">
                <button type="button" data-inc="${p.id}" aria-label="زيادة الكمية"${qty >= MAX_QTY ? ' disabled' : ''}>+</button>
                <output>${qty}</output>
                <button type="button" data-dec="${p.id}" aria-label="تقليل الكمية"${qty <= 1 ? ' disabled' : ''}>−</button>
              </div>
              <span class="line-total">${formatPrice(p.price * qty)}</span>
            </div>
          </div>
        </li>`
      }).join('')}</ul>
      <aside class="summary" aria-labelledby="summary-title">
        <h2 id="summary-title">ملخص الطلب</h2>
        <dl>
          <div><dt>عدد القطع</dt><dd>${count}</dd></div>
          <div><dt>الشحن</dt><dd>مجاني</dd></div>
          <div class="total"><dt>الإجمالي</dt><dd>${formatPrice(total)}</dd></div>
        </dl>
        <button type="button" class="btn btn-primary" data-checkout>إتمام الطلب</button>
        <button type="button" class="btn btn-text" data-clear style="width:100%;margin-top:.5rem">إفراغ السلة</button>
        <p class="note">الأسعار بالشيكل وتشمل الضريبة.</p>
      </aside>
    </div>`
  }

  // الحدث مربوط بالحاوية مرة واحدة، والرسم يتجدد بعد كل تغيير
  root.addEventListener('click', (e) => {
    const t = e.target.closest('button')
    if (!t) return
    const qtyOf = (id) => loadCart().find((i) => i.id === id)?.qty ?? 1
    if (t.dataset.inc) setQty(Number(t.dataset.inc), qtyOf(Number(t.dataset.inc)) + 1)
    else if (t.dataset.dec) setQty(Number(t.dataset.dec), qtyOf(Number(t.dataset.dec)) - 1)
    else if (t.dataset.remove) {
      const name = findProduct(t.dataset.remove).name
      removeFromCart(Number(t.dataset.remove))
      toast(`تم حذف «${name}» من السلة`)
    } else if ('clear' in t.dataset) {
      if (!confirm('هل تريد إفراغ السلة بالكامل؟')) return
      saveCart([])
      toast('تم إفراغ السلة')
    } else if ('checkout' in t.dataset) {
      toast('هذه نسخة تجريبية من المتجر — سيتم تفعيل الدفع لاحقًا')
      return
    } else return
    render()
  })

  // مزامنة السلة إن عُدّلت من تبويب آخر
  window.addEventListener('storage', (e) => { if (e.key === CART_KEY) render() })
  render()
}

function initContact() {
  const form = $('[data-contact]')
  const rules = {
    name: (v) => (v.trim().length >= 3 ? '' : 'اكتب اسمك (3 أحرف على الأقل)'),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'اكتب بريدًا إلكترونيًا صحيحًا'),
    subject: (v) => (v ? '' : 'اختر موضوع الرسالة'),
    message: (v) => (v.trim().length >= 10 ? '' : 'اكتب رسالتك (10 أحرف على الأقل)'),
  }

  function check(field) {
    const error = rules[field.name](field.value)
    field.setAttribute('aria-invalid', Boolean(error))
    $(`#${field.name}-error`).textContent = error
    return !error
  }

  form.addEventListener('blur', (e) => { if (rules[e.target.name]) check(e.target) }, true)
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const fields = Object.keys(rules).map((name) => form.elements[name])
    const valid = fields.map(check).every(Boolean)
    if (!valid) {
      fields.find((f) => f.getAttribute('aria-invalid') === 'true').focus()
      return
    }
    const name = form.elements.name.value.trim()
    form.reset()
    fields.forEach((f) => f.removeAttribute('aria-invalid'))
    const done = $('[data-success]')
    done.textContent = `شكرًا ${name}، وصلتنا رسالتك وسنرد عليك خلال يومي عمل.`
    done.hidden = false
    toast('تم إرسال رسالتك بنجاح')
  })
}

// ================= التشغيل =================
const PAGES = { home: initHome, products: initProducts, product: initProduct, cart: initCart, contact: initContact }
const page = document.body.dataset.page
renderLayout(page)
PAGES[page]?.()
window.addEventListener('storage', (e) => { if (e.key === CART_KEY) updateCartCount() })
