import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import {
  ArrowUpRight, Bell, BriefcaseBusiness, ChevronRight, FileText, GalleryHorizontalEnd,
  Inbox, LayoutDashboard, LogOut, Megaphone, Menu, Package, PanelLeft, Phone, X,
} from 'lucide-react'
import { tokenKey } from '../services/api'
import '../styles/admin.css'

const navigation = [
  ['', 'Dashboard', LayoutDashboard],
  ['company', 'Company Content', FileText, 'Website'],
  ['banners', 'Hero Banners', Megaphone],
  ['business', 'Business Areas', BriefcaseBusiness],
  ['products', 'Featured Products', Package],
  ['gallery', 'Gallery', GalleryHorizontalEnd],
  ['settings', 'Contact Settings', Phone],
  ['enquiries', 'Enquiries', Inbox, 'Inbox'],
]

export default function AdminLayout({ children, unread }) {
  const { hash } = useLocation()
  const [mobile, setMobile] = useState(false)
  const section = navigation.find(([id]) => id === hash.slice(1).split('/')[0]) || navigation[0]
  useEffect(() => {
    document.title = section[1] + ' | Trinord Admin'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [section])
  useEffect(() => {
    if (!mobile) return undefined
    const close = e => { if (e.key === 'Escape') setMobile(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [mobile])
  if (!localStorage.getItem(tokenKey)) return <Navigate replace to={'/admin/login' + hash} />

  function signOut() {
    localStorage.removeItem(tokenKey)
    window.location.replace('/admin/login')
  }

  return (
    <div className={'adm-shell' + (mobile ? ' nav-open' : '')}>
      {mobile && <button className="adm-scrim" onClick={() => setMobile(false)} aria-label="Close navigation" />}
      <aside className="adm-sidebar">
        <div className="adm-brand">
          <Link to="/admin" onClick={() => setMobile(false)}><img src="/assets/trinord-logo.png" alt="" />TRINORD</Link>
          <button className="adm-mobile adm-icon" onClick={() => setMobile(false)} aria-label="Close menu"><X /></button>
        </div>
        <nav aria-label="Administration">
          {navigation.map(([key, label, Icon, group]) => (
            <div key={key}>
              {group && <div className="adm-group">{group}</div>}
              <Link to={key ? '/admin#' + key : '/admin'} onClick={() => setMobile(false)}
                aria-current={section[0] === key ? 'page' : undefined}>
                <Icon />{label}{key === 'enquiries' && unread > 0 && <b>{unread}</b>}
              </Link>
            </div>
          ))}
        </nav>
        <div className="adm-account"><span className="adm-avatar">TA</span><div><strong>Administrator</strong><small>Trinord Pvt. Ltd.</small></div>
          <button className="adm-icon" aria-label="Sign out" title="Sign out" onClick={signOut}><LogOut /></button>
        </div>
      </aside>
      <div className="adm-main">
        <header className="adm-top">
          <button type="button" className="adm-icon adm-mobile" aria-label="Open menu" aria-expanded={mobile} onClick={() => setMobile(true)}><Menu /></button>
          <div className="adm-crumb"><PanelLeft size={17} /><span>Admin</span><ChevronRight size={14} /><strong>{section[1]}</strong></div>
          <a className="adm-visit" href="/" target="_blank" rel="noreferrer">View website <ArrowUpRight size={16} /></a>
          <Link className="adm-bell adm-icon" to="/admin#enquiries" title="Open enquiries" aria-label="Open enquiries"><Bell />{unread > 0 && <i />}</Link>
        </header>
        <main className="adm-workspace">{children}</main>
      </div>
    </div>
  )
}
