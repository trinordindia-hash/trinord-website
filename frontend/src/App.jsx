import { Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import MainLayout from './layouts/MainLayout'
import AdminLayout from './layouts/AdminLayout'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Solutions from './pages/Solutions/Solutions'
import Products from './pages/Products/Products'
import Gallery from './pages/Gallery/Gallery'
import Contact from './pages/Contact/Contact'
import NotFound from './pages/NotFound/NotFound'
import AdminLogin from './pages/Admin/AdminLogin'
import AdminDashboard from './pages/Admin/AdminDashboard'

export default function App() {
  return (
    <LanguageProvider>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
        <Route
          path="*"
          element={
            <MainLayout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/business" element={<Solutions />} />
                <Route path="/products" element={<Products />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </MainLayout>
          }
        />
      </Routes>
    </LanguageProvider>
  )
}
