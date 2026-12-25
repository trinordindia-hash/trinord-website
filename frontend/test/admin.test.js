import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { setTimeout as delay } from 'node:timers/promises'
import { JSDOM } from 'jsdom'
import { createServer } from 'vite'
import { createElement } from 'react'

const area = { _id: '101', name: { en: 'Cameras' }, slug: 'cameras', active: true }
const product = { _id: '102', name: { en: 'Door phone' }, category: 'cameras', active: true, featured: true }
const photo = { _id: '103', title: { en: 'Showroom' }, imageUrl: '/assets/example.png', category: 'Store', active: true }
const enquiry = { _id: '104', name: 'Test Customer', phone: '1234567890', message: 'Question about a camera', subject: 'Camera quote', createdAt: '2026-01-01', isRead: false }
const settings = { email: 'store@example.test', companyIntroduction: { en: 'Example introduction' } }
const records = { 'business-areas': [area], products: [product], gallery: [photo], 'hero-banners': [], settings }
let root, server, dom
const find = selector => document.querySelector(selector)
async function until(condition) {
  for (let i = 0; i < 150; i++) {
    if (condition()) return
    await delay(20)
  }
  assert.fail('Unexpected page state at ' + window.location.href + ': ' + document.body.textContent.slice(0, 400))
}

function change(element, value) {
  const descriptor = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(element), 'value')
  descriptor.set.call(element, value)
  element.dispatchEvent(new window.Event('input', { bubbles: true }))
}

before(async () => {
  dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost/admin', pretendToBeVisual: true })
  const { window } = dom
  for (const key of ['window', 'navigator', 'document', 'localStorage', 'HTMLElement', 'Element', 'SVGElement', 'MutationObserver', 'requestAnimationFrame', 'cancelAnimationFrame', 'getComputedStyle', 'FormData']) {
    Object.defineProperty(globalThis, key, { value: window[key], configurable: true })
  }
  window.scrollTo = () => {}
  window.matchMedia = () => ({ matches: true, addEventListener() {}, removeEventListener() {} })
  globalThis.IntersectionObserver = window.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} }
  window.HTMLDialogElement.prototype.showModal = function () { this.open = true }
  window.HTMLDialogElement.prototype.close = function () { this.open = false }
  localStorage.setItem('trinord-admin-token', 'fixture')
  globalThis.fetch = async (url, options) => {
    const path = new URL(url, window.location.href).pathname
    if (path.endsWith('/enquiries') && options.method === 'POST') {
      assert.equal(JSON.parse(options.body).subject, 'Product availability')
      return Response.json({ id: '106' }, { status: 201 })
    }
    if (!path.includes('/public/')) assert.equal(options.headers.get('Authorization'), 'Bearer fixture')
    const body = options.body && JSON.parse(options.body)
    if (path.endsWith('/enquiries/104/read')) return Response.json(Object.assign(enquiry, body))
    if (path.endsWith('/enquiries/104')) return Response.json(enquiry)
    if (path.endsWith('/enquiries')) return Response.json({ items: [enquiry], total: 1, count: 1, unread: Number(!enquiry.isRead) })
    const key = path.split('/').pop()
    if (key === 'hero-banners' && options.method === 'POST') {
      const created = { ...body, _id: 'banner-1', createdAt: new Date().toISOString() }
      records[key].push(created)
      return Response.json(created, { status: 201 })
    }
    if (key === 'banner-1' && options.method === 'PUT') return Response.json(Object.assign(records['hero-banners'][0], body))
    if (key === 'settings' && body) Object.assign(settings, body)
    if (key === 'products' && body) {
      const created = { ...body, _id: '105' }
      records.products.unshift(created)
      return Response.json(created, { status: 201 })
    }
    assert.ok(records[key], path)
    return Response.json(records[key])
  }
  server = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false }, oxc: { jsx: { runtime: 'automatic' } }, optimizeDeps: { noDiscovery: true } })
  const { createRoot } = await import('react-dom/client')
  const { BrowserRouter } = await import('react-router-dom')
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  root = createRoot(find('#root'))
  root.render(createElement(BrowserRouter, null, createElement(App)))
})

after(async () => {
  root?.unmount()
  await server?.close()
  dom?.window.close()
})

async function visit(section, heading) {
  find('.adm-sidebar nav a[href="/admin#' + section + '"]').click()
  await until(() => find('h1')?.textContent === heading)
}

test('all admin links render their views and the editors load existing content', async () => {
  await until(() => find('h1')?.textContent === 'Dashboard')
  assert.equal(document.querySelectorAll('.adm-stat').length, 4)
  assert.equal(document.querySelectorAll('.adm-sidebar nav a').length, 8)
  await visit('company', 'Company Content')
  const intro = find('[aria-label="Company introduction in English"]')
  assert.equal(intro.value, 'Example introduction')
  change(intro, 'Saved introduction')
  await until(() => !find('button[type=submit]').disabled)
  find('button[type=submit]').click()
  await until(() => settings.companyIntroduction.en === 'Saved introduction')
  await visit('business', 'Business Areas')
  find('[aria-label="Edit Cameras"]').click()
  await until(() => find('dialog[open]'))
  assert.equal(find('[aria-label="Name in English"]').value, 'Cameras')
  find('[aria-label=Close]').click()
  await visit('products', 'Featured Products')
  find('a[href="/admin#products/new"]').click()
  await until(() => find('dialog[open]'))
  change(find('[aria-label="Name in English"]'), 'New product')
  change(find('input[list=adm-categories]'), 'hardware')
  await until(() => find('input[list=adm-categories]').value === 'hardware')
  find('dialog button[type=submit]').click()
  await until(() => !find('dialog') && document.body.textContent.includes('New product'))
  await visit('gallery', 'Gallery')
  assert.ok(document.body.textContent.includes('Showroom'))
  await visit('settings', 'Contact Settings')
  assert.equal(find('input[type=email]').value, 'store@example.test')
  assert.equal(find('.adm-contact-group a.adm-link').href, 'https://maps.app.goo.gl/3pJpo39yw4DkQbCW7')
  await visit('enquiries', 'Enquiries')
  await until(() => find('a.adm-inbox-row'))
  find('a.adm-inbox-row').click()
  await until(() => find('.adm-message'))
  assert.ok(find('.adm-message').textContent.includes(enquiry.message))
  find('dialog button.primary').click()
  await until(() => enquiry.isRead && !find('dialog'))
})

test('create, preview, hide and edit a homepage offer without changing the gallery', async () => {
  await visit('banners', 'Hero Banners')
  assert.ok(document.body.textContent.includes('Homepage slideshow is live'))
  find('a[href="/admin#banners/new"]').click()
  await until(() => find('.adm-banner-editor'))
  const kind = find('.adm-banner-editor select')
  kind.value = 'offer'
  kind.dispatchEvent(new window.Event('change', { bubbles: true }))
  change(find('[aria-label="Image URL"]'), '/assets/offer.jpg')
  change(find('[aria-label="Headline in English"]'), 'Summer deal')
  change(find('[aria-label="Headline in Marathi"]'), 'खास सवलत')
  change(find('input[placeholder^="#contact"]'), '/products')
  await until(() => find('[aria-label="Button text in English"]'))
  change(find('[aria-label="Button text in English"]'), 'Shop now')
  find('.adm-language button:last-child').click()
  await until(() => find('.adm-banner-preview .tr-banner-title')?.textContent === 'खास सवलत')
  const [start, end] = document.querySelectorAll('input[type="datetime-local"]')
  change(start, '2030-05-01T10:00')
  change(end, '2030-05-01T09:00')
  await until(() => find('button[type=submit]').disabled)
  change(start, '')
  change(end, '')
  await until(() => !find('button[type=submit]').disabled)
  find('button[type=submit]').click()
  await until(() => find('.adm-banner-row .live'))
  assert.equal(records['hero-banners'][0].kind, 'offer')
  find('[aria-label="Hide Summer deal"]').click()
  await until(() => find('.adm-banner-row .adm-badge')?.textContent === 'Hidden')
  find('[aria-label="Edit Summer deal"]').click()
  await until(() => find('.adm-banner-editor'))
  assert.equal(find('[aria-label="Headline in English"]').value, 'Summer deal')
  assert.deepEqual(records.gallery, [photo])
})

test('the homepage shows sectors, company figures and featured products even with an empty gallery', async () => {
  records['hero-banners'] = []
  settings.companyIntroduction = { en: 'Published introduction' }
  records.products = [
    { ...product, featured: false },
    { ...product, _id: '107', name: { en: 'Featured camera' } },
  ]
  records.gallery = []
  window.history.pushState(null, '', '/')
  window.dispatchEvent(new window.PopStateEvent('popstate'))
  await until(() => find('#about'))
  assert.ok(find('#about').textContent.includes('Published introduction'))
  assert.ok(find('#products').textContent.includes('Featured camera'))
  assert.ok(!find('#products').textContent.includes('Door phone'))
  assert.equal(find('#contact a[href^="mailto:"]').getAttribute('href'), 'mailto:store@example.test')
  assert.deepEqual(Array.from(document.querySelectorAll('#about .stat strong'), el => el.textContent), ['12+', '28+', '1,057+'])
  assert.equal(find('.benefits h2').textContent, 'Why Trinord?')
  const sectorNames = ['Electronics & electrical supplies', 'Furniture & furnishings', 'School & office stationery', 'Textiles & garments', 'Lifestyle & office accessories']
  const picker = find('#home .slide-number select')
  assert.equal(picker.options.length, sectorNames.length)
  for (const [index, name] of sectorNames.entries()) {
    picker.value = String(index)
    picker.dispatchEvent(new window.Event('change', { bubbles: true }))
    await until(() => find('#home h1').textContent === name)
    assert.ok(new URL(find('#home .hero-actions a').href).searchParams.get('text').includes(name))
  }
  assert.equal(find('#gallery img'), null)
  const form = find('#contact form')
  for (const [key, value] of Object.entries({ name: 'Test Customer', phone: '1234567890', subject: 'Product availability', message: 'Please send a price list.' })) {
    change(form.elements.namedItem(key), value)
  }
  form.querySelector('button[type=submit]').click()
  await until(() => form.querySelector('[role=status]'))
  assert.equal(form.elements.namedItem('subject').value, '')
})

test('contact numbers dial the correct teams and partners follow the map before the footer', () => {
  const calls = Array.from(document.querySelectorAll('#contact a[href^="tel:"]'), link => [
    link.parentElement.querySelector('strong').textContent, link.textContent, link.getAttribute('href'),
  ])
  assert.deepEqual(calls, [
    ['Support', '+91 90 11 6666 94', 'tel:+919011666694'],
    ['Business', '+91 7507 192 292', 'tel:+917507192292'],
  ])
  assert.ok(find('#contact .office-location:last-child'))
  assert.ok(find('main > #contact + .partners:last-child'))
  assert.ok(find('main + .site-footer'))
})

test('the office map and address links use the Trinord pin and respect a later change of address', async () => {
  const address = 'Nagar, Manmad Rd, Savedi, Ahilyanagar, Maharashtra 414003, India'
  const directions = find('.office-location .action')
  assert.equal(find('.office-heading h3').textContent, 'Trinord Pvt. Ltd.')
  assert.equal(find('.office-heading p').textContent, address)
  const mapUrl = 'https://maps.app.goo.gl/3pJpo39yw4DkQbCW7'
  assert.equal(directions.href, 'https://www.google.com/maps/dir/?api=1&destination=19.1286754%2C74.7258322')
  assert.equal(find('.contact-details a[href*="maps.app.goo.gl"]').href, mapUrl)
  assert.equal(find('.office-heading p a').href, mapUrl)
  assert.equal(find('.footer-contact p a').href, mapUrl)
  assert.ok(find('.office-map[role=region]'))
  try {
    settings.address = 'Updated office address'
    document.dispatchEvent(new window.Event('visibilitychange'))
    await until(() => find('iframe.office-map'))
    assert.equal(new URL(find('.office-heading .action').href).searchParams.get('destination'), settings.address)
    assert.equal(new URL(find('.office-heading p a').href).searchParams.get('query'), settings.address)
    assert.equal(new URL(find('iframe.office-map').src).searchParams.get('q'), settings.address)
  } finally {
    delete settings.address
    document.dispatchEvent(new window.Event('visibilitychange'))
    await until(() => find('.office-map[role=region]'))
  }
})

test('active promotions replace only the hero, with a linked artwork slide and gallery fallback', async () => {
  records.gallery = [photo]
  records['hero-banners'] = [
    { _id: 'a', kind: 'offer', title: { en: 'Special pricing' }, imageUrl: '/assets/offer.png', linkUrl: '/products', buttonLabel: { en: 'Shop now' } },
    { _id: 'b', layout: 'image', title: { en: 'Sale poster' }, imageUrl: '/assets/artwork.png', linkUrl: '#contact' },
  ]
  document.dispatchEvent(new window.Event('visibilitychange'))
  await until(() => find('#home .tr-banner-title')?.textContent === 'Special pricing')
  assert.equal(find('#home .tr-banner-button').getAttribute('href'), '/products')
  assert.equal(find('#home .tr-banner-button').textContent, 'Shop now')
  assert.equal(find('#gallery img').alt, 'Showroom')
  find('#home button[aria-label="Next slide"]').click()
  await until(() => find('#home .tr-artwork img'))
  assert.equal(find('#home .tr-artwork img').alt, 'Sale poster')
  assert.equal(find('#home .tr-artwork a').getAttribute('href'), '#contact')
  records['hero-banners'] = []
  document.dispatchEvent(new window.Event('visibilitychange'))
  await until(() => find('#home .slide-number select')?.options.length === 6)
  const slideshow = find('#home .slide-number select')
  slideshow.selectedIndex = slideshow.options.length - 1
  slideshow.dispatchEvent(new window.Event('change', { bubbles: true }))
  await until(() => find('#home h1')?.textContent === 'Showroom')
})

test('header navigation scrolls to each section, including repeat clicks and links from the catalogue', async t => {
  const calls = []
  const originalMatchMedia = window.matchMedia
  let reduced = false
  window.matchMedia = query => ({ ...originalMatchMedia(query), matches: reduced })
  window.HTMLElement.prototype.scrollIntoView = function (options) {
    calls.push({ id: this.id, ...options })
  }
  t.after(() => {
    window.matchMedia = originalMatchMedia
    delete window.HTMLElement.prototype.scrollIntoView
  })
  window.history.pushState(null, '', '/products')
  window.dispatchEvent(new window.PopStateEvent('popstate'))
  await until(() => !find('#home') && find('nav[aria-label="Primary navigation"]'))
  const menu = find('button[aria-label="Toggle navigation"]')
  menu.click()
  await until(() => menu.getAttribute('aria-expanded') === 'true')

  async function navigateTo(id) {
    const count = calls.length
    find('nav a[href="/#' + id + '"]').click()
    await until(() => calls.length > count)
    assert.equal(window.location.pathname, '/')
    assert.equal(window.location.hash, '#' + id)
    assert.deepEqual(calls.at(-1), { id, behavior: reduced ? 'instant' : 'smooth', block: 'start' })
  }
  await navigateTo('contact')
  assert.equal(menu.getAttribute('aria-expanded'), 'false')
  const order = ['home', 'about', 'business', 'products', 'gallery', 'contact']
  const labels = ['Home', 'About Us', 'Solutions', 'Products', 'Gallery', 'Contact Us']
  for (const selector of ['#primary-nav a', '.footer-links a']) {
    const links = Array.from(document.querySelectorAll(selector))
    assert.deepEqual(links.map(link => (link.hash || link.pathname).slice(1)), order)
    assert.deepEqual(links.map(link => link.textContent), labels)
  }
  assert.equal(document.querySelectorAll('#primary-nav a.nav-link').length, 6)
  assert.deepEqual(Array.from(document.querySelectorAll('main > section[id]'), section => section.id), order)
  for (const id of ['contact', 'about', 'gallery', 'business', 'products', 'home']) await navigateTo(id)
  reduced = true
  await navigateTo('business')
})

test('the compact menu dismisses on Escape and outside interaction', async () => {
  window.history.pushState(null, '', '/')
  window.dispatchEvent(new window.PopStateEvent('popstate'))
  await until(() => find('#primary-nav'))
  const toggle = find('button[aria-controls="primary-nav"]')
  toggle.click()
  await until(() => toggle.getAttribute('aria-expanded') === 'true')
  find('#primary-nav a').focus()
  document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape' }))
  await until(() => toggle.getAttribute('aria-expanded') === 'false')
  assert.equal(document.activeElement, toggle)

  toggle.click()
  await until(() => toggle.getAttribute('aria-expanded') === 'true')
  find('main').dispatchEvent(new window.Event('pointerdown', { bubbles: true }))
  await until(() => toggle.getAttribute('aria-expanded') === 'false')
})

test('the compact catalogue picker and category buttons share a filter and product details', async () => {
  records.products = [product, { ...product, _id: '108', category: 'networking', name: { en: 'Router' } }]
  document.dispatchEvent(new window.Event('visibilitychange'))
  window.history.pushState(null, '', '/products')
  window.dispatchEvent(new window.PopStateEvent('popstate'))
  await until(() => find('main select option[value="networking"]'))
  const picker = find('main select')
  picker.value = 'networking'
  picker.dispatchEvent(new window.Event('change', { bubbles: true }))
  await until(() => document.querySelectorAll('article').length === 1)
  assert.equal(find('main button[aria-pressed=true]').textContent, 'Networking')
  find('article button').click()
  await until(() => find('dialog[open]'))
  assert.equal(find('#product-title').textContent, 'Router')
  find('dialog button').click()
  await until(() => !find('dialog'))
  find('main button[aria-pressed=false]').click()
  await until(() => picker.value === 'all')
  assert.equal(document.querySelectorAll('article').length, 2)
})

test('visitors can choose a solution, browse images, and open featured product details', async () => {
  records['business-areas'] = [area, { ...area, _id: '201', name: { en: 'Network' }, slug: 'networking', description: { en: 'Switches and routers' } }]
  records.gallery = [photo, { ...photo, _id: '202', title: { en: 'Workshop' } }]
  records['hero-banners'] = []
  records.products = [product]
  document.dispatchEvent(new window.Event('visibilitychange'))
  window.history.pushState(null, '', '/')
  window.dispatchEvent(new window.PopStateEvent('popstate'))
  await until(() => find('#networking button') && find('#home .slide-number select'))

  const selection = find('#home .slide-number select')
  selection.selectedIndex = selection.options.length - 1
  selection.dispatchEvent(new window.Event('change', { bubbles: true }))
  await until(() => find('#home h1').textContent === 'Workshop')
  find('#networking button').click()
  await until(() => find('#networking button').getAttribute('aria-expanded') === 'true')
  assert.equal(find('#cameras .solution-detail').hidden, true)
  assert.ok(find('#cameras .solution-detail').hasAttribute('inert'))
  assert.ok(!find('#networking .solution-detail').hasAttribute('inert'))
  assert.equal(find('#networking .solution-detail p').textContent, 'Switches and routers')
  find('#networking button').click()
  await until(() => find('#networking .solution-detail').hidden)
  assert.ok(find('#networking .solution-detail').hasAttribute('inert'))
  find('#networking button').click()
  await until(() => !find('#networking .solution-detail').hidden)
  assert.equal(document.querySelectorAll('.solution-row [aria-expanded=true]').length, 1)

  find('#gallery-images button').click()
  await until(() => find('dialog[open] #photo-caption'))
  find('dialog').dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }))
  await until(() => find('#photo-caption').textContent === 'Workshop')
  find('button[aria-label="Next image"]').click()
  await until(() => find('#photo-caption').textContent === 'Showroom')
  find('dialog button[aria-label="Close"]').click()
  await until(() => !find('dialog'))
  find('#products article button').click()
  await until(() => find('dialog[open] #product-title'))
  assert.equal(find('#product-title').textContent, product.name.en)
  find('dialog button[aria-label="Close"]').click()
  await until(() => !find('dialog'))
})
