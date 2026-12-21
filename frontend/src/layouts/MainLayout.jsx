import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import Header from '../components/header/Header'
import Footer from '../components/footer/Footer'
import { useWhatsApp } from '../hooks/useWhatsApp'

export default function MainLayout({ children }) {
  const location = useLocation()
  useEffect(() => {
    const target = location.hash && document.getElementById(location.hash.slice(1))
    if (target) { target.scrollIntoView({ behavior: 'instant' }); return }
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    window.scrollTo({ top: 0, behavior })
  }, [location.pathname, location.hash])

  const whatsappUrl = useWhatsApp()

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <a className="fixed right-[22px] bottom-[22px] z-[45] grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_rgba(0,0,0,0.18)]" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <MessageCircle />
      </a>
    </>
  )
}
