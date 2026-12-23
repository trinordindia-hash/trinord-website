import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, MessageCircle, X } from 'lucide-react'
import { useWhatsApp } from '../../hooks/useWhatsApp'
import DesktopNavigation from './DesktopNavigation'

export default function Header() {
  const [open, setOpen] = useState(false)
  const whatsappUrl = useWhatsApp()
  const header = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 64rem)')
    const close = () => setOpen(false)
    function dismiss(event) {
      if (!header.current.contains(event.target)) close()
    }
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        close()
        toggle.current.focus()
      }
    }
    desktop.addEventListener?.('change', close)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      desktop.removeEventListener?.('change', close)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <header ref={header} className="site-header sticky top-0 z-50 h-(--header-height) bg-white">
      <div className="site-container flex h-full items-center gap-1 sm:gap-3 lg:gap-5">
        <Link className="wordmark" to="/#home" onClick={() => setOpen(false)} aria-label="Trinord Private Limited homepage">
          <img src="/assets/trinord-logo.png" alt="" />
          <span>TRINORD <small>PRIVATE LIMITED</small><sup aria-hidden="true">®</sup></span>
        </Link>
        <a className="whatsapp-shortcut grid size-11 shrink-0 place-items-center rounded-full bg-[#25d366] text-white lg:order-last min-[1360px]:fixed min-[1360px]:right-[22px] min-[1360px]:bottom-[22px] min-[1360px]:size-14 min-[1360px]:shadow-lg" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp" onClick={() => setOpen(false)}>
          <MessageCircle />
        </a>
        <button ref={toggle} className="ml-auto grid size-11 shrink-0 cursor-pointer place-items-center text-[#064675] lg:hidden" type="button" onClick={() => setOpen(value => !value)} aria-label="Toggle navigation" aria-expanded={open} aria-controls="primary-nav">
          {open ? <X /> : <Menu />}
        </button>
        <DesktopNavigation open={open} onNavigate={() => setOpen(false)} />
      </div>
    </header>
  )
}
