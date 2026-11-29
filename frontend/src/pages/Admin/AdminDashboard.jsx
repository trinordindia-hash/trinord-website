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
    <div className="grid min-h-screen grid-cols-[240px_1fr] bg-[#f4f6f8] max-[980px]:grid-cols-1">
      <aside className="bg-[#064675] px-5 py-7 text-white max-[980px]:hidden">
        <div className="mb-7 flex items-center gap-2 text-[27px] font-black tracking-[-0.04em] text-white">
          <img className="size-[42px] shrink-0 rounded-full object-cover" src="/assets/trinord-logo.png" alt="" />
          <span className="text-[#f58220]">TRINORD</span>
        </div>
        <a className="block px-2.5 py-3 text-[#dbe7ef]" href="/admin">Dashboard</a>
        <a className="block px-2.5 py-3 text-[#dbe7ef]" href="/admin#company">Company Content</a>
        <a className="block px-2.5 py-3 text-[#dbe7ef]" href="/admin#business">Business Areas</a>
        <a className="block px-2.5 py-3 text-[#dbe7ef]" href="/admin#products">Featured Products</a>
        <a className="block px-2.5 py-3 text-[#dbe7ef]" href="/admin#gallery">Gallery</a>
        <a className="block px-2.5 py-3 text-[#dbe7ef]" href="/admin#settings">Contact Settings</a>
        <a className="block px-2.5 py-3 text-[#dbe7ef]" href="/admin#enquiries">Enquiries</a>
      </aside>
      <main className="p-9 max-[640px]:px-[14px] max-[640px]:py-5">
        <h1 className="mt-0 font-bold text-[#064675]">Admin Dashboard</h1>
        <div className="grid grid-cols-3 gap-[18px] max-[640px]:grid-cols-1">
          <div className="border border-[#e5eaf0] bg-white p-6"><strong className="block text-[34px] text-[#064675]">{products.length}</strong><span>Featured Products</span></div>
          <div className="border border-[#e5eaf0] bg-white p-6"><strong className="block text-[34px] text-[#064675]">13</strong><span>Gallery Images</span></div>
          <div className="border border-[#e5eaf0] bg-white p-6"><strong className="block text-[34px] text-[#064675]">{enquiries.length}</strong><span>Enquiries</span></div>
        </div>
        <h2 id="enquiries" className="mt-9 font-bold text-[#064675]">Recent Enquiries</h2>
        {loading ? <p role="status">Loading enquiries…</p> : error ? (
          <p className="text-[#b42318]" role="alert">{error}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white">
              <thead><tr><th className="border-b border-[#edf1f4] p-3 text-left">Name</th><th className="border-b border-[#edf1f4] p-3 text-left">Phone</th><th className="border-b border-[#edf1f4] p-3 text-left">Subject</th><th className="border-b border-[#edf1f4] p-3 text-left">Date</th><th className="border-b border-[#edf1f4] p-3 text-left">Status</th></tr></thead>
              <tbody>
                {enquiries.map((enquiry, index) => (
                  <tr key={enquiry._id || index}>
                    <td className="border-b border-[#edf1f4] p-3">{enquiry.name}</td>
                    <td className="border-b border-[#edf1f4] p-3">{enquiry.phone}</td>
                    <td className="border-b border-[#edf1f4] p-3">{enquiry.subject}</td>
                    <td className="border-b border-[#edf1f4] p-3">{enquiry.createdAt ? new Date(enquiry.createdAt).toLocaleDateString() : '-'}</td>
                    <td className="border-b border-[#edf1f4] p-3">{enquiry.isRead ? 'Read' : 'Unread'}</td>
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
