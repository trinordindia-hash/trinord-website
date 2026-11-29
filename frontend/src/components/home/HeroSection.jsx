import { useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import { galleryImages } from '../../data/gallery'

export default function HeroSection() {
  const { language } = useLanguage()
  const t = translations[language]
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const timer = window.setInterval(() => {
      setActiveIndex(index => (index + 1) % galleryImages.length)
    }, 5500)

    return () => window.clearInterval(timer)
  }, [activeIndex, paused])

  function showSlide(index) {
    setActiveIndex((index + galleryImages.length) % galleryImages.length)
  }

  return (
    <section
      className="hero hero-carousel"
      aria-label={t.heroCarousel}
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-slides" aria-live="off">
        {galleryImages.map((slide, index) => (
          <div
            className={`hero-slide ${index === activeIndex ? 'is-active' : ''}`}
            key={slide.image}
            aria-hidden={index !== activeIndex}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} / ${galleryImages.length}`}
          >
            <img src={slide.image} alt={index === activeIndex ? slide[language] : ''} />
          </div>
        ))}
      </div>
      <div className="container hero-content">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="eyebrow" style={{ color: '#f58220' }}>TRINORD PVT. LTD.</div>
          <h1>{t.heroTitle}</h1>
          <p>{t.heroText}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/business">{t.explore}<ArrowRight size={18} /></Link>
            <Link className="btn btn-outline" to="/contact">{t.contact}</Link>
          </div>
        </motion.div>
      </div>
      <div className="hero-carousel-controls">
        <button className="hero-carousel-arrow" type="button" aria-label={t.previousSlide} onClick={() => showSlide(activeIndex - 1)}>
          <ChevronLeft size={20} />
        </button>
        <div className="hero-carousel-dots" role="group" aria-label={t.heroCarouselSlides}>
          {galleryImages.map((slide, index) => (
            <button
              className={`hero-carousel-dot ${index === activeIndex ? 'is-active' : ''}`}
              key={slide.image}
              type="button"
              aria-label={`${t.goToSlide} ${index + 1}: ${slide[language]}`}
              aria-pressed={index === activeIndex}
              onClick={() => showSlide(index)}
            />
          ))}
        </div>
        <button className="hero-carousel-arrow" type="button" aria-label={t.nextSlide} onClick={() => showSlide(activeIndex + 1)}>
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  )
}
