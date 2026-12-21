import { useEffect, useState } from 'react'
import { apiRequest, mediaUrl } from '../services/api'
import { localize, siteSettings } from '../data/siteSettings'
import { Content } from '../hooks/useSiteContent'

function mapItem(row) {
  const copy = lang => ({
    title: localize(row.name, lang),
    name: localize(row.name, lang),
    short: localize(row.shortDescription, lang),
    description: localize(row.description, lang),
  })
  return { ...row, id: row._id, image: mediaUrl(row.imageUrl), en: copy('en'), mr: copy('mr') }
}

function mapSlide(row) {
  return {
    id: row._id, image: mediaUrl(row.imageUrl), en: row.title.en, mr: localize(row.title, 'mr'),
    description: { en: localize(row.description, 'en'), mr: localize(row.description, 'mr') },
  }
}

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let controller
    async function load() {
      controller?.abort()
      controller = new AbortController()
      const { signal } = controller
      try {
        const [areas, items, photos, saved] = await Promise.all(
          ['business-areas', 'products', 'gallery', 'settings'].map(key => apiRequest('/api/content/public/' + key, { signal })))
        if (signal.aborted) return
        setContent({
          solutions: areas.map(mapItem), products: items.map(mapItem),
          galleryImages: photos.map(mapSlide), settings: siteSettings(saved),
        })
      } catch {
        // Never bring deleted brochure entries back when a request fails.
        if (!signal.aborted) setFailed(true)
      }
    }
    function onVisible() { if (!document.hidden) load() }
    load()
    document.addEventListener('visibilitychange', onVisible)
    return () => { controller.abort(); document.removeEventListener('visibilitychange', onVisible) }
  }, [attempt])
  if (!content && failed) return (
    <main className="grid min-h-screen place-content-center justify-items-center gap-4 p-6 text-center">
      <img src="/assets/trinord-logo.png" className="size-16 rounded-full" alt="Trinord" />
      <p role="alert">We couldn’t load the website. Please try again.</p>
      <button className="rounded bg-[#064675] px-5 py-3 text-white" onClick={() => { setFailed(false); setAttempt(value => value + 1) }}>Retry</button>
    </main>
  )
  if (!content) return <div className="grid min-h-screen place-items-center" role="status"><img src="/assets/trinord-logo.png" className="size-16 rounded-full" alt="Loading Trinord" /></div>
  return <Content.Provider value={content}>{children}</Content.Provider>
}
