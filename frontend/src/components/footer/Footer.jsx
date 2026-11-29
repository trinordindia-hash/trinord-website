import { Link } from 'react-router-dom'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import { COMPANY } from '../../utils/constants'
export default function Footer() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <footer className="bg-[#09283e] py-16 pb-6 text-[#d3dfe7]">
      <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
        <div className="grid grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-10 max-[980px]:grid-cols-2 max-[640px]:grid-cols-1">
          <div>
            <Link className="flex items-center gap-2 text-[27px] font-black tracking-[-0.04em] text-white" to="/">
              <img className="size-[42px] shrink-0 rounded-full object-cover" src="/assets/trinord-logo.png" alt="" />
              <span className="text-[#f58220]">TRINORD</span>
            </Link>
            <p className="max-w-[290px] leading-[1.7]">COMMITMENT OF SATISFACTION!</p>
          </div>
          <div>
            <h4 className="mb-[18px] font-bold text-white">{language === 'en' ? 'Company' : 'कंपनी'}</h4>
            <Link className="my-2 block text-sm hover:text-white" to="/about">{t.nav[1]}</Link>
            <Link className="my-2 block text-sm hover:text-white" to="/business">{t.nav[2]}</Link>
            <Link className="my-2 block text-sm hover:text-white" to="/gallery">{t.nav[4]}</Link>
          </div>
          <div>
            <h4 className="mb-[18px] font-bold text-white">{language === 'en' ? 'Explore' : 'जाणून घ्या'}</h4>
            <Link className="my-2 block text-sm hover:text-white" to="/products">{t.nav[3]}</Link>
            <Link className="my-2 block text-sm hover:text-white" to="/contact">{t.nav[5]}</Link>
          </div>
          <div>
            <h4 className="mb-[18px] font-bold text-white">{language === 'en' ? 'Contact' : 'संपर्क'}</h4>
            {COMPANY.phones.map((phone, index) => (
              <a className="my-2 block text-sm hover:text-white" key={phone} href={`tel:${COMPANY.phoneLinks[index]}`}>{phone}</a>
            ))}
            <a className="my-2 block text-sm hover:text-white" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            <p className="text-sm">{COMPANY.address}</p>
          </div>
        </div>
        <div className="mt-[42px] flex justify-between border-t border-white/10 pt-5 text-[13px] max-[640px]:flex-col max-[640px]:gap-2">
          <span>© {new Date().getFullYear()} {COMPANY.name}</span>
          <span>GSTIN: {COMPANY.gstin}</span>
        </div>
      </div>
    </footer>
  )
}
