import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight, Inbox, Mail, MailOpen, Phone, RefreshCw, Trash2 } from 'lucide-react'
import { adminRequest } from '../../services/api'
import { Alert, ConfirmDelete, Empty, Heading, Loading, Modal, SearchBox } from './shared'

const date = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export function EnquiryList({ items }) {
  return (
    <div className="adm-inbox">
      <div className="adm-inbox-row adm-labels"><span>Customer</span><span>Subject</span><span>Received</span><span>Status</span></div>
      {items.map(item => (
        <Link className="adm-inbox-row" key={item._id} to={'/admin#enquiries/' + item._id}>
          <div className="adm-customer">
            <span className="adm-avatar">{item.name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase()}</span>
            <span><strong>{item.name}</strong><small>{item.phone}</small></span>
          </div>
          <span className="adm-subject">{item.subject}</span>
          <time dateTime={item.createdAt}>{date.format(new Date(item.createdAt))}</time>
          <span className={'adm-badge ' + (item.isRead ? '' : 'unread')}>{item.isRead ? 'Read' : 'Unread'}</span>
          <ChevronRight size={16} />
        </Link>
      ))}
    </div>
  )
}

function Message({ id, close, changed }) {
  const [item, setItem] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    adminRequest('enquiries/' + id, { signal: controller.signal }).then(setItem)
      .catch(e => { if (!controller.signal.aborted) setError(e.message) })
    return () => controller.abort()
  }, [id])
  async function mark() {
    setBusy(true)
    try {
      const saved = await adminRequest('enquiries/' + id + '/read', { method: 'PATCH', body: { isRead: !item.isRead } })
      setItem(saved)
      changed(saved.isRead ? 'Marked as read.' : 'Marked as unread.')
      close()
    } catch (err) { setError(err.message); setBusy(false) }
  }
  async function remove() {
    await adminRequest('enquiries/' + id, { method: 'DELETE' })
    changed('Enquiry deleted.')
    close()
  }
  if (deleting) return <ConfirmDelete name={item.subject} onDelete={remove} onClose={() => setDeleting(false)} />
  return (
    <Modal title="Enquiry details" onClose={close} busy={busy}>
      <div className="adm-body">
        <Alert>{error}</Alert>
        {!item && !error && <Loading />}
        {item && <>
          <div className="adm-message-head">
            <strong>{item.name}</strong>
            <small>{new Date(item.createdAt).toLocaleString('en-IN')}</small>
          </div>
          <div className="adm-actions">
            <a className="adm-link" href={'tel:' + item.phone.replace(/[^+0-9]/g, '')}><Phone />{item.phone}</a>
            {item.email && <a className="adm-link" href={'mailto:' + item.email + '?subject=' + encodeURIComponent('Re: ' + item.subject)}><Mail />{item.email}</a>}
          </div>
          <div className="adm-message"><h3>{item.subject}</h3><p>{item.message}</p></div>
        </>}
      </div>
      {item && <footer>
        <button className="adm-btn remove" onClick={() => setDeleting(true)} disabled={busy}><Trash2 />Delete</button>
        <button className="adm-btn primary" onClick={mark} disabled={busy}>{item.isRead ? <Mail /> : <MailOpen />}{item.isRead ? 'Mark unread' : 'Mark read'}</button>
      </footer>}
    </Modal>
  )
}

export default function Enquiries({ selected, onChange }) {
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [revision, setRevision] = useState(0)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const limit = 10

  useEffect(() => {
    const controller = new AbortController()
    const query = new URLSearchParams({ q: search, status, page, limit })
    const timer = setTimeout(async () => {
      setLoading(true)
      setError('')
      try {
        const result = await adminRequest('enquiries?' + query, { signal: controller.signal })
        if (controller.signal.aborted) return
        if (!result.items.length && page > 1) setPage(Math.max(1, Math.ceil(result.count / limit)))
        else setData(result)
      } catch (err) { if (!controller.signal.aborted) setError(err.message) }
      finally { if (!controller.signal.aborted) setLoading(false) }
    }, search ? 250 : 0)
    return () => { clearTimeout(timer); controller.abort() }
  }, [search, status, page, revision])

  const refresh = message => { setRevision(value => value + 1); onChange(message) }
  return (
    <>
      <Heading title="Enquiries" subtitle={data ? data.total + ' messages · ' + data.unread + ' unread' : 'Customer messages from the contact form.'}>
        <button className="adm-btn" onClick={() => refresh('')} disabled={loading}><RefreshCw className={loading ? 'adm-spin' : ''} />Refresh</button>
      </Heading>
      <div className="adm-toolbar">
        <SearchBox value={search} onChange={value => { setSearch(value); setPage(1) }} placeholder="Search enquiries" />
        <select aria-label="Filter by read status" value={status} onChange={e => { setStatus(e.target.value); setPage(1) }}>
          <option value="">All messages</option><option value="unread">Unread</option><option value="read">Read</option>
        </select>
      </div>
      <Alert>{error}</Alert>
      {!data && !error && <Loading />}
      {data && <section className="adm-card" aria-busy={loading}>
        {data.items.length ? <EnquiryList items={data.items} /> : <Empty icon={Inbox} title={search || status ? 'No matching enquiries' : 'No enquiries yet'} text={search || status ? 'Try a different search or filter.' : 'Messages submitted through the contact form appear here.'} />}
        {data.count > limit && <footer className="adm-paging">
          <span>Page {page} of {Math.ceil(data.count / limit)}</span>
          <button className="adm-btn" disabled={loading || page <= 1} onClick={() => setPage(page - 1)}><ArrowLeft />Previous</button>
          <button className="adm-btn" disabled={loading || page * limit >= data.count} onClick={() => setPage(page + 1)}>Next<ArrowRight /></button>
        </footer>}
      </section>}
      {selected && <Message key={selected} id={selected} close={() => navigate('/admin#enquiries', { replace: true })} changed={refresh} />}
    </>
  )
}
