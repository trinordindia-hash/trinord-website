import { NavLink } from 'react-router-dom'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import { navigationPaths } from '../../data/navigation'
import LanguageSwitcher from './LanguageSwitcher'

export default function DesktopNavigation({ open }) {
  const { language } = useLanguage()
  const labels = translations[language].nav
  return (
    <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Primary navigation">
      {labels.map((label, index) => (
        <NavLink key={navigationPaths[index]} to={navigationPaths[index]} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          {label}
        </NavLink>
      ))}
      <LanguageSwitcher />
    </nav>
  )
}
