import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import { products } from '../../data/products'
import PageHero from '../../components/common/PageHero'
import ContactCTA from '../../components/common/ContactCTA'
import WhatsAppButton from '../../components/common/WhatsAppButton'
import SafeImage from '../../components/common/SafeImage'

export default function Products() {
  useEffect(() => { document.title = 'Products | TRINORD PVT. LTD.' }, [])
  const { language } = useLanguage()
  const t = translations[language]
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const visible = filter === 'all' ? products : products.filter(product => product.category === filter)
  const categories = useMemo(() => ['all', ...new Set(products.map(product => product.category))], [])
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
        copy={language === 'en' ? 'Selected products represented in the Trinord brochure.' : 'Trinord ब्रोशरमध्ये दर्शवलेली निवडक उत्पादने.'}
      />
      <section className="section">
        <div className="container">
          <div className="filters">
            {categories.map(category => (
              <button key={category} type="button" className={`filter ${filter === category ? 'active' : ''}`} onClick={() => setFilter(category)}>
                {labels[category]}
              </button>
            ))}
          </div>
          <div className="product-grid">
            {visible.map(product => (
              <article className="product-card" key={product.id}>
                {product.image && <SafeImage src={product.image} alt={product[language].name} />}
                <div className="product-card-body">
                  <h3>{product[language].name}</h3>
                  <p style={{ color: '#71808e', lineHeight: 1.6 }}>{product[language].description}</p>
                  <button className="card-link" style={{ border: 0, background: 'none', padding: 0, cursor: 'pointer' }} onClick={() => setSelected(product)}>
                    {t.viewDetails}<ArrowRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {selected && (
        <div className="modal-backdrop" onMouseDown={() => setSelected(null)}>
          <div className={`modal ${selected.image ? '' : 'modal-no-image'}`} onMouseDown={event => event.stopPropagation()}>
            {selected.image && <SafeImage src={selected.image} alt={selected[language].name} />}
            <div className="modal-body">
              <button className="modal-close" type="button" onClick={() => setSelected(null)} aria-label="Close"><X /></button>
              <div className="eyebrow">{language === 'en' ? 'Product' : 'उत्पादन'}</div>
              <h2 style={{ color: 'var(--navy)', marginBottom: 10 }}>{selected[language].name}</h2>
              <p style={{ color: '#667783', lineHeight: 1.7 }}>{selected[language].description}</p>
              <WhatsAppButton product={selected[language].name} className="btn btn-primary" >
                <span style={{ marginTop: 20 }}>{t.enquire}</span>
              </WhatsAppButton>
            </div>
          </div>
        </div>
      )}
      <ContactCTA />
    </>
  )
}
