import { useEffect, useId, useRef, useState } from 'react'
import { AlertCircle, ArrowUpRight, Check, ImageIcon, LoaderCircle, Search, Trash2, Upload, X } from 'lucide-react'
import { mediaUrl } from '../../services/api'

export function Loading() {
  return <div className="adm-empty" role="status"><LoaderCircle className="adm-spin" /> Loading…</div>
}

export function Alert({ children }) {
  return children ? <div className="adm-alert" role="alert"><AlertCircle size={17} />{children}</div> : null
}

export function Empty({ title, text, icon: Icon = Search }) {
  return <div className="adm-empty"><Icon size={30} /><strong>{title}</strong>{text && <span>{text}</span>}</div>
}

export function Heading({ title, subtitle, children }) {
  return <div className="adm-heading"><div><h1>{title}</h1><p>{subtitle}</p></div>{children}</div>
}

export function PreviewLink({ section }) {
  return <a className="adm-btn" target="_blank" rel="noreferrer" href={'/#' + section}>View on site <ArrowUpRight /></a>
}

export function SearchBox({ value, onChange, placeholder }) {
  return <label className="adm-search"><Search size={17} /><input type="search" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} /></label>
}

export function ImagePreview({ src, alt = '' }) {
  const [failed, setFailed] = useState('')
  return src && failed !== src
    ? <img src={mediaUrl(src)} alt={alt} loading="lazy" onError={() => setFailed(src)} />
    : <span className="adm-missing" title={src ? 'Image unavailable' : 'No image'}><ImageIcon size={24} /></span>
}

export function ImageField({ value, onChange, file, setFile, required }) {
  const [error, setError] = useState('')
  useEffect(() => () => { if (file) URL.revokeObjectURL(file.preview) }, [file])
  function choose(e) {
    const selected = e.target.files[0]
    e.target.value = ''
    if (!selected) return
    if (selected.size > 5 * 1024 * 1024) return setError('Choose an image of 5 MB or less.')
    setFile({ data: selected, preview: URL.createObjectURL(selected) })
    setError('')
  }
  const uploaded = value?.startsWith('/api/content/media/')
  return (
    <div className="adm-media">
      <div className="adm-thumb"><ImagePreview src={file ? file.preview : value} /></div>
      <div>
        <div className="adm-actions">
          <label className="adm-btn adm-upload"><Upload />{value || file ? 'Replace image' : 'Upload image'}{required && ' *'}
            <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={choose} /></label>
          {(file || value) && <button type="button" className="adm-icon" title="Remove image" aria-label="Remove image" onClick={() => { setFile(null); onChange(''); setError('') }}><X /></button>}
        </div>
        <p className="adm-hint">{file?.data.name || 'JPG, PNG, WebP or GIF up to 5 MB'}</p>
        {!file && !uploaded && <input className="adm-input" placeholder="Or paste an image URL" aria-label="Image URL" value={value || ''} onChange={e => onChange(e.target.value.trim())} required={required} />}
        <Alert>{error}</Alert>
      </div>
    </div>
  )
}

export function Modal({ title, children, onClose, busy, small = false }) {
  const ref = useRef(null)
  const id = useId()
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { dialog.close(); document.body.style.overflow = overflow }
  }, [])
  return (
    <dialog ref={ref} aria-labelledby={id} className={'adm-modal' + (small ? ' small' : '')}
      onCancel={e => { e.preventDefault(); if (!busy) onClose() }}>
      <header><h2 id={id}>{title}</h2><button type="button" className="adm-icon" aria-label="Close" onClick={onClose} disabled={busy}><X /></button></header>
      {children}
    </dialog>
  )
}

export function ConfirmDelete({ name, onClose, onDelete }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function remove() {
    setBusy(true)
    try { await onDelete() }
    catch (e) { setError(e.message); setBusy(false) }
  }
  return (
    <Modal title="Delete permanently?" small onClose={onClose} busy={busy}>
      <div className="adm-body"><p>“{name}” will be removed. This action can’t be undone.</p><Alert>{error}</Alert></div>
      <footer><button className="adm-btn" onClick={onClose} disabled={busy}>Cancel</button>
        <button className="adm-btn danger" onClick={remove} disabled={busy}><Trash2 />{busy ? 'Deleting…' : 'Delete'}</button></footer>
    </Modal>
  )
}

export function TranslatedFields({ label, value, onChange, required = false, rows, hint, maxLength = 4000 }) {
  const Input = rows ? 'textarea' : 'input'
  return (
    <fieldset className="adm-translated">
      <legend>{label}{required && ' *'}</legend>
      {hint && <p className="adm-hint">{hint}</p>}
      <div className="adm-pair">{['en', 'mr'].map(lang => (
        <label key={lang} className="adm-field"><span>{lang === 'en' ? 'English' : 'मराठी · Marathi'}</span>
          <Input rows={rows} lang={lang} required={required && lang === 'en'} maxLength={maxLength}
            aria-label={label + (lang === 'en' ? ' in English' : ' in Marathi')} value={value?.[lang] || ''}
            onChange={e => onChange({ en: '', mr: '', ...value, [lang]: e.target.value })} />
        </label>
      ))}</div>
    </fieldset>
  )
}

export function SaveButton({ busy, disabled, label = 'Save changes' }) {
  return <button type="submit" className="adm-btn primary" disabled={busy || disabled}>{busy ? <LoaderCircle className="adm-spin" /> : <Check />}{busy ? 'Saving…' : label}</button>
}
