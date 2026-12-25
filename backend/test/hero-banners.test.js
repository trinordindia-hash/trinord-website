const { after, before, test } = require('node:test')
const assert = require('node:assert/strict')
const { once } = require('node:events')
const express = require('express')
const jwt = require('jsonwebtoken')
const { HeroBanner } = require('../src/models/Content')
const routes = require('../src/routes/content')

let server, url, headers
before(async () => {
  process.env.JWT_SECRET = 'banner-test-secret'
  const token = jwt.sign({ sub: 'test-admin', role: 'admin' }, process.env.JWT_SECRET)
  headers = { authorization: 'Bearer ' + token, 'content-type': 'application/json' }
  const app = express()
  app.use(express.json(), routes)
  app.use((error, req, res, next) => res.status(error.status || 500).json({ message: error.message }))
  server = app.listen(0, '127.0.0.1')
  await once(server, 'listening')
  url = 'http://127.0.0.1:' + server.address().port
})
after(() => new Promise(resolve => server.close(resolve)))

const sample = {
  kind: 'offer', layout: 'overlay', title: { en: 'Shop opening offer' },
  imageUrl: '/assets/sale.png', linkUrl: '#contact', position: 2,
}
const create = values => fetch(url + '/hero-banners', {
  method: 'POST', headers, body: JSON.stringify({ ...sample, ...values }),
})

test('only admins can manage hero banners', async () => {
  for (const method of ['GET', 'POST', 'PUT', 'DELETE']) {
    const path = ['PUT', 'DELETE'].includes(method) ? '/hero-banners/123' : '/hero-banners'
    assert.equal((await fetch(url + path, { method })).status, 401)
  }
})

test('banners require an image, a safe link, a valid order and a valid schedule', async t => {
  const insert = t.mock.method(HeroBanner.collection, 'insertOne', async doc => ({ insertedId: doc._id }))
  for (const values of [
    { title: { en: '  ' } }, { imageUrl: '' }, { position: 0 }, { position: 1.5 },
    { linkUrl: 'javascript:void(0)' }, { linkUrl: '//other.example' }, { linkUrl: '/\\other.example' },
    { startsAt: 'not-a-date' }, { startsAt: '2030-10-01T10:00:00Z', endsAt: '2030-10-01T09:00:00Z' },
  ]) assert.equal((await create(values)).status, 400)
  assert.equal(insert.mock.callCount(), 0)
  for (const linkUrl of ['', '#contact', '/products', 'https://www.trinord.in/#contact']) {
    const response = await create({ linkUrl })
    assert.equal(response.status, 201)
    const created = await response.json()
    assert.equal(created.linkUrl, linkUrl)
    assert.equal(created.active, true)
    assert.equal(created.imageData, undefined)
  }
})

test('default homepage slides are available to edit and remain in the public rotation', async t => {
  const find = t.mock.method(HeroBanner.collection, 'find', () => ({ toArray: async () => [] }))
  const adminResponse = await fetch(url + '/hero-banners', { headers })
  assert.equal(adminResponse.status, 200)
  const adminRows = await adminResponse.json()
  assert.equal(adminRows.length, 19)
  assert.equal(adminRows[0].title.en, 'Electronics & electrical supplies')
  assert.equal(adminRows[4].title.en, 'Lifestyle & office accessories')
  assert.equal(adminRows[5].title.en, 'Security systems and technology solutions')

  const publicResponse = await fetch(url + '/public/hero-banners')
  assert.equal(publicResponse.status, 200)
  const publicRows = await publicResponse.json()
  assert.deepEqual(publicRows.map(item => item._id), adminRows.map(item => item._id))
  assert.deepEqual(find.mock.calls[0].arguments[0], {})
  assert.deepEqual(find.mock.calls[1].arguments[0], {})
})

test('active campaigns replace the built-in slideshow only while scheduled', async t => {
  const now = Date.now()
  const campaigns = [
    {
      _id: '000000000000000000000123',
      title: { en: 'Summer deal' },
      active: true,
      position: 1,
      startsAt: new Date(now - 60_000),
      endsAt: new Date(now + 60_000),
    },
    {
      _id: '000000000000000000000124',
      title: { en: 'Future deal' },
      active: true,
      position: 2,
      startsAt: new Date(now + 60_000),
      endsAt: null,
    },
    {
      _id: '000000000000000000000125',
      title: { en: 'Expired deal' },
      active: true,
      position: 3,
      startsAt: null,
      endsAt: new Date(now - 60_000),
    },
  ]
  t.mock.method(HeroBanner.collection, 'find', () => ({ toArray: async () => campaigns }))

  const response = await fetch(url + '/public/hero-banners')
  assert.equal(response.status, 200)
  assert.deepEqual((await response.json()).map(item => item.title.en), ['Summer deal'])
})
