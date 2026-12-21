import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import MainLayout from './layouts/MainLayout'
import { SiteContentProvider } from './context/SiteContent'
import Products from './pages/Products/Products'
import Home from './pages/Home/Home'
import AdminLogin from './pages/Admin/AdminLogin'
const AdminDashboard = lazy(() => import('./pages/Admin/AdminDashboard'))

export default function App() {
  return (
    <LanguageProvider>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<Suspense fallback={<p role="status">Loading?</p>}><AdminDashboard /></Suspense>} />
        <Route path="*" element={<SiteContentProvider><MainLayout>
          <Routes><Route path="/products" element={<Products />} /><Route path="*" element={<Home />} /></Routes>
        </MainLayout></SiteContentProvider>} />
      </Routes>
    </LanguageProvider>
  )
}
