import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ImagePlus, Pencil, Plus, Star, Trash2, Upload, X } from 'lucide-react'
import { adminRequest } from '../../services/api'
import { Alert, ConfirmDelete, Empty, Heading, ImagePreview, Modal, SaveButton, SearchBox, TranslatedFields } from './shared'

const config = {
  business: { path: 'business-areas', title: 'Business Areas', noun: 'business area', subtitle: 'Manage the services shown in Our Business Areas.' },
  products: { path: 'products', title: 'Featured Products', noun: 'product', subtitle: 'Publish products and choose which ones appear on the homepage.' },
  gallery: { path: 'gallery', title: 'Gallery', noun: 'image', subtitle: 'Published images appear in the homepage slideshow and gallery.' },
}
const blankText = { en: '', mr: '' }
const slugify = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
function titleOf(item) { return item.name?.en || item.title?.en || 'Untitled' }

function ImageField({ value, onChange, file, setFile, required }) {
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

function Editor({ type, item, categories, close, onSave }) {
  const { path, noun } = config[type]
  const gallery = type === 'gallery'
  const business = type === 'business'
  const titleKey = gallery ? 'title' : 'name'
  const [draft, setDraft] = useState(() => item || {
    [titleKey]: blankText, description: blankText, active: true, imageUrl: '',
    ...(business ? { slug: '', shortDescription: blankText } : { category: gallery ? 'General' : '' }),
    ...(type === 'products' && { featured: true }),
  })
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [customSlug, setCustomSlug] = useState(Boolean(item))
  const set = (field, value) => setDraft(prev => ({ ...prev, [field]: value }))

  async function save(event) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const record = { ...draft }
      for (const key of ['_id', '__v', 'updatedAt', 'createdAt', 'deleted']) delete record[key]
      let body = record
      if (file) {
        body = new FormData()
        body.append('record', JSON.stringify(record))
        body.append('image', file.data)
      }
      const saved = await adminRequest('content/' + path + (item ? '/' + item._id : ''), { method: item ? 'PUT' : 'POST', body })
      onSave(saved)
    } catch (err) { setError(err.message); setBusy(false) }
  }

  return (
    <Modal title={(item ? 'Edit ' : 'Add ') + noun} busy={busy} onClose={close}>
      <form onSubmit={save}>
        <fieldset disabled={busy} className="adm-body">
          <ImageField value={draft.imageUrl} onChange={url => set('imageUrl', url)} file={file} setFile={setFile} required={gallery} />
          <TranslatedFields label={gallery ? 'Image title' : 'Name'} value={draft[titleKey]} required maxLength={180}
            onChange={text => { set(titleKey, text); if (business && !customSlug) set('slug', slugify(text.en)) }} />
          {business ? (
            <label className="adm-field">Slug *
              <input required value={draft.slug} maxLength={120} pattern="[a-z0-9]+(-[a-z0-9]+)*" title="Lowercase words separated by hyphens"
                onChange={e => { setCustomSlug(true); set('slug', e.target.value.toLowerCase()) }} />
            </label>
          ) : (
            <label className="adm-field">Category *
              <input required list="adm-categories" placeholder="Choose or enter a category" maxLength={100} value={draft.category} onChange={e => set('category', e.target.value)} />
              <datalist id="adm-categories">{categories.map(cat => <option key={cat} value={cat} />)}</datalist>
            </label>
          )}
          {business && <TranslatedFields label="Short description" rows={2} value={draft.shortDescription} onChange={text => set('shortDescription', text)} />}
          <TranslatedFields label={gallery ? 'Slideshow caption' : 'Description'} rows={3} value={draft.description} onChange={text => set('description', text)} />
          <div className="adm-actions">
            <label className="adm-check"><input type="checkbox" checked={draft.active} onChange={e => set('active', e.target.checked)} />Published</label>
            {type === 'products' && <label className="adm-check"><input type="checkbox" checked={draft.featured} onChange={e => set('featured', e.target.checked)} />Featured on homepage</label>}
          </div>
          <p className="adm-hint">Blank Marathi fields use the English text.</p>
          <Alert>{error}</Alert>
        </fieldset>
        <footer><button type="button" disabled={busy} className="adm-btn" onClick={close}>Cancel</button><SaveButton busy={busy} label={item ? 'Save changes' : 'Add ' + noun} /></footer>
      </form>
    </Modal>
  )
}

export default function Collection({ type, selected, items, business, onChange }) {
  const { title, subtitle, noun, path } = config[type]
  const navigate = useNavigate()
  const base = '/admin#' + type
  const close = () => navigate(base, { replace: true })
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [category, setCategory] = useState('')
  const [removing, setRemoving] = useState(null)
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const categories = [...new Set(items.map(item => item.category).filter(Boolean))].sort()
  const choices = type === 'products' ? [...new Set([...business.map(area => area.slug), ...categories])] : categories
  const visible = items.filter(item =>
    (!status || (status === 'featured' ? item.featured && item.active : item.active === (status === 'published'))) &&
    (!category || item.category === category) &&
    [titleOf(item), item.name?.mr, item.title?.mr, item.slug, item.category].join(' ').toLowerCase().includes(search.trim().toLowerCase()))
  const editing = items.find(item => item._id === selected)
  const gallery = type === 'gallery'

  function save(saved) {
    onChange(editing ? items.map(item => item._id === saved._id ? saved : item) : [saved, ...items], editing ? 'Changes saved.' : 'Added successfully.')
    setSearch(''); setCategory(''); setStatus('')
    close()
  }
  async function toggle(item) {
    setBusy(item._id)
    setError('')
    try {
      const saved = await adminRequest('content/' + path + '/' + item._id, { method: 'PUT', body: { active: !item.active } })
      onChange(items.map(row => row._id === saved._id ? saved : row), saved.active ? 'Published to the website.' : 'Hidden from the website.')
    } catch (err) { setError(err.message) }
    finally { setBusy('') }
  }
  async function remove() {
    await adminRequest('content/' + path + '/' + removing._id, { method: 'DELETE' })
    onChange(items.filter(item => item._id !== removing._id), 'Deleted successfully.')
    if (category && !items.some(item => item._id !== removing._id && item.category === category)) setCategory('')
    setRemoving(null)
  }
  return (
    <>
      <Heading title={title} subtitle={subtitle}>
        <Link className="adm-btn primary" to={base + '/new'}>{gallery ? <ImagePlus /> : <Plus />}Add {noun}</Link>
      </Heading>
      <div className="adm-toolbar">
        <SearchBox value={search} onChange={setSearch} placeholder={'Search ' + title.toLowerCase()} />
        {type !== 'business' && <select aria-label="Filter by category" value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">All categories</option>{categories.map(cat => <option key={cat}>{cat}</option>)}
        </select>}
        <select aria-label="Filter by status" value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">All statuses</option><option value="published">Published</option><option value="hidden">Hidden</option>
          {type === 'products' && <option value="featured">Featured</option>}
        </select>
        <span>{visible.length} of {items.length}</span>
      </div>
      <Alert>{error}</Alert>
      {!visible.length ? <div className="adm-card"><Empty title={items.length ? 'No matching items' : 'Nothing here yet'} text={items.length ? 'Try a different search or filter.' : 'Use the add button to create your first entry.'} /></div> :
        <div className={gallery ? 'adm-gallery' : 'adm-card adm-records'}>
          {visible.map(item => {
            const name = titleOf(item)
            const action = item.active ? 'Hide' : 'Publish'
            return (
              <article key={item._id} className={gallery ? 'adm-card adm-tile' : 'adm-row'}>
                <Link className="adm-thumb" to={base + '/' + item._id} aria-label={'Preview and edit ' + name}><ImagePreview src={item.imageUrl} /></Link>
                <div className="adm-record-copy">
                  <Link to={base + '/' + item._id}>{name}</Link>
                  <p>{item.category || item.slug}{item.featured && <span className="adm-feature"><Star size={13} /> Featured</span>}</p>
                </div>
                <span className={'adm-badge ' + (item.active ? 'live' : '')}>{item.active ? 'Published' : 'Hidden'}</span>
                <div className="adm-actions">
                  <button className="adm-icon" disabled={Boolean(busy)} onClick={() => toggle(item)} title={action} aria-label={action + ' ' + name}>{item.active ? <EyeOff /> : <Eye />}</button>
                  <Link className="adm-icon" title="Edit" aria-label={'Edit ' + name} to={base + '/' + item._id}><Pencil /></Link>
                  <button className="adm-icon remove" title="Delete" aria-label={'Delete ' + name} onClick={() => setRemoving(item)}><Trash2 /></button>
                </div>
              </article>
            )
          })}
        </div>}
      {(selected === 'new' || editing) && <Editor key={selected} type={type} item={editing} categories={choices} onSave={save} close={close} />}
      {removing && <ConfirmDelete name={titleOf(removing)} onClose={() => setRemoving(null)} onDelete={remove} />}
    </>
  )
}
