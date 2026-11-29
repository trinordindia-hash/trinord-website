import { useEffect, useState } from 'react'
import { products } from '../../data/products'

export default function AdminDashboard() {
  const [enquiries, setEnquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadEnquiries() {
      try {
        const token = localStorage.getItem('trinord-admin-token')
        const response = await fetch('/api/enquiries', {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        })
        const body = await response.json()
        if (controller.signal.aborted) return
        if (!response.ok) throw new Error(body.message || 'Unable to load enquiries')
        setEnquiries(body)
        setError('')
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadEnquiries()
    return () => controller.abort()
  }, [])

  if (!localStorage.getItem('trinord-admin-token')) {
    window.location.replace('/admin/login')
    return null
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="logo" style={{ color: 'white', marginBottom: 28 }}>
          <img className="logo-image" src="/assets/trinord-logo.png" alt="" />
          <span>TRINORD</span>
        </div>
        <a href="/admin">Dashboard</a>
        <a href="/admin#company">Company Content</a>
        <a href="/admin#business">Business Areas</a>
        <a href="/admin#products">Featured Products</a>
        <a href="/admin#gallery">Gallery</a>
        <a href="/admin#settings">Contact Settings</a>
        <a href="/admin#enquiries">Enquiries</a>
      </aside>
      <main className="admin-main">
        <h1 style={{ color: 'var(--navy)', marginTop: 0 }}>Admin Dashboard</h1>
        <div className="stat-grid">
          <div className="stat"><strong>{products.length}</strong><span>Featured Products</span></div>
          <div className="stat"><strong>13</strong><span>Gallery Images</span></div>
          <div className="stat"><strong>{enquiries.length}</strong><span>Enquiries</span></div>
        </div>
        <h2 id="enquiries" style={{ color: 'var(--navy)', marginTop: 36 }}>Recent Enquiries</h2>
        {loading ? <p role="status">Loading enquiries…</p> : error ? (
          <p role="alert" style={{ color: '#b42318' }}>{error}</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead><tr><th>Name</th><th>Phone</th><th>Subject</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                {enquiries.map((enquiry, index) => (
                  <tr key={enquiry._id || index}>
                    <td>{enquiry.name}</td>
                    <td>{enquiry.phone}</td>
                    <td>{enquiry.subject}</td>
                    <td>{enquiry.createdAt ? new Date(enquiry.createdAt).toLocaleDateString() : '-'}</td>
                    <td>{enquiry.isRead ? 'Read' : 'Unread'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}
