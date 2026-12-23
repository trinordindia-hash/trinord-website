import { useLanguage } from '../../hooks/useLanguage'

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()
  return (
    <div className="flex w-fit shrink-0 items-center overflow-hidden rounded border border-[#dfe6ec] max-lg:mt-2" role="group" aria-label="Language">
      <button type="button" className={`h-11 min-w-11 cursor-pointer px-3 text-sm font-bold lg:h-10 ${language === 'en' ? 'bg-[#064675] text-white' : 'bg-white text-[#526878]'}`} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
      <button type="button" className={`h-11 min-w-11 cursor-pointer px-3 text-sm font-bold lg:h-10 ${language === 'mr' ? 'bg-[#064675] text-white' : 'bg-white text-[#526878]'}`} aria-pressed={language === 'mr'} onClick={() => setLanguage('mr')}>मराठी</button>
    </div>
  )
}
