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
const records = { 'business-areas': [area], products: [product], gallery: [photo], settings }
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
  window.matchMedia = () => ({ matches: true, addListener() {}, removeListener() {} })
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
  assert.equal(document.querySelectorAll('.adm-sidebar nav a').length, 7)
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
  await visit('enquiries', 'Enquiries')
  await until(() => find('a.adm-inbox-row'))
  find('a.adm-inbox-row').click()
  await until(() => find('.adm-message'))
  assert.ok(find('.adm-message').textContent.includes(enquiry.message))
  find('dialog button.primary').click()
  await until(() => enquiry.isRead && !find('dialog'))
})

test('the public homepage reads saved settings and only shows featured products, even with no slides', async () => {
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
  assert.equal(find('#home button'), null)
  const form = find('#contact form')
  for (const [key, value] of Object.entries({ name: 'Test Customer', phone: '1234567890', subject: 'Product availability', message: 'Please send a price list.' })) {
    change(form.elements.namedItem(key), value)
  }
  form.querySelector('button[type=submit]').click()
  await until(() => form.querySelector('[role=status]'))
  assert.equal(form.elements.namedItem('subject').value, '')
})
