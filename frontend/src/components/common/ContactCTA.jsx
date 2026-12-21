import { Phone, MessageCircle } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { useSiteContent } from '../../hooks/useSiteContent'
import WhatsAppButton from './WhatsAppButton'

export default function ContactCTA() {
  const { language } = useLanguage()
  const { settings: COMPANY } = useSiteContent()
  return (
    <section className="bg-[#064675] py-16 text-white">
      <div className="mx-auto flex w-[min(1180px,calc(100%-40px))] items-center justify-between gap-6 max-[980px]:items-start max-[980px]:flex-col max-[640px]:w-[calc(100%-28px)]">
        <div>
          <h2 className="mb-2 text-[38px] font-bold">{language === 'en' ? 'Let’s discuss your requirement' : 'आपल्या गरजांवर चर्चा करूया'}</h2>
          <p className="text-[#cfe0eb]">{language === 'en' ? 'Contact Trinord for product and solution enquiries.' : 'उत्पादन आणि समाधान चौकशीसाठी Trinord शी संपर्क साधा.'}</p>
        </div>
        <div className="flex gap-2.5 max-[640px]:w-full max-[640px]:flex-col max-[640px]:items-stretch">
          <a className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#f58220] px-5 font-extrabold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#dd7316]" href={`tel:${COMPANY.phoneLinks[0]}`}><Phone size={18} /> {COMPANY.phones[0]}</a>
          <WhatsAppButton className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-white/70 bg-transparent px-5 font-extrabold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10"><MessageCircle size={18} /> WhatsApp</WhatsAppButton>
        </div>
      </div>
    </section>
  )
}
