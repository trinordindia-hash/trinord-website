import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { ArrowLeft, ArrowRight, ChevronDown, MessageCircle, Pause, Phone, Play } from 'lucide-react'
import HeroBanner from '../../components/common/HeroBanner'
import WhatsAppButton from '../../components/common/WhatsAppButton'
import { heroSectors } from '../../data/heroSectors'
import { useLanguage } from '../../hooks/useLanguage'
import { useSiteContent } from '../../hooks/useSiteContent'
import { translations } from '../../translations'
import { localize } from '../../data/siteSettings'
import './showcase.css'

const interval = 7500
const cameraPhoto = '/assets/security-hero.webp'
const firePhoto = '/assets/fire-hero.webp'

// The saved security brochure has its own headline. Keep the hero text readable.
function backdrop(slide) {
  if (slide.image === '/assets/brochure/Smart%20Home%20Security%20System.png') return cameraPhoto
  return slide.image
}

function Headline({ text }) {
  const lastSpace = text.lastIndexOf(' ')
  return lastSpace < 0 ? text : <>{text.slice(0, lastSpace + 1)}<em>{text.slice(lastSpace + 1)}</em></>
}

export default function Showcase() {
  const { language } = useLanguage()
  const t = translations[language]
  const { solutions, products, galleryImages, settings, banners } = useSiteContent()
  const slides = banners.length ? banners : [...heroSectors, ...galleryImages]
  const carousel = useRef(null)
  const visible = useInView(carousel)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const touchStart = useRef(null)
  const total = slides.length
  const active = index % (total || 1)
  const slide = slides[active]
  const isSector = heroSectors.includes(slide)
  const image = banners.length ? slide.image : backdrop(slide)
  const description = (!isSector && localize(settings.homeContent, language)) || slide.description?.[language]
    || solutions.find(area => area.image === slide.image)?.[language].description
    || products.find(product => product.image === slide.image)?.[language].description
    || localize(settings.companyIntroduction, language)
  const previewStart = Math.min(Math.floor(active / 3) * 3, Math.max(0, total - 3))

  useEffect(() => {
    if (paused || !visible || total < 2) return
    const timer = window.setTimeout(() => setIndex((active + 1) % total), interval)
    return () => window.clearTimeout(timer)
  }, [active, paused, total, visible])

  function show(next) {
    if (total > 1) setIndex((next + total) % total)
  }

  function swipe(event) {
    const start = touchStart.current
    touchStart.current = null
    if (!start) return
    const end = event.changedTouches[0]
    const dx = end.clientX - start.clientX
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.5) {
      show(active + (dx < 0 ? 1 : -1))
    }
  }

  return (
    <section id="home" ref={carousel} className={`showcase${slide.layout === 'image' ? ' artwork' : ''}`}
      aria-label={t.heroCarousel} aria-roledescription="carousel"
      onTouchStart={event => { touchStart.current = event.touches.length === 1 ? event.touches[0] : null }}
      onTouchEnd={swipe}
    >
      {banners.length ? <HeroBanner key={slide.id} banner={slide} language={language} /> : (
        <div className="showcase-stage">
          {image && <img className={`showcase-photo${isSector ? ' sector' : image === cameraPhoto ? ' camera' : image === firePhoto ? ' fire' : ''}`} key={image} src={image} alt="" fetchPriority="high" />}
          <div className="site-container showcase-copy">
            <div className="eyebrow">Trinord Pvt. Ltd.</div>
            <div key={slide.id} className="slide-intro" aria-live={paused ? 'polite' : 'off'}>
              <h1><Headline text={slide[language]} /></h1>
              <p>{description}</p>
            </div>
            <div className="hero-actions">
              {isSector
                ? <WhatsAppButton className="action action-orange" product={slide[language]}><MessageCircle size={19} />WhatsApp</WhatsAppButton>
                : <a className="action action-orange" href="#business">{t.explore}<ArrowRight size={19} /></a>}
              <a className="action action-outline" href="#contact"><Phone size={17} />{t.contact}</a>
            </div>
          </div>
        </div>
      )}
      {total > 1 && (
        <div className="site-container showcase-controls">
          <div className="slide-transport">
            <button type="button" aria-label={t.previousSlide} onClick={() => show(active - 1)}><ArrowLeft /></button>
            <button type="button" aria-label={t.nextSlide} onClick={() => show(active + 1)}><ArrowRight /></button>
            <label className="slide-number">
              <strong>{String(active + 1).padStart(2, '0')}</strong> / {String(total).padStart(2, '0')} <ChevronDown size={14} />
              <select aria-label={t.heroCarouselSlides} value={active} onChange={event => show(Number(event.target.value))}>
                {slides.map((item, i) => <option key={item.id} value={i}>{i + 1}. {item[language]}</option>)}
              </select>
            </label>
            <div className="slide-progress" aria-hidden="true">
              {visible && !paused && <span key={active} style={{ animationDuration: interval + 'ms' }} />}
            </div>
            <button type="button" className="slide-pause"
              aria-label={paused ? (language === 'en' ? 'Play slideshow' : 'स्लाइडशो सुरू करा') : (language === 'en' ? 'Pause slideshow' : 'स्लाइडशो थांबवा')}
              onClick={() => setPaused(value => !value)}>
              {paused ? <Play /> : <Pause />}
            </button>
          </div>
          <div className="slide-previews" role="group" aria-label={t.heroCarouselSlides}>
            {slides.slice(previewStart, previewStart + 3).map((item, i) => (
              <button type="button" key={item.id} aria-pressed={active === previewStart + i}
                aria-label={`${t.goToSlide} ${previewStart + i + 1}: ${item[language]}`}
                onClick={() => show(previewStart + i)}>
                {item.image ? <img src={banners.length ? item.image : backdrop(item)} alt="" /> : previewStart + i + 1}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
