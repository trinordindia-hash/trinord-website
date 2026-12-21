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

test('public rotation includes published banners from their start until just before their end', async t => {
  const find = t.mock.method(HeroBanner.collection, 'find', () => ({ toArray: async () => [] }))
  assert.equal((await fetch(url + '/public/hero-banners')).status, 200)
  const [filter, options] = find.mock.calls[0].arguments
  const now = filter.$and[0].$or[1].startsAt.$lte
  assert.ok(now instanceof Date)
  assert.deepEqual(filter, {
    active: true,
    $and: [
      { $or: [{ startsAt: null }, { startsAt: { $lte: now } }] },
      { $or: [{ endsAt: null }, { endsAt: { $gt: now } }] },
    ],
  })
  assert.deepEqual(options.sort, { position: 1, createdAt: -1, _id: -1 })
  assert.equal((await fetch(url + '/hero-banners', { headers })).status, 200)
  assert.deepEqual(find.mock.calls[1].arguments[0], {})
})
