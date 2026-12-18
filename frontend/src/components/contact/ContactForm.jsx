import { useState } from 'react'
import { useLanguage } from '../../hooks/useLanguage'
import { submitEnquiry } from '../../services/enquiryService'

export default function ContactForm() {
  const { language } = useLanguage()
  const [sent, setSent] = useState(false)

  async function submit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    try {
      await submitEnquiry(data)
      setSent(true)
      event.currentTarget.reset()
    } catch (error) {
      setSent(false)
      alert(language === 'en' ? 'Unable to submit. Please call or WhatsApp us.' : 'सबमिट करता आले नाही. कृपया कॉल किंवा WhatsApp करा.')
    }
  }

  return (
    <form className="grid gap-[14px] border border-[#f0dfcf] bg-white p-8 shadow-sm" onSubmit={submit}>
      <div className="grid gap-[7px]"><label className="text-[13px] font-extrabold text-[#064675]">{language === 'en' ? 'Name' : 'नाव'} *</label><input className="w-full rounded-[3px] border border-[#dce4ea] bg-white px-[14px] py-[13px] outline-none focus:border-[#064675]" name="name" required minLength={2} /></div>
      <div className="grid gap-[7px]"><label className="text-[13px] font-extrabold text-[#064675]">{language === 'en' ? 'Phone' : 'फोन'} *</label><input className="w-full rounded-[3px] border border-[#dce4ea] bg-white px-[14px] py-[13px] outline-none focus:border-[#064675]" name="phone" required pattern="[0-9+\s()-]{7,20}" /></div>
      <div className="grid gap-[7px]"><label className="text-[13px] font-extrabold text-[#064675]">{language === 'en' ? 'Email' : 'ई-मेल'}</label><input className="w-full rounded-[3px] border border-[#dce4ea] bg-white px-[14px] py-[13px] outline-none focus:border-[#064675]" name="email" type="email" /></div>
      <div className="grid gap-[7px]"><label className="text-[13px] font-extrabold text-[#064675]">{language === 'en' ? 'Subject' : 'विषय'} *</label><input className="w-full rounded-[3px] border border-[#dce4ea] bg-white px-[14px] py-[13px] outline-none focus:border-[#064675]" name="subject" required /></div>
      <div className="grid gap-[7px]"><label className="text-[13px] font-extrabold text-[#064675]">{language === 'en' ? 'Message' : 'संदेश'} *</label><textarea className="min-h-[140px] w-full resize-y rounded-[3px] border border-[#dce4ea] bg-white px-[14px] py-[13px] outline-none focus:border-[#064675]" name="message" required minLength={10} /></div>
      <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#064675] px-5 font-extrabold text-white transition hover:bg-[#09283e]" type="submit">{language === 'en' ? 'Submit Enquiry' : 'चौकशी पाठवा'}</button>
      {sent && <p className="text-[#198754]">{language === 'en' ? 'Thank you. Your enquiry has been submitted.' : 'धन्यवाद. तुमची चौकशी पाठवली आहे.'}</p>}
    </form>
  )
}
