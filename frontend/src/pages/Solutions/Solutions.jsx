import { useEffect } from 'react'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import { solutions } from '../../data/solutions'
import PageHero from '../../components/common/PageHero'
import ContactCTA from '../../components/common/ContactCTA'
import WhatsAppButton from '../../components/common/WhatsAppButton'
import SafeImage from '../../components/common/SafeImage'

export default function Solutions() {
  useEffect(() => { document.title = 'Our Business | TRINORD PVT. LTD.' }, [])
  const { language } = useLanguage()

  return (
    <>
      <PageHero
        eyebrow={language === 'en' ? 'Our Capabilities' : 'आमची क्षमता'}
        title={language === 'en' ? 'Our Business' : 'आमचा व्यवसाय'}
        copy={language === 'en' ? 'A focused overview of Trinord’s represented product and solution sectors.' : 'Trinord ने प्रतिनिधित्व केलेल्या उत्पादन आणि समाधान क्षेत्रांचा विहंगावलोकन.'}
      />
      <section className="section">
        <div className="container">
          {solutions.map((area, index) => (
            <article id={area.slug} key={area.slug} className="grid-2" style={{ marginBottom: 70 }}>
              <div className="feature-image"><SafeImage src={area.image} alt={area[language].title} /></div>
              <div>
                <div className="eyebrow">{String(index + 1).padStart(2, '0')}</div>
                <h2 className="section-title" style={{ fontSize: 'clamp(30px,4vw,44px)' }}>{area[language].title}</h2>
                <p className="section-copy">{area[language].description}</p>
                <WhatsAppButton className="btn btn-primary"><span>{translations[language].enquire}</span></WhatsAppButton>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactCTA />
    </>
  )
}
