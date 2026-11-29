import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import DesktopNavigation from './DesktopNavigation'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { language } = useLanguage()
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link className="logo" to="/" aria-label="Trinord homepage">
          <img className="logo-image" src="/assets/trinord-logo.png" alt="" />
          <span>TRINORD</span>
        </Link>
        <DesktopNavigation open={open} />
        <Link className="btn btn-primary nav-cta" to="/contact">{translations[language].contact}</Link>
        <button className="menu-button" type="button" onClick={() => setOpen(value => !value)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
