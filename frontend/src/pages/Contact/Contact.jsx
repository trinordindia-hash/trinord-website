import { useEffect } from 'react'
import { Phone, Mail, MapPin } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { useSiteContent } from '../../hooks/useSiteContent'
import PageHero from '../../components/common/PageHero'
import ContactForm from '../../components/contact/ContactForm'
import WhatsAppButton from '../../components/common/WhatsAppButton'

export default function Contact() {
  useEffect(() => { document.title = 'Contact Us | TRINORD PVT. LTD.' }, [])
  const { language } = useLanguage()
  const { settings: COMPANY } = useSiteContent()

  return (
    <>
      <PageHero
        eyebrow={language === 'en' ? 'Get in Touch' : 'संपर्क साधा'}
        title={language === 'en' ? 'Contact Us' : 'संपर्क'}
        copy={language === 'en' ? 'Send an enquiry or contact the Trinord team directly.' : 'चौकशी पाठवा किंवा Trinord टीमशी थेट संपर्क साधा.'}
      />
      <section className="bg-[#fff8f1] py-[88px] max-[640px]:py-[58px]">
        <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[0.8fr_1.2fr] gap-[50px] max-[980px]:grid-cols-1 max-[640px]:w-[calc(100%-28px)]">
          <div>
            <h2 className="mb-[18px] text-[38px] font-bold text-[#064675]">{language === 'en' ? 'Contact Information' : 'संपर्क माहिती'}</h2>
            <div className="border-l-4 border-[#f58220] bg-white p-8 shadow-sm">
              <div className="my-[18px] flex gap-3"><MapPin className="shrink-0 text-[#f58220]" /><span>{COMPANY.address}</span></div>
              {COMPANY.phones.map((phone, index) => (
                <div className="my-[18px] flex gap-3" key={phone + index}>
                  <Phone className="shrink-0 text-[#f58220]" />
                  <span className="font-semibold">{index === 0 ? (language === 'en' ? 'Support' : 'सपोर्ट') : (language === 'en' ? 'Business' : 'व्यवसाय')}:</span>
                  <a href={`tel:${COMPANY.phoneLinks[index]}`}>{phone}</a>
                </div>
              ))}
              <div className="my-[18px] flex gap-3"><Mail className="shrink-0 text-[#f58220]" /><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div>
            </div>
            <WhatsAppButton className="mt-[18px] inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#f58220] px-5 font-extrabold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#dd7316]">
              <span>WhatsApp</span>
            </WhatsAppButton>
          </div>
          <ContactForm />
        </div>
        <div className="mx-auto mt-[50px] w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
          <iframe className="h-[360px] w-full border-0 shadow-md" title="Trinord location" src={'https://www.google.com/maps?q=' + encodeURIComponent(COMPANY.address) + '&output=embed'} loading="lazy" />
        </div>
      </section>
    </>
  )
}
