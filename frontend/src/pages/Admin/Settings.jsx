import { useState } from 'react'
import { Mail, MapPin, MessageCircle, Phone, Plus, X } from 'lucide-react'
import { adminRequest } from '../../services/api'
import { officeLocation } from '../../utils/constants'
import { Alert, Heading, PreviewLink, SaveButton, TranslatedFields } from './shared'

const content = [
  ['homeContent', 'Homepage message', 'Used on the gallery slideshow only. Hero banners have their own text.', 3],
  ['companyIntroduction', 'Company introduction', 'The company profile shown in About Us.', 6],
  ['vision', 'Vision', 'Shown below the introduction when filled in.', 3],
  ['mission', 'Mission', 'Shown below the vision when filled in.', 3],
]
function fields(settings, company) {
  if (company) return Object.fromEntries(content.map(([key]) => [key, settings[key] || { en: '', mr: '' }]))
  const { phones, whatsapp, email, address } = settings
  return { phones, whatsapp, email, address }
}

export default function Settings({ settings, company, onSave }) {
  const initial = fields(settings, company)
  const [draft, setDraft] = useState(initial)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const dirty = JSON.stringify(draft) !== JSON.stringify(initial)
  const set = (key, value) => setDraft(previous => ({ ...previous, [key]: value }))

  async function save(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      const body = company ? draft : { ...draft, whatsapp: draft.whatsapp.replace(/[\s()-]/g, '') }
      const saved = await adminRequest('content/settings', { method: 'PUT', body })
      setDraft(fields(saved, company))
      onSave(saved)
    } catch (err) { setError(err.message) }
    finally { setSaving(false) }
  }
  return (
    <>
      <Heading title={company ? 'Company Content' : 'Contact Settings'} subtitle={company
        ? 'Edit the homepage and company profile. Empty Marathi fields use the English text.'
        : 'Update the contact page, map, footer and quick contact links.'}>
        <PreviewLink section={company ? 'about' : 'contact'} />
      </Heading>
      <form onSubmit={save} className="adm-settings">
        <fieldset className="adm-card" disabled={saving}>
          {company ? content.map(([key, label, hint, rows]) => (
            <TranslatedFields key={key} label={label} value={draft[key]} hint={hint} rows={rows}
              required={key === 'companyIntroduction'} onChange={value => set(key, value)} />
          )) : <>
            <div className="adm-contact-group">
              <h2><Phone />Phone numbers</h2>
              <p className="adm-hint">The first number is used for the main call button.</p>
              {draft.phones.map((number, index) => (
                <div className="adm-phone" key={index}>
                  <label className="adm-field">{index === 0 ? 'Support' : index === 1 ? 'Business' : 'Additional number'} *
                    <input type="tel" required minLength={7} maxLength={25} value={number}
                      onChange={e => set('phones', draft.phones.map((phone, i) => i === index ? e.target.value : phone))} />
                  </label>
                  {draft.phones.length > 1 && <button type="button" className="adm-icon remove" aria-label={'Remove phone ' + (index + 1)}
                    onClick={() => set('phones', draft.phones.filter((_, i) => i !== index))}><X /></button>}
                </div>
              ))}
              {draft.phones.length < 10 && <button className="adm-link" type="button" onClick={() => set('phones', [...draft.phones, ''])}><Plus />Add phone number</button>}
            </div>
            <div className="adm-contact-group adm-pair">
              <label className="adm-field"><span><Mail />Email address *</span><input type="email" value={draft.email} required maxLength={254} onChange={e => set('email', e.target.value)} /></label>
              <label className="adm-field"><span><MessageCircle />WhatsApp number *</span><input type="tel" value={draft.whatsapp} required maxLength={25} onChange={e => set('whatsapp', e.target.value)} /><small>Include the country code, e.g. +91.</small></label>
            </div>
            <div className="adm-contact-group">
              <label className="adm-field"><span><MapPin />Business address *</span>
                <textarea value={draft.address} required rows={3} maxLength={600} onChange={e => set('address', e.target.value)} />
              </label>
              <a className="adm-link" target="_blank" rel="noreferrer" href={officeLocation(draft.address).mapUrl}>Check location on Google Maps</a>
            </div>
          </>}
          <Alert>{error}</Alert>
          <footer>
            <button className="adm-btn" type="button" disabled={!dirty} onClick={() => { setDraft(initial); setError('') }}>Discard changes</button>
            <SaveButton busy={saving} disabled={!dirty} />
          </footer>
        </fieldset>
      </form>
    </>
  )
}
