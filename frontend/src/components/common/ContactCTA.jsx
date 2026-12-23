import { Phone, MessageCircle } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { useSiteContent } from '../../hooks/useSiteContent'
import WhatsAppButton from './WhatsAppButton'

export default function ContactCTA() {
  const { language } = useLanguage()
  const { settings: COMPANY } = useSiteContent()
  return (
    <section className="contact-cta py-10 text-white md:py-16">
      <div className="site-container flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="mb-2 text-[clamp(1.75rem,4vw,2.375rem)] leading-tight font-bold text-balance">{language === 'en' ? 'Need help choosing?' : 'आपल्या गरजांवर चर्चा करूया'}</h2>
          <p className="text-[#cfe0eb]">{language === 'en' ? 'Contact Trinord for product and solution enquiries.' : 'उत्पादन आणि समाधान चौकशीसाठी Trinord शी संपर्क साधा.'}</p>
        </div>
        <div className="flex max-w-full shrink-0 flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
          <a className="action action-orange" href={`tel:${COMPANY.phoneLinks[0]}`}><Phone size={18} /> {COMPANY.phones[0]}</a>
          <WhatsAppButton className="action action-outline"><MessageCircle size={18} /> WhatsApp</WhatsAppButton>
        </div>
      </div>
    </section>
  )
}
