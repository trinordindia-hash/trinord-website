import { useLanguage } from '../../hooks/useLanguage'

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()
  return (
    <div className="language" aria-label="Language">
      <button type="button" className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button>
      <button type="button" className={language === 'mr' ? 'active' : ''} onClick={() => setLanguage('mr')}>मराठी</button>
    </div>
  )
}
