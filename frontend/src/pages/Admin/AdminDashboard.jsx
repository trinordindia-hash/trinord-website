import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, CheckCircle2, Images, Inbox, Megaphone, Package, Plus, RefreshCw } from 'lucide-react'
import AdminLayout from '../../layouts/AdminLayout'
import { adminRequest, tokenKey } from '../../services/api'
import { siteSettings } from '../../data/siteSettings'
import { Alert, Empty, Heading, ImagePreview, Loading } from './shared'
import Collection from './Collection'
import Settings from './Settings'
import HeroBanners from './HeroBanners'
import Enquiries, { EnquiryList } from './Enquiries'

function Overview({ data, refresh, refreshing }) {
  const { business, products, gallery, enquiries } = data
  const stats = [
    ['business', 'Business areas', business.filter(item => item.active).length, business.length + ' total', BriefcaseBusiness],
    ['products', 'Featured products', products.filter(item => item.active && item.featured).length, products.length + ' total', Package],
    ['gallery', 'Gallery images', gallery.filter(item => item.active).length, gallery.length + ' total', Images],
    ['enquiries', 'Enquiries', enquiries.total, enquiries.unread + ' unread', Inbox],
  ]
  return (
    <>
      <Heading title="Dashboard" subtitle="Published content and the latest customer enquiries.">
        <div className="adm-actions">
          <button className="adm-btn" onClick={refresh} disabled={refreshing}><RefreshCw className={refreshing ? 'adm-spin' : ''} />Refresh</button>
          <Link className="adm-btn" to="/admin#banners"><Megaphone />Manage hero banners</Link>
          <Link className="adm-btn primary" to="/admin#products/new"><Plus />Add product</Link>
        </div>
      </Heading>
      <section className="adm-stats" aria-label="Website overview">
        {stats.map(([key, label, value, detail, Icon]) => (
          <Link key={key} className={'adm-card adm-stat ' + key} to={'/admin#' + key}>
            <div><span className="adm-stat-icon"><Icon /></span>{label}<ArrowUpRight className="adm-stat-arrow" /></div>
            <strong>{value}</strong><span>{detail}</span>
          </Link>
        ))}
      </section>
      <section className="adm-card">
        <div className="adm-card-head"><h2>Recent enquiries</h2><Link className="adm-link" to="/admin#enquiries">View all <ArrowRight /></Link></div>
        {enquiries.items.length ? <EnquiryList items={enquiries.items} /> : <Empty icon={Inbox} title="No enquiries yet" text="Messages from your website contact form will appear here." />}
      </section>
      <section className="adm-card">
        <div className="adm-card-head"><h2>Gallery preview</h2><Link className="adm-link" to="/admin#gallery">Manage gallery <ArrowRight /></Link></div>
        <div className="adm-strip">
          {gallery.filter(image => image.active).slice(0, 5).map(image =>
            <Link key={image._id} to={'/admin#gallery/' + image._id} title={'Edit ' + image.title.en}>
              <ImagePreview src={image.imageUrl} alt={image.title.en} />
            </Link>)}
          <Link to="/admin#gallery/new" className="adm-add-photo"><Plus />Add image</Link>
        </div>
      </section>
    </>
  )
}

export default function AdminDashboard() {
  const { hash } = useLocation()
  const [section, selected] = hash.slice(1).split('/')
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')
  const [refreshing, setRefreshing] = useState(false)
  const [version, setVersion] = useState(0)
  const refresh = useCallback(() => { setRefreshing(true); setError(''); setVersion(v => v + 1) }, [])

  useEffect(() => {
    if (!localStorage.getItem(tokenKey)) return undefined
    const controller = new AbortController()
    const get = path => adminRequest(path, { signal: controller.signal })
    Promise.all(['content/business-areas', 'content/products', 'content/gallery', 'content/public/settings', 'enquiries?page=1&limit=5'].map(get))
      .then(([business, products, gallery, settings, enquiries]) => {
        if (!controller.signal.aborted) setData({ business, products, gallery, settings: siteSettings(settings), enquiries })
      })
      .catch(e => { if (!controller.signal.aborted) setError(e.message) })
      .finally(() => { if (!controller.signal.aborted) setRefreshing(false) })
    return () => controller.abort()
  }, [version])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(''), 3400)
    return () => clearTimeout(timer)
  }, [toast])

  function update(key, value, message) {
    setData(previous => ({ ...previous, [key]: value }))
    setToast(message)
  }

  let page
  if (data) {
    if (['business', 'gallery', 'products'].includes(section)) {
      page = <Collection key={section} type={section} selected={selected} items={data[section]} business={data.business}
        onChange={(items, message) => update(section, items, message)} />
    } else if (section === 'banners') {
      page = <HeroBanners selected={selected} gallery={data.gallery} notify={setToast} />
    } else if (['settings', 'company'].includes(section)) {
      page = <Settings key={section} company={section === 'company'} settings={data.settings}
        onSave={saved => update('settings', siteSettings(saved), 'Changes saved to the website.')} />
    } else if (section === 'enquiries') {
      page = <Enquiries selected={selected} onChange={message => { setToast(message); refresh() }} />
    } else {
      page = <Overview data={data} refresh={refresh} refreshing={refreshing} />
    }
  }
  return (
    <AdminLayout unread={data?.enquiries.unread}>
      {error && <Alert>{error} <button className="adm-link" onClick={refresh}>Try again</button></Alert>}
      {page || (!error && <Loading />)}
      {toast && <div className="adm-toast" role="status"><CheckCircle2 size={19} />{toast}</div>}
    </AdminLayout>
  )
}
