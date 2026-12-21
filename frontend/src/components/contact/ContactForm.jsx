import { useState } from 'react'
import { useLanguage } from '../../hooks/useLanguage'
import { submitEnquiry } from '../../services/enquiryService'

export default function ContactForm() {
  const { language } = useLanguage()
  const [status, setStatus] = useState('')

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      await submitEnquiry(data)
      form.reset()
      setStatus('sent')
    } catch { setStatus('failed') }
  }

  return (
    <form className="grid gap-[14px] border border-[#f0dfcf] bg-white p-8 shadow-sm" onSubmit={submit}>
      <div className="grid gap-[7px]"><label className="text-[13px] font-extrabold text-[#064675]">{language === 'en' ? 'Name' : 'नाव'} *</label><input className="w-full rounded-[3px] border border-[#dce4ea] bg-white px-[14px] py-[13px] outline-none focus:border-[#064675]" name="name" required minLength={2} maxLength={100} /></div>
      <div className="grid gap-[7px]"><label className="text-[13px] font-extrabold text-[#064675]">{language === 'en' ? 'Phone' : 'फोन'} *</label><input className="w-full rounded-[3px] border border-[#dce4ea] bg-white px-[14px] py-[13px] outline-none focus:border-[#064675]" name="phone" type="tel" required minLength={7} maxLength={20} pattern="[0-9+\s\(\)\-]{7,20}" /></div>
      <div className="grid gap-[7px]"><label className="text-[13px] font-extrabold text-[#064675]">{language === 'en' ? 'Email' : 'ई-मेल'}</label><input className="w-full rounded-[3px] border border-[#dce4ea] bg-white px-[14px] py-[13px] outline-none focus:border-[#064675]" name="email" type="email" /></div>
      <div className="grid gap-[7px]"><label className="text-[13px] font-extrabold text-[#064675]">{language === 'en' ? 'Subject' : 'विषय'} *</label><input className="w-full rounded-[3px] border border-[#dce4ea] bg-white px-[14px] py-[13px] outline-none focus:border-[#064675]" name="subject" required minLength={2} maxLength={180} /></div>
      <div className="grid gap-[7px]"><label className="text-[13px] font-extrabold text-[#064675]">{language === 'en' ? 'Message' : 'संदेश'} *</label><textarea className="min-h-[140px] w-full resize-y rounded-[3px] border border-[#dce4ea] bg-white px-[14px] py-[13px] outline-none focus:border-[#064675]" name="message" required minLength={10} maxLength={3000} /></div>
      <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#064675] px-5 font-extrabold text-white transition hover:bg-[#09283e]" type="submit" disabled={status === 'sending'}>{status === 'sending' ? '?' : language === 'en' ? 'Submit Enquiry' : 'चौकशी पाठवा'}</button>
      {status === 'failed' && <p role="alert" className="text-[#b42318]">{language === 'en' ? 'Unable to submit. Please check the fields or call us.' : '????? ?????? ??? ????. ????? ????? ????? ????? ??? ???.'}</p>}
      {status === 'sent' && <p role="status" className="text-[#198754]">{language === 'en' ? 'Thank you. Your enquiry has been submitted.' : 'धन्यवाद. तुमची चौकशी पाठवली आहे.'}</p>}
    </form>
  )
}
