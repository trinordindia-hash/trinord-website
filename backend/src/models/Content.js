const mongoose = require('mongoose')
const { Schema } = mongoose

const localized = new Schema({
  en: { type: String, trim: true, default: '', maxLength: 4000 },
  mr: { type: String, trim: true, default: '', maxLength: 4000 },
}, { _id: false })

const media = {
  imageUrl: { type: String, default: '', trim: true, maxLength: 2048 },
  imageData: { type: Buffer, select: false },
  imageType: { type: String, select: false },
  active: { type: Boolean, default: true },
  deleted: { type: Boolean, default: false },
}
const category = { type: String, trim: true, required: true, maxLength: 100 }
const businessAreaSchema = new Schema({
  ...media, name: localized, shortDescription: localized, description: localized,
  slug: { type: String, required: true, unique: true, maxLength: 120, match: /^[a-z0-9]+(-[a-z0-9]+)*$/ },
}, { timestamps: true })
const productSchema = new Schema({
  ...media, name: localized, description: localized, category,
  featured: { type: Boolean, default: true },
}, { timestamps: true })
const gallerySchema = new Schema({
  ...media, title: localized, category, description: localized,
}, { timestamps: true })
const heroBannerSchema = new Schema({
  ...media,
  title: localized, description: localized, buttonLabel: localized,
  kind: { type: String, enum: ['advertisement', 'offer'], default: 'advertisement' },
  layout: { type: String, enum: ['overlay', 'image'], default: 'overlay' },
  linkUrl: { type: String, trim: true, default: '', maxLength: 2048 },
  position: { type: Number, min: 1, max: 9999, default: 1 },
  startsAt: { type: Date, default: null },
  endsAt: { type: Date, default: null },
}, { timestamps: true })

const settingsSchema = new Schema({
  phones: { type: [String], default: undefined },
  email: { type: String, trim: true, maxLength: 254 },
  address: { type: String, trim: true, maxLength: 600 },
  whatsapp: String, homeContent: localized, companyIntroduction: localized,
  vision: localized, mission: localized,
}, { timestamps: true })

module.exports = {
  BusinessArea: mongoose.model('BusinessArea', businessAreaSchema),
  Product: mongoose.model('Product', productSchema),
  GalleryImage: mongoose.model('GalleryImage', gallerySchema),
  HeroBanner: mongoose.model('HeroBanner', heroBannerSchema),
  SiteSettings: mongoose.model('SiteSettings', settingsSchema),
}
