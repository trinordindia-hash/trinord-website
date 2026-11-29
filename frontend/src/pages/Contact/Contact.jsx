import { useEffect } from 'react'
import { Phone, Mail, MapPin } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { COMPANY } from '../../utils/constants'
import PageHero from '../../components/common/PageHero'
import ContactForm from '../../components/contact/ContactForm'
import WhatsAppButton from '../../components/common/WhatsAppButton'

export default function Contact() {
  useEffect(() => { document.title = 'Contact Us | TRINORD PVT. LTD.' }, [])
  const { language } = useLanguage()

  return (
    <>
      <PageHero
        eyebrow={language === 'en' ? 'Get in Touch' : 'संपर्क साधा'}
        title={language === 'en' ? 'Contact Us' : 'संपर्क'}
        copy={language === 'en' ? 'Send an enquiry or contact the Trinord team directly.' : 'चौकशी पाठवा किंवा Trinord टीमशी थेट संपर्क साधा.'}
      />
      <section className="section">
        <div className="container contact-grid">
          <div>
            <h2 className="section-title" style={{ fontSize: 38 }}>{language === 'en' ? 'Contact Information' : 'संपर्क माहिती'}</h2>
            <div className="contact-info">
              <div className="contact-row"><MapPin /><span>{COMPANY.address}</span></div>
              {COMPANY.phones.map((phone, index) => (
                <div className="contact-row" key={phone}><Phone /><a href={`tel:${COMPANY.phoneLinks[index]}`}>{phone}</a></div>
              ))}
              <div className="contact-row"><Mail /><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div>
              <div className="contact-row"><span>GSTIN: {COMPANY.gstin}</span></div>
            </div>
            <WhatsAppButton className="btn btn-primary" >
              <span style={{ marginTop: 18 }}>WhatsApp</span>
            </WhatsAppButton>
          </div>
          <ContactForm />
        </div>
        <div className="container" style={{ marginTop: 50 }}>
          <iframe title="Trinord location" src="https://www.google.com/maps?q=Savedi,Ahilyanagar,Maharashtra&output=embed" width="100%" height="360" style={{ border: 0 }} loading="lazy" />
        </div>
      </section>
    </>
  )
}
