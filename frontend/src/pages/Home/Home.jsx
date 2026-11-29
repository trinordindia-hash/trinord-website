import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import { solutions } from '../../data/solutions'
import { products } from '../../data/products'
import { galleryImages } from '../../data/gallery'
import SafeImage from '../../components/common/SafeImage'
import ContactCTA from '../../components/common/ContactCTA'
import SolutionGrid from '../../components/solutions/SolutionGrid'
import FeaturedProducts from '../../components/home/FeaturedProducts'

export default function Home() {
  useEffect(() => { document.title = 'TRINORD PVT. LTD. | Corporate Solutions' }, [])
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <>
      <section className="hero">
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
      </section>
      <section className="section">
        <div className="container grid-2">
          <motion.div className="feature-image" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <SafeImage src="/assets/brochure/Smart%20Home%20Security%20System.png" alt="Trinord security and networking solutions" />
          </motion.div>
          <div>
            <div className="eyebrow">{language === 'en' ? 'Company Profile' : 'कंपनी प्रोफाइल'}</div>
            <h2 className="section-title">{language === 'en' ? 'Technology and security solutions' : 'तंत्रज्ञान आणि सुरक्षा समाधान'}</h2>
            <p className="section-copy">TRINORD PVT. LTD. presents the security, networking, software, access, communication, audio, computing and asset services shown in the brochure.</p>
            <Link className="card-link" to="/about">{t.learnMore}<ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
      <section className="section section-light">
        <div className="container">
          <div className="eyebrow">{language === 'en' ? 'Our Capabilities' : 'आमची क्षमता'}</div>
          <h2 className="section-title">{language === 'en' ? 'Our Business Areas' : 'आमचे व्यवसाय क्षेत्र'}</h2>
          <p className="section-copy">{language === 'en' ? 'A diversified portfolio designed to serve institutional, public and community requirements.' : 'संस्थात्मक, सार्वजनिक आणि सामुदायिक गरजा पूर्ण करण्यासाठी विविध उत्पादने.'}</p>
          <SolutionGrid solutions={solutions} language={language} learnMore={t.learnMore} />
        </div>
      </section>
      <FeaturedProducts products={products} language={language} title={t.featured} viewDetails={t.viewDetails} />
      <section className="section section-light">
        <div className="container">
          <div className="eyebrow">{language === 'en' ? 'Our Approach' : 'आमचा दृष्टिकोन'}</div>
          <h2 className="section-title">{t.why}</h2>
          <div className="why-grid">
            <div className="why-item"><h3>{language === 'en' ? 'Diverse solution portfolio' : 'विविध समाधान पोर्टफोलिओ'}</h3><p>{language === 'en' ? 'Products across multiple practical sectors presented in one corporate catalogue.' : 'एकाच कॉर्पोरेट कॅटलॉगमध्ये अनेक व्यावहारिक क्षेत्रातील उत्पादने.'}</p></div>
            <div className="why-item"><h3>{language === 'en' ? 'Clear product enquiries' : 'स्पष्ट उत्पाद चौकशी'}</h3><p>{language === 'en' ? 'Direct WhatsApp and phone enquiries help customers discuss the right solution.' : 'थेट WhatsApp आणि फोन चौकशी ग्राहकांना योग्य समाधान चर्चा करण्यास मदत करते.'}</p></div>
            <div className="why-item"><h3>{language === 'en' ? 'Editable company content' : 'संपादनीय कंपनी माहिती'}</h3><p>{language === 'en' ? 'Business information is maintained clearly and can be confirmed or updated through the administration area.' : 'व्यावसायिक माहिती स्पष्टपणे व्यवस्थापित असून प्रशासनाद्वारे अद्ययावत करता येते.'}</p></div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2 className="section-title">{language === 'en' ? 'From the Brochure' : 'ब्रोशर मधील झलक'}</h2>
          <div className="gallery-grid">
            {galleryImages.slice(0, 6).map(item => (
              <div className="gallery-item" key={item.image}><SafeImage src={item.image} alt={item[language]} /></div>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  )
}
