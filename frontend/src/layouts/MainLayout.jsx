import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../components/header/Header'
import Footer from '../components/footer/Footer'

export default function MainLayout({ children }) {
  const location = useLocation()
  useEffect(() => {
    const target = location.hash && document.getElementById(location.hash.slice(1))
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    if (target) target.scrollIntoView({ behavior, block: 'start' })
    else window.scrollTo({ top: 0, behavior })
  }, [location])

  return (
    <>
      <Header />
      <main className="site-content">{children}</main>
      <Footer />
    </>
  )
}
