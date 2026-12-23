import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import { navigationSections } from '../../data/navigation'
import LanguageSwitcher from './LanguageSwitcher'

export default function DesktopNavigation({ open, onNavigate }) {
  const { language } = useLanguage()
  const labels = translations[language].nav
  const { pathname } = useLocation()
  const [active, setActive] = useState('home')

  useEffect(() => {
    if (pathname === '/products') return
    const sections = navigationSections.map(id => document.getElementById(id)).filter(Boolean)
    function update() {
      const current = sections.findLast(section => section.getBoundingClientRect().top <= window.innerHeight * .32)
      setActive(current?.id || 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [pathname])

  const currentSection = pathname === '/products' ? 'products' : active
  return (
    <nav
      id="primary-nav"
      className={open ? 'site-nav is-open' : 'site-nav'}
      aria-label="Primary navigation"
    >
      {labels.map((label, index) => (
        <Link
          key={navigationSections[index]}
          to={`/#${navigationSections[index]}`}
          onClick={onNavigate}
          aria-current={currentSection === navigationSections[index] ? 'location' : undefined}
          className={navigationSections[index] === 'contact' ? 'nav-contact' : 'nav-link'}
        >
          {label}{navigationSections[index] === 'contact' && <ArrowUpRight size={17} />}
        </Link>
      ))}
      <LanguageSwitcher />
    </nav>
  )
}
