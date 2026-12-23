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
    <form className="enquiry-form" onSubmit={submit}>
      <div><label htmlFor="enquiry-name">{language === 'en' ? 'Name' : 'नाव'} *</label><input id="enquiry-name" name="name" required minLength={2} maxLength={100} /></div>
      <div><label htmlFor="enquiry-phone">{language === 'en' ? 'Phone' : 'फोन'} *</label><input id="enquiry-phone" name="phone" type="tel" required minLength={7} maxLength={20} pattern="[0-9+\s\(\)\-]{7,20}" /></div>
      <div><label htmlFor="enquiry-email">{language === 'en' ? 'Email' : 'ई-मेल'}</label><input id="enquiry-email" name="email" type="email" /></div>
      <div><label htmlFor="enquiry-subject">{language === 'en' ? 'Subject' : 'विषय'} *</label><input id="enquiry-subject" name="subject" required minLength={2} maxLength={180} /></div>
      <div><label htmlFor="enquiry-message">{language === 'en' ? 'Message' : 'संदेश'} *</label><textarea id="enquiry-message" name="message" required minLength={10} maxLength={3000} /></div>
      <button className="action action-navy" type="submit" disabled={status === 'sending'}>{status === 'sending' ? (language === 'en' ? 'Sending…' : 'पाठवत आहे…') : language === 'en' ? 'Submit Enquiry' : 'चौकशी पाठवा'}</button>
      {status === 'failed' && <p role="alert" className="text-[#b42318]">{language === 'en' ? 'Unable to submit. Please check the fields or call us.' : 'चौकशी पाठवता आली नाही. कृपया माहिती तपासा किंवा फोन करा.'}</p>}
      {status === 'sent' && <p role="status" className="text-[#198754]">{language === 'en' ? 'Thank you. Your enquiry has been submitted.' : 'धन्यवाद. तुमची चौकशी पाठवली आहे.'}</p>}
    </form>
  )
}
