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
    <form className="contact-form" onSubmit={submit}>
      <div className="field"><label>{language === 'en' ? 'Name' : 'नाव'} *</label><input name="name" required minLength={2} /></div>
      <div className="field"><label>{language === 'en' ? 'Phone' : 'फोन'} *</label><input name="phone" required pattern="[0-9+\s()-]{7,20}" /></div>
      <div className="field"><label>{language === 'en' ? 'Email' : 'ई-मेल'}</label><input name="email" type="email" /></div>
      <div className="field"><label>{language === 'en' ? 'Subject' : 'विषय'} *</label><input name="subject" required /></div>
      <div className="field"><label>{language === 'en' ? 'Message' : 'संदेश'} *</label><textarea name="message" required minLength={10} /></div>
      <button className="btn btn-navy" type="submit">{language === 'en' ? 'Submit Enquiry' : 'चौकशी पाठवा'}</button>
      {sent && <p style={{ color: '#198754' }}>{language === 'en' ? 'Thank you. Your enquiry has been submitted.' : 'धन्यवाद. तुमची चौकशी पाठवली आहे.'}</p>}
    </form>
  )
}
