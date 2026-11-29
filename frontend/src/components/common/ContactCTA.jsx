import { Phone, MessageCircle } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { COMPANY } from '../../utils/constants'
import WhatsAppButton from './WhatsAppButton'

export default function ContactCTA() {
  const { language } = useLanguage()
  return (
    <section className="cta">
      <div className="container cta-inner">
        <div>
          <h2>{language === 'en' ? 'Let’s discuss your requirement' : 'आपल्या गरजांवर चर्चा करूया'}</h2>
          <p>{language === 'en' ? 'Contact Trinord for product and solution enquiries.' : 'उत्पादन आणि समाधान चौकशीसाठी Trinord शी संपर्क साधा.'}</p>
        </div>
        <div className="cta-actions">
          <a className="btn btn-primary" href={`tel:${COMPANY.phoneLinks[0]}`}><Phone size={18} /> {COMPANY.phones[0]}</a>
          <WhatsAppButton className="btn btn-outline"><MessageCircle size={18} /> WhatsApp</WhatsAppButton>
        </div>
      </div>
    </section>
  )
}
