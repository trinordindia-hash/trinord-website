const router = require('express').Router()
const mongoose = require('mongoose')
const multer = require('multer')
const { randomUUID } = require('node:crypto')
const isEmail = require('validator/lib/isEmail')
const auth = require('../middleware/auth')
const { BusinessArea, Product, GalleryImage, HeroBanner, SiteSettings } = require('../models/Content')
const catalogue = require('../data/catalogue.json')

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1, fields: 1, fieldSize: 100000 },
}).single('image')

function check(valid, message, status = 400) {
  if (!valid) throw Object.assign(new Error(message), { status })
}

function imageType(buffer) {
  const magic = buffer.subarray(0, 12).toString('hex')
  if (magic.startsWith('89504e470d0a1a0a')) return 'image/png'
  if (magic.startsWith('ffd8ff')) return 'image/jpeg'
  if (magic.startsWith('52494646') && magic.endsWith('57454250')) return 'image/webp'
  if (/^47494638(37|39)61/.test(magic)) return 'image/gif'
  check(false, 'Choose a JPG, PNG, WebP or GIF image.')
}

function localized(input) {
  check(input && typeof input.en === 'string' && (input.mr == null || typeof input.mr === 'string'), 'Invalid translation.')
  return { en: input.en.trim(), mr: input.mr?.trim() || '' }
}

function readInput(req) {
  if (!req.is('multipart/form-data')) return req.body
  try { return JSON.parse(req.body.record) }
  catch { check(false, 'Invalid record data.') }
}

function applyBannerFields(item, input) {
  if ('linkUrl' in input) {
    check(typeof input.linkUrl === 'string', 'Invalid banner link.')
    const link = input.linkUrl.trim()
    if (link) {
      const local = /^\/(?!\/)|^#[\w-]+$/.test(link)
      const external = /^https?:\/\//i.test(link) && URL.canParse(link)
      check((local || external) && !/[\\\s\u0000-\u001f]/.test(link), 'Use a website path, a section like #contact, or an HTTP or HTTPS link.')
    }
    item.linkUrl = link
  }
  if ('position' in input) {
    check(Number.isInteger(input.position) && input.position >= 1 && input.position <= 9999, 'Display order must be a whole number from 1 to 9999.')
    item.position = input.position
  }
  for (const field of ['startsAt', 'endsAt']) {
    if (!(field in input)) continue
    const value = input[field]
    check(value === null || (typeof value === 'string' && Number.isFinite(Date.parse(value))), 'Invalid banner date.')
    item[field] = value
  }
  check(!item.startsAt || !item.endsAt || item.startsAt < item.endsAt, 'End time must be later than start time.')
  for (const [key, limit] of [['title', 120], ['description', 400], ['buttonLabel', 40]]) {
    check(['en', 'mr'].every(lang => (item[key]?.[lang]?.length || 0) <= limit), 'Banner text is too long.')
  }
}

const collections = [
  ['business-areas', BusinessArea, ['name', 'shortDescription', 'description'], ['slug']],
  ['products', Product, ['name', 'description'], ['category', 'featured']],
  ['gallery', GalleryImage, ['title', 'description'], ['category']],
  ['hero-banners', HeroBanner, ['title', 'description', 'buttonLabel'], ['kind', 'layout']],
]

for (const [path, Model, translations, fields] of collections) {
  // Brochure entries keep stable IDs. Store only edits, removals and new items in MongoDB.
  const defaults = path === 'hero-banners'
    ? [
      ...(catalogue[path] || []),
      ...(catalogue.gallery || []).map((image, index) => ({
        _id: image._id,
        imageUrl: image.imageUrl,
        active: image.active,
        title: image.title,
        description: image.description,
        buttonLabel: { en: 'Explore solutions', mr: 'उपाय पहा' },
        kind: 'advertisement',
        layout: 'overlay',
        linkUrl: '#contact',
        position: (catalogue[path]?.length || 0) + index + 1,
        startsAt: null,
        endsAt: null,
      })),
    ]
    : catalogue[path] || []
  const originals = new Map(defaults.map(item => [item._id, item]))
  async function list(publicOnly = false) {
    if (Model === HeroBanner) {
      const now = new Date()
      const saved = await Model.find().sort({ position: 1, createdAt: -1, _id: -1 }).lean()
      const overrides = new Map(saved.map(item => [String(item._id), item]))
      const rows = [
        ...saved.filter(item => !originals.has(String(item._id))),
        ...defaults.map(item => overrides.get(item._id) || item),
      ]
        .filter(item => !item.deleted && (!publicOnly || (
          item.active &&
          (!item.startsAt || new Date(item.startsAt) <= now) &&
          (!item.endsAt || new Date(item.endsAt) > now)
        )))
        .sort((a, b) => a.position - b.position || Date.parse(b.createdAt || 0) - Date.parse(a.createdAt || 0) || String(a._id).localeCompare(String(b._id)))
      const publishedCampaigns = publicOnly
        ? rows.filter(item => !originals.has(String(item._id)))
        : []
      return publishedCampaigns.length ? publishedCampaigns : rows
    }
    const saved = await Model.find().sort({ createdAt: -1, _id: -1 }).lean()
    const overrides = new Map(saved.map(item => [String(item._id), item]))
    return [
      ...saved.filter(item => !originals.has(String(item._id))),
      ...defaults.map(item => overrides.get(item._id) || item),
    ].filter(item => !item.deleted && (!publicOnly || item.active))
  }

  router.get('/public/' + path, async (req, res) => {
    res.json(await list(true))
  })
  router.get('/' + path, auth, async (req, res) => res.json(await list()))

  async function save(req, res) {
    const { id } = req.params
    const input = readInput(req)
    check(input && typeof input === 'object' && !Array.isArray(input), 'Invalid record.')
    if (id) check(mongoose.isObjectIdOrHexString(id), 'Invalid record ID.')
    const saved = id && await Model.findById(id)
    const original = originals.get(id)
    check(!id || ((saved || original) && !saved?.deleted), 'Record not found.', 404)
    const item = saved || new Model(original)
    for (const field of translations) {
      if (field in input) item[field] = localized(input[field])
    }
    for (const field of [...fields, 'active']) {
      if (!(field in input)) continue
      if (field === 'active' || field === 'featured') {
        check(typeof input[field] === 'boolean', 'Invalid visibility.')
        item[field] = input[field]
      } else {
        check(typeof input[field] === 'string' && input[field].trim(), 'Enter a ' + field + '.')
        item[field] = input[field].trim()
      }
    }
    check(item[translations[0]]?.en, 'An English name or title is required.')
    if (Model === HeroBanner) applyBannerFields(item, input)
    if (path === 'business-areas') {
      check(item.slug && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(item.slug), 'Use lowercase letters, numbers and hyphens for the slug.')
      check(!(await list()).some(row => row.slug === item.slug && String(row._id) !== id), 'This slug is already in use.', 409)
    }
    if (req.file) {
      item.imageType = imageType(req.file.buffer)
      item.imageData = req.file.buffer
      item.imageUrl = '/api/content/media/' + path + '/' + item.id + '?v=' + randomUUID()
    } else if ('imageUrl' in input && input.imageUrl !== item.imageUrl) {
      const url = input.imageUrl
      check(typeof url === 'string' && (!url || /^(https?:\/\/[^/\s]+\/?|\/assets\/)[^\s\\]*$/i.test(url)), 'Enter an image URL or a path starting with /assets/.')
      item.imageUrl = url
      item.set('imageType', undefined)
      item.set('imageData', undefined)
      item.markModified('imageType')
      item.markModified('imageData')
    }
    if (path === 'gallery') check(item.imageUrl, 'Choose an image for the gallery.')
    if (Model === HeroBanner) check(item.imageUrl, 'Choose an image for the banner.')
    await item.save()
    const result = item.toObject()
    delete result.imageData
    delete result.imageType
    res.status(id ? 200 : 201).json(result)
  }

  router.post('/' + path, auth, upload, save)
  router.put('/' + path + '/:id', auth, upload, save)
  router.delete('/' + path + '/:id', auth, async (req, res) => {
    const { id } = req.params
    check(mongoose.isObjectIdOrHexString(id), 'Invalid record ID.')
    if (originals.has(id)) {
      // Keep a marker so removing a brochure item survives reloads.
      const marker = { active: false, deleted: true }
      if (path === 'business-areas') marker.slug = 'removed-' + id
      await Model.updateOne({ _id: id }, { $set: marker, $unset: { imageData: 1, imageType: 1 } }, { upsert: true })
    } else {
      check(await Model.findByIdAndDelete(id), 'Record not found.', 404)
    }
    res.sendStatus(204)
  })

  router.get('/media/' + path + '/:id', async (req, res) => {
    check(mongoose.isObjectIdOrHexString(req.params.id), 'Invalid image ID.')
    const image = await Model.findById(req.params.id).select('+imageData +imageType')
    check(image?.imageData && !image.deleted, 'Image not found.', 404)
    res.set('Cross-Origin-Resource-Policy', 'cross-origin')
      .set('Cache-Control', 'public, max-age=3600').type(image.imageType).send(image.imageData)
  })
}

router.get('/public/settings', async (req, res) => {
  res.json(await SiteSettings.findOne().sort({ updatedAt: -1 }) || {})
})

router.put('/settings', auth, async (req, res) => {
  const changes = {}
  const input = req.body || {}
  for (const field of ['homeContent', 'companyIntroduction', 'vision', 'mission']) {
    if (field in input) changes[field] = localized(input[field])
  }
  if ('companyIntroduction' in changes) check(changes.companyIntroduction.en, 'Enter a company introduction.')
  if ('phones' in input) {
    check(Array.isArray(input.phones) && input.phones.length >= 1 && input.phones.length <= 10 &&
      input.phones.every(phone => typeof phone === 'string' && /^[+0-9 ()-]{7,25}$/.test(phone) && phone.replace(/\D/g, '').length >= 7), 'Enter a valid phone number.')
    changes.phones = input.phones.map(phone => phone.trim())
  }
  if ('email' in input) {
    check(typeof input.email === 'string' && isEmail(input.email.trim()), 'Enter a valid email address.')
    changes.email = input.email.trim()
  }
  if ('whatsapp' in input) {
    check(typeof input.whatsapp === 'string' && /^\+?[1-9]\d{6,14}$/.test(input.whatsapp), 'Include the country code in the WhatsApp number.')
    changes.whatsapp = input.whatsapp.replace(/^\+/, '')
  }
  if ('address' in input) {
    check(typeof input.address === 'string' && input.address.trim(), 'Enter a street address.')
    changes.address = input.address.trim()
  }
  check(Object.keys(changes).length, 'No settings supplied.')
  const current = await SiteSettings.findOne().sort({ updatedAt: -1 }).select('_id')
  const settings = await SiteSettings.findByIdAndUpdate(current?._id || '000000000000000000000001',
    { $set: changes }, { upsert: true, returnDocument: 'after', runValidators: true })
  res.json(settings)
})

module.exports = router
