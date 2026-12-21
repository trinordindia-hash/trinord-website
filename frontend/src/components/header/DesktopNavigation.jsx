import { Link } from 'react-router-dom'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import { navigationSections } from '../../data/navigation'
import LanguageSwitcher from './LanguageSwitcher'

export default function DesktopNavigation({ open, onNavigate }) {
  const { language } = useLanguage()
  const labels = translations[language].nav
  return (
    <nav
      className={`flex items-center gap-6 max-[980px]:absolute max-[980px]:top-[82px] max-[980px]:right-0 max-[980px]:left-0 max-[980px]:flex-col max-[980px]:items-start max-[980px]:border-b max-[980px]:border-[#e7edf2] max-[980px]:bg-white max-[980px]:p-5 max-[640px]:top-[72px] ${open ? 'max-[980px]:flex' : 'max-[980px]:hidden'}`}
      aria-label="Primary navigation"
    >
      {labels.map((label, index) => (
        <Link
          key={navigationSections[index]}
          to={`/#${navigationSections[index]}`}
          onClick={onNavigate}
          className="inline-flex border-b-2 border-transparent pb-1 text-sm font-bold text-[#435565] transition-colors hover:border-[#f58220] hover:text-[#f58220]"
        >
          {label}
        </Link>
      ))}
      <LanguageSwitcher />
    </nav>
  )
}
