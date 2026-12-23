import { useEffect, useMemo, useState } from 'react'
import { useLanguage } from '../../hooks/useLanguage'
import { useSiteContent } from '../../hooks/useSiteContent'
import PageHero from '../../components/common/PageHero'
import ContactCTA from '../../components/common/ContactCTA'
import ProductCard from '../../components/common/ProductCard'

export default function Products() {
  useEffect(() => { document.title = 'Products | TRINORD PVT. LTD.' }, [])
  const { language } = useLanguage()
  const { products } = useSiteContent()
  const [filter, setFilter] = useState('all')
  const visible = filter === 'all' ? products : products.filter(product => product.category === filter)
  const categories = useMemo(() => ['all', ...new Set(products.map(product => product.category))], [products])
  const labels = {
    all: language === 'en' ? 'All' : 'सर्व',
    security: language === 'en' ? 'Security' : 'सुरक्षा',
    networking: language === 'en' ? 'Networking' : 'नेटवर्किंग',
    software: language === 'en' ? 'Software' : 'सॉफ्टवेअर',
    interactive: language === 'en' ? 'Interactive Panel' : 'इंटरॅक्टिव्ह पॅनल',
    'attendance-pos': language === 'en' ? 'Attendance & POS' : 'अटेंडन्स आणि POS',
    'access-communication': language === 'en' ? 'Access & Communication' : 'प्रवेश आणि संवाद',
    'audio-gaming': language === 'en' ? 'Audio & Gaming' : 'ऑडिओ आणि गेमिंग',
    'asset-services': language === 'en' ? 'Asset Services' : 'अॅसेट सेवा',
  }

  return (
    <>
      <PageHero
        eyebrow={language === 'en' ? 'Product Catalogue' : 'उत्पादन कॅटलॉग'}
        title={language === 'en' ? 'Products' : 'उत्पादने'}
        copy={language === 'en' ? 'Browse security, networking, software and workplace equipment.' : 'सुरक्षा, नेटवर्किंग, सॉफ्टवेअर आणि कार्यालयीन उपकरणे पहा.'}
      />
      <section className="py-[clamp(2rem,4vw,3.5rem)]">
        <div className="site-container">
          <label className="mb-6 grid grid-cols-1 gap-2 text-sm font-bold text-[#064675] sm:hidden">
            {language === 'en' ? 'Category' : 'श्रेणी'}
            <select className="min-h-12 w-full rounded border border-[#dce4ea] bg-white px-3 text-base font-normal" value={filter} onChange={event => setFilter(event.target.value)}>
              {categories.map(category => <option key={category} value={category}>{labels[category] || category}</option>)}
            </select>
          </label>
          <div className="category-filters mb-8 hidden flex-wrap gap-2 sm:flex">
            {categories.map(category => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                className="min-h-11 max-w-full cursor-pointer rounded-full border px-3 py-2 text-sm font-bold transition"
                onClick={() => setFilter(category)}
              >
                {labels[category] || category}
              </button>
            ))}
          </div>
          <div className="catalogue-grid">
            {visible.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  )
}
