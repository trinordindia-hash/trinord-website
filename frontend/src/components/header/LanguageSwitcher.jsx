import { useLanguage } from '../../hooks/useLanguage'

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()
  return (
    <div className="flex items-center overflow-hidden rounded border border-[#dfe6ec]" aria-label="Language">
      <button type="button" className={`h-9 cursor-pointer border-0 px-[9px] text-xs font-extrabold ${language === 'en' ? 'bg-[#064675] text-white' : 'bg-white text-[#71808e]'}`} onClick={() => setLanguage('en')}>EN</button>
      <button type="button" className={`h-9 cursor-pointer border-0 px-[9px] text-xs font-extrabold ${language === 'mr' ? 'bg-[#064675] text-white' : 'bg-white text-[#71808e]'}`} onClick={() => setLanguage('mr')}>मराठी</button>
    </div>
  )
}
