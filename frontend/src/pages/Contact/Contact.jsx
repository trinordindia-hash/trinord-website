import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { useSiteContent } from '../../hooks/useSiteContent'
import ContactForm from '../../components/contact/ContactForm'
import OfficeMap from '../../components/contact/OfficeMap'
import WhatsAppButton from '../../components/common/WhatsAppButton'

export default function Contact() {
  const { language } = useLanguage()
  const en = language === 'en'
  const { settings } = useSiteContent()

  return (
    <section id="contact" className="site-section contact">
      <div className="site-container contact-layout">
        <div>
          <div className="eyebrow">{en ? 'Contact us' : 'संपर्क साधा'}</div>
          <h2 className="section-heading">{en ? 'Talk to our team' : 'आमच्या टीमशी बोला'}</h2>
          <p className="contact-copy">{en ? 'Tell us what you need or ask about a product.' : 'तुमची गरज सांगा किंवा उत्पादनाविषयी चौकशी करा.'}</p>
          <div className="contact-details">
            {settings.phones.map((phone, index) => (
              <div key={phone + index}>
                <Phone />
                <div><strong>{index === 0 ? (en ? 'Support' : 'सपोर्ट') : (en ? 'Business' : 'व्यवसाय')}</strong>
                  <a href={`tel:${settings.phoneLinks[index]}`}>{phone}</a></div>
              </div>
            ))}
            <div><Mail /><a href={`mailto:${settings.email}`}>{settings.email}</a></div>
            <div><MapPin /><a href={settings.location.mapUrl} target="_blank" rel="noreferrer">{settings.address}</a></div>
          </div>
          <WhatsAppButton className="action action-navy"><MessageCircle size={19} />WhatsApp</WhatsAppButton>
        </div>
        <ContactForm />
        <OfficeMap address={settings.address} location={settings.location} />
      </div>
    </section>
  )
}
