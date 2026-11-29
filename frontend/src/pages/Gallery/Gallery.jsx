import { useEffect } from 'react'
import { useLanguage } from '../../hooks/useLanguage'
import { galleryImages } from '../../data/gallery'
import PageHero from '../../components/common/PageHero'
import ContactCTA from '../../components/common/ContactCTA'
import SafeImage from '../../components/common/SafeImage'

export default function Gallery() {
  useEffect(() => { document.title = 'Gallery | TRINORD PVT. LTD.' }, [])
  const { language } = useLanguage()

  return (
    <>
      <PageHero
        eyebrow={language === 'en' ? 'Visual Gallery' : 'व्हिज्युअल गॅलरी'}
        title={language === 'en' ? 'Gallery' : 'गॅलरी'}
        copy={language === 'en' ? 'Product and solution imagery represented in the Trinord brochure.' : 'Trinord ब्रोशरमध्ये प्रतिनिधित्व केलेल्या उत्पादन आणि समाधानांची चित्रे.'}
      />
      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {galleryImages.map(item => (
              <div className="gallery-item" key={item.image}><SafeImage src={item.image} alt={item[language]} /></div>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  )
}
