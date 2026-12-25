import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, Megaphone, Pencil, Plus, Trash2 } from 'lucide-react'
import HeroBanner from '../../components/common/HeroBanner'
import { heroSectors } from '../../data/heroSectors'
import { adminRequest } from '../../services/api'
import { Alert, ConfirmDelete, Heading, ImageField, ImagePreview, Loading, PreviewLink, SaveButton, TranslatedFields } from './shared'

const base = '/admin#banners'
const endpoint = 'content/hero-banners'
const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })
const dateText = value => dateFormat.format(new Date(value))
const blank = { en: '', mr: '' }

function inputDate(value) {
  if (!value) return ''
  const date = new Date(value)
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
}

function status(item, now) {
  if (!item.active) return 'Hidden'
  if (item.startsAt && Date.parse(item.startsAt) > now) return 'Scheduled'
  if (item.endsAt && Date.parse(item.endsAt) <= now) return 'Expired'
  return 'Live'
}

function schedule(item) {
  if (item.startsAt && item.endsAt) return dateText(item.startsAt) + ' – ' + dateText(item.endsAt)
  if (item.startsAt) return 'From ' + dateText(item.startsAt)
  if (item.endsAt) return 'Until ' + dateText(item.endsAt)
  return 'No time limit'
}

function BannerEditor({ item, nextPosition, onSave }) {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [])
  const [draft, setDraft] = useState(() => ({
    kind: 'advertisement', layout: 'overlay', imageUrl: '', title: blank, description: blank,
    buttonLabel: blank, linkUrl: '', position: nextPosition, active: true,
    ...item, startsAt: inputDate(item?.startsAt), endsAt: inputDate(item?.endsAt),
  }))
  const [file, setFile] = useState(null)
  const [language, setLanguage] = useState('en')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const set = (field, value) => setDraft(previous => ({ ...previous, [field]: value }))
  const artwork = draft.layout === 'image'
  const preview = { ...draft, imageUrl: file?.preview || draft.imageUrl }
  const rangeError = draft.startsAt && draft.endsAt && draft.startsAt >= draft.endsAt

  async function save(event) {
    event.preventDefault()
    if (rangeError) return
    setBusy(true)
    setError('')
    try {
      const { title, description, kind, layout, linkUrl, buttonLabel, active, imageUrl, position, startsAt, endsAt } = draft
      const record = {
        title, description, kind, layout, linkUrl: linkUrl.trim(), buttonLabel, active, imageUrl,
        position: Number(position),
        startsAt: startsAt ? new Date(startsAt).toISOString() : null,
        endsAt: endsAt ? new Date(endsAt).toISOString() : null,
      }
      let body = record
      if (file) {
        body = new FormData()
        body.append('record', JSON.stringify(record))
        body.append('image', file.data)
      }
      const saved = await adminRequest(endpoint + (item ? '/' + item._id : ''), { method: item ? 'PUT' : 'POST', body })
      onSave(saved)
    } catch (err) { setError(err.message); setBusy(false) }
  }

  return (
    <>
      <div><Link className="adm-link" to={base}><ArrowLeft />Hero Banners</Link></div>
      <Heading title={item ? 'Edit banner' : 'Add banner'} subtitle="Choose an image, a destination and when the banner should appear." />
      <form className="adm-banner-editor" onSubmit={save}>
        <fieldset className="adm-card adm-body" disabled={busy}>
          <div className="adm-pair">
            <label className="adm-field">Banner type
              <select className="adm-input" value={draft.kind} onChange={e => set('kind', e.target.value)}>
                <option value="advertisement">Advertisement</option><option value="offer">Offer</option>
              </select>
            </label>
            <label className="adm-field">Layout
              <select className="adm-input" value={draft.layout} onChange={e => set('layout', e.target.value)}>
                <option value="overlay">Photo with text</option><option value="image">Image only</option>
              </select>
            </label>
          </div>
          <ImageField value={draft.imageUrl} onChange={value => set('imageUrl', value)} file={file} setFile={setFile} required />
          <p className="adm-hint">{artwork
            ? 'The full artwork is shown without cropping. Choose this for a finished ad.'
            : 'Use a wide photo with the subject on the right. Text appears on the left.'}</p>
          <TranslatedFields label={artwork ? 'Image description' : 'Headline'} required maxLength={120} value={draft.title}
            hint={artwork ? 'Used by screen readers and in your banner list.' : 'Leave Marathi blank to use the English text.'}
            onChange={text => set('title', text)} />
          {!artwork && <TranslatedFields label="Offer details" rows={3} maxLength={400} value={draft.description} onChange={text => set('description', text)} />}
          <label className="adm-field">Destination link
            <input type="text" placeholder="#contact, /products or https://…" maxLength={2048} value={draft.linkUrl} onChange={e => set('linkUrl', e.target.value)} />
            <small>{artwork ? 'The whole image becomes clickable when you add a link.' : 'Add a link to show a button on the banner.'}</small>
          </label>
          {!artwork && draft.linkUrl.trim() && <TranslatedFields label="Button text" maxLength={40} hint="Defaults to Learn more." value={draft.buttonLabel} onChange={text => set('buttonLabel', text)} />}
          <div className="adm-pair">
            <label className="adm-field">Start time<input type="datetime-local" value={draft.startsAt} onChange={e => set('startsAt', e.target.value)} /></label>
            <label className="adm-field">End time<input type="datetime-local" value={draft.endsAt} onChange={e => set('endsAt', e.target.value)} /></label>
          </div>
          <p className="adm-hint">Times use {Intl.DateTimeFormat().resolvedOptions().timeZone}. Leave either field blank for no restriction.</p>
          <Alert>{rangeError && 'End time must be later than start time.'}</Alert>
          <div className="adm-pair">
            <label className="adm-field">Display order
              <input type="number" min="1" max="9999" step="1" required value={draft.position} onChange={e => set('position', e.target.value)} />
              <small>Lower numbers appear first.</small>
            </label>
            <label className="adm-check"><input type="checkbox" checked={draft.active} onChange={e => set('active', e.target.checked)} />Published</label>
          </div>
        </fieldset>
        <section className="adm-card adm-banner-preview">
          <div className="adm-card-head">
            <h2>Preview</h2>
            <div className="adm-language">{['en', 'mr'].map(lang =>
              <button key={lang} type="button" aria-pressed={language === lang} onClick={() => setLanguage(lang)}>{lang === 'en' ? 'EN' : 'मराठी'}</button>)}</div>
          </div>
          {preview.imageUrl
            ? <HeroBanner banner={preview} language={language} preview />
            : <div className="adm-empty"><Megaphone /><strong>Preview your banner</strong><span>Upload a photo or paste an image URL.</span></div>}
          <div className="adm-body">
            <p>{!draft.active ? 'Hidden from the homepage.' : draft.startsAt || draft.endsAt ? schedule(draft) : 'Goes live as soon as you save.'}</p>
            <Alert>{error}</Alert>
            <div className="adm-actions">
              <SaveButton busy={busy} disabled={Boolean(rangeError)} label={item ? 'Save changes' : 'Save banner'} />
              <Link className="adm-btn" to={base}>Cancel</Link>
            </div>
          </div>
        </section>
      </form>
    </>
  )
}

export default function HeroBanners({ selected, gallery, notify }) {
  const navigate = useNavigate()
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')
  const [removing, setRemoving] = useState(null)
  const [busy, setBusy] = useState(false)
  const [now, setNow] = useState(Date.now)
  const [version, setVersion] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    adminRequest(endpoint, { signal: controller.signal })
      .then(rows => { if (!controller.signal.aborted) setItems(rows) })
      .catch(err => { if (!controller.signal.aborted) setError(err.message) })
    return () => controller.abort()
  }, [version])
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 15000)
    return () => clearInterval(timer)
  }, [])

  if (!items) return error
    ? <Alert>{error}<button className="adm-link" onClick={() => { setError(''); setVersion(v => v + 1) }}>Try again</button></Alert>
    : <Loading />
  const editing = items.find(item => item._id === selected)
  const live = items.filter(item => status(item, now) === 'Live')
  const galleryCount = gallery.filter(item => item.active).length

  function update(saved) {
    const rows = [saved, ...items.filter(item => item._id !== saved._id)]
    setItems(rows.sort((a, b) => a.position - b.position || Date.parse(b.createdAt) - Date.parse(a.createdAt)))
    setNow(Date.now())
    setError('')
    notify('Banner saved.')
  }
  async function toggle(item) {
    setBusy(true)
    try {
      update(await adminRequest(endpoint + '/' + item._id, { method: 'PUT', body: { active: !item.active } }))
    } catch (err) { setError(err.message) }
    finally { setBusy(false) }
  }
  async function remove() {
    await adminRequest(endpoint + '/' + removing._id, { method: 'DELETE' })
    setItems(items.filter(item => item._id !== removing._id))
    setRemoving(null)
    notify('Banner deleted.')
  }
  if (selected === 'new' || editing) return (
    <BannerEditor key={selected} item={editing} nextPosition={Math.min(9999, (items.at(-1)?.position || 0) + 1)}
      onSave={saved => { update(saved); navigate(base, { replace: true }) }} />
  )

  return (
    <>
      <Heading title="Hero Banners" subtitle="Manage advertisements and offers at the top of the homepage.">
        <div className="adm-actions"><PreviewLink section="home" /><Link className="adm-btn primary" to={base + '/new'}><Plus />Add banner</Link></div>
      </Heading>
      <Alert>{error || (selected && 'Banner not found.')}</Alert>
      {!live.length && <div className="adm-card adm-banner-fallback">
        <div className="adm-thumb"><ImagePreview src={heroSectors[0].image} /></div>
        <div><h2>Homepage slideshow is live</h2>
          <p>The slideshow contains {heroSectors.length} sector slides and {galleryCount} gallery images. Scheduled banners take their place while active.</p>
        </div>
      </div>}
      <section className="adm-card">
        <div className="adm-card-head"><h2>Homepage rotation</h2><span>{live.length} live · {items.length} total</span></div>
        {!items.length && <div className="adm-empty"><Megaphone size={30} /><strong>No banners yet</strong>
          <span>Add a finished advertisement or write an offer over a photo.</span>
          <Link className="adm-link" to={base + '/new'}><Plus />Add your first banner</Link>
        </div>}
        {items.map(item => {
          const label = item.title.en
          const state = status(item, now)
          const action = item.active ? 'Hide' : 'Publish'
          return (
            <article className="adm-row adm-banner-row" key={item._id}>
              <Link className="adm-thumb" to={base + '/' + item._id} aria-label={'Preview ' + label}><ImagePreview src={item.imageUrl} /></Link>
              <div className="adm-record-copy">
                <small>#{item.position} · {item.kind === 'offer' ? 'Offer' : 'Advertisement'}</small>
                <Link to={base + '/' + item._id}>{label}</Link>
                <p>{schedule(item)}</p>
              </div>
              <span className={'adm-badge ' + (state === 'Hidden' ? '' : state.toLowerCase())}>{state}</span>
              <div className="adm-actions">
                <button className="adm-icon" disabled={busy} title={action} aria-label={action + ' ' + label} onClick={() => toggle(item)}>{item.active ? <EyeOff /> : <Eye />}</button>
                <Link className="adm-icon" title="Edit" aria-label={'Edit ' + label} to={base + '/' + item._id}><Pencil /></Link>
                <button className="adm-icon remove" disabled={busy} title="Delete" aria-label={'Delete ' + label} onClick={() => setRemoving(item)}><Trash2 /></button>
              </div>
            </article>
          )
        })}
      </section>
      {removing && <ConfirmDelete name={removing.title.en} onClose={() => setRemoving(null)} onDelete={remove} />}
    </>
  )
}
