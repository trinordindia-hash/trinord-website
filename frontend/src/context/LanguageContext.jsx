import { useEffect, useMemo, useState } from 'react'

import { LanguageContext } from '../hooks/useLanguage'

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('trinord-language') || 'en')
  useEffect(() => {
    localStorage.setItem('trinord-language', language)
    document.documentElement.lang = language
  }, [language])
  const value = useMemo(() => ({ language, setLanguage }), [language])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
