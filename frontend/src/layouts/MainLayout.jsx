import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import Header from '../components/header/Header'
import Footer from '../components/footer/Footer'
import { useWhatsApp } from '../hooks/useWhatsApp'

export default function MainLayout({ children }) {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  const whatsappUrl = useWhatsApp()

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <MessageCircle />
      </a>
    </>
  )
}
