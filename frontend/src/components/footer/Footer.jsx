import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../hooks/useLanguage'
import { useSiteContent } from '../../hooks/useSiteContent'
import { navigationSections } from '../../data/navigation'
import { translations } from '../../translations'

export default function Footer() {
  const { language } = useLanguage()
  const { settings } = useSiteContent()
  const en = language === 'en'
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-layout">
          <div>
            <Link className="wordmark" to="/#home">
              <img src="/assets/trinord-logo.png" alt="" />
              <span>TRINORD <small>PRIVATE LIMITED</small><sup aria-hidden="true">®</sup></span>
            </Link>
            <p>{en ? 'Security, networking and workplace technology.' : 'सुरक्षा, नेटवर्किंग आणि कार्यालयीन तंत्रज्ञान.'}</p>
          </div>
          <div className="footer-links">
            <h3>{en ? 'Explore' : 'अधिक माहिती'}</h3>
            {navigationSections.map((id, index) =>
              <Link key={id} to={id === 'products' ? '/products' : '/#' + id}>{translations[language].nav[index]}</Link>
            )}
          </div>
          <div className="footer-contact">
            <h3>{en ? 'Contact' : 'संपर्क'}</h3>
            {settings.phones.map((phone, index) => (
              <a key={phone + index} href={`tel:${settings.phoneLinks[index]}`}>{phone}</a>
            ))}
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
            <p><a href={settings.location.mapUrl} target="_blank" rel="noreferrer">{settings.address}</a></p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {settings.name} · {en ? 'Since 2022' : '२०२२ पासून'}</span>
          <span>GSTIN {settings.gstin}</span>
          <a href="#root" aria-label={en ? 'Back to top' : 'वर जा'}><ArrowUp size={18} /></a>
        </div>
      </div>
    </footer>
  )
}
