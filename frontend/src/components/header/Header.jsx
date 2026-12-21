import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import DesktopNavigation from './DesktopNavigation'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 h-[82px] border-b-2 border-[#f1c79f] bg-white/95 shadow-[0_4px_18px_rgba(6,70,117,0.06)] backdrop-blur-xl max-[640px]:h-[72px]">
      <div className="mx-auto flex h-full w-[min(1180px,calc(100%-40px))] items-center justify-between max-[640px]:w-[calc(100%-28px)]">
        <Link className="flex items-center gap-2 text-[27px] font-black tracking-[-0.04em] text-[#064675]" to="/#home" onClick={() => setOpen(false)} aria-label="Trinord homepage">
          <img className="size-[42px] shrink-0 rounded-full object-cover" src="/assets/trinord-logo.png" alt="" />
          <span className="relative text-[#f58220]">
            TRINORD PVT. LTD.
            <sup className="absolute -right-2 bottom-0 text-[9px] leading-none tracking-normal" aria-hidden="true">®</sup>
          </span>
        </Link>
        <DesktopNavigation open={open} onNavigate={() => setOpen(false)} />
        <button className="hidden cursor-pointer border-0 bg-transparent text-[#064675] max-[980px]:block" type="button" onClick={() => setOpen(value => !value)} aria-label="Toggle navigation" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
