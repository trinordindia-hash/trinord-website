import { Link } from 'react-router-dom'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import { COMPANY } from '../../utils/constants'
export default function Footer() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="logo" to="/" style={{ color: 'white' }}>
              <img className="logo-image" src="/assets/trinord-logo.png" alt="" />
              <span>TRINORD</span>
            </Link>
            <p style={{ maxWidth: 290, lineHeight: 1.7 }}>“ध्यास लोकउन्नतीचा.. संकल्प नव्या भारताचा..”</p>
          </div>
          <div>
            <h4>{language === 'en' ? 'Company' : 'कंपनी'}</h4>
            <Link to="/about">{t.nav[1]}</Link>
            <Link to="/business">{t.nav[2]}</Link>
            <Link to="/gallery">{t.nav[4]}</Link>
          </div>
          <div>
            <h4>{language === 'en' ? 'Explore' : 'जाणून घ्या'}</h4>
            <Link to="/products">{t.nav[3]}</Link>
            <Link to="/contact">{t.nav[5]}</Link>
          </div>
          <div>
            <h4>{language === 'en' ? 'Contact' : 'संपर्क'}</h4>
            {COMPANY.phones.map((phone, index) => (
              <a key={phone} href={`tel:${COMPANY.phoneLinks[index]}`}>{phone}</a>
            ))}
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            <p>{COMPANY.address}</p>
            <p>GSTIN: {COMPANY.gstin}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {COMPANY.name}</span>
          <span>GSTIN: {COMPANY.gstin}</span>
        </div>
      </div>
    </footer>
  )
}
