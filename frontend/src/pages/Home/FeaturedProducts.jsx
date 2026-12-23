import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useSiteContent } from '../../hooks/useSiteContent'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import ProductCard from '../../components/common/ProductCard'

export default function FeaturedProducts() {
  const { products } = useSiteContent()
  const { language } = useLanguage()
  const featured = products.filter(product => product.featured !== false)
  const rail = useRef(null)
  const [limits, setLimits] = useState({ start: true, end: true })

  useEffect(() => {
    const element = rail.current
    function measure() {
      const start = element.scrollLeft < 2
      const end = element.scrollLeft + element.clientWidth >= element.scrollWidth - 2
      setLimits(previous => previous.start === start && previous.end === end ? previous : { start, end })
    }
    measure()
    element.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      element.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [featured.length])

  function step(direction) {
    const element = rail.current
    const gap = parseFloat(getComputedStyle(element).columnGap)
    const distance = element.firstElementChild.offsetWidth + gap
    element.scrollBy({ left: direction * distance * Math.max(1, Math.floor((element.clientWidth + gap + 1) / distance)) })
  }

  return (
    <section id="products" className="site-section featured">
      <div className="site-container">
        <div className="section-top">
          <div>
            <div className="eyebrow">{language === 'en' ? 'Catalogue' : 'कॅटलॉग'}</div>
            <h2 className="section-heading">{translations[language].featured}</h2>
          </div>
          <div className="rail-actions">
            <Link to="/products" className="text-link">{language === 'en' ? 'View all products' : 'सर्व उत्पादने पहा'}<ArrowUpRight size={18} /></Link>
            {!(limits.start && limits.end) && <>
              <button type="button" disabled={limits.start} aria-label={language === 'en' ? 'Previous products' : 'मागील उत्पादने'} onClick={() => step(-1)}><ArrowLeft /></button>
              <button type="button" disabled={limits.end} aria-label={language === 'en' ? 'Next products' : 'पुढील उत्पादने'} onClick={() => step(1)}><ArrowRight /></button>
            </>}
          </div>
        </div>
        <div className="product-rail" ref={rail}>
          {featured.map(product => <ProductCard key={product.id} product={product} directEnquiry />)}
        </div>
      </div>
    </section>
  )
}
