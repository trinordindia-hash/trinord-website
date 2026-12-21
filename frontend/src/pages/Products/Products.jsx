import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import { useSiteContent } from '../../hooks/useSiteContent'
import PageHero from '../../components/common/PageHero'
import ContactCTA from '../../components/common/ContactCTA'
import WhatsAppButton from '../../components/common/WhatsAppButton'
import SafeImage from '../../components/common/SafeImage'

export default function Products() {
  useEffect(() => { document.title = 'Products | TRINORD PVT. LTD.' }, [])
  const { language } = useLanguage()
  const t = translations[language]
  const { products } = useSiteContent()
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const visible = filter === 'all' ? products : products.filter(product => product.category === filter)
  const categories = useMemo(() => ['all', ...new Set(products.map(product => product.category))], [products])
  const labels = {
    all: language === 'en' ? 'All' : 'सर्व',
    security: language === 'en' ? 'Security' : 'सुरक्षा',
    networking: language === 'en' ? 'Networking' : 'नेटवर्किंग',
    software: language === 'en' ? 'Software' : 'सॉफ्टवेअर',
    interactive: language === 'en' ? 'Interactive Panel' : 'इंटरॅक्टिव्ह पॅनल',
    'attendance-pos': language === 'en' ? 'Attendance & POS' : 'अटेंडन्स आणि POS',
    'access-communication': language === 'en' ? 'Access & Communication' : 'प्रवेश आणि संवाद',
    'audio-gaming': language === 'en' ? 'Audio & Gaming' : 'ऑडिओ आणि गेमिंग',
    'asset-services': language === 'en' ? 'Asset Services' : 'अॅसेट सेवा',
  }

  return (
    <>
      <PageHero
        eyebrow={language === 'en' ? 'Product Catalogue' : 'उत्पादन कॅटलॉग'}
        title={language === 'en' ? 'Products' : 'उत्पादने'}
        copy={language === 'en' ? 'Selected products represented in the Trinord brochure.' : 'Trinord ब्रोशरमध्ये दर्शवलेली निवडक उत्पादने.'}
      />
      <section className="py-[88px] max-[640px]:py-[58px]">
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
          <div className="my-[30px] flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                type="button"
                className={`rounded-[3px] border px-[14px] py-[9px] transition ${filter === category ? 'border-[#064675] bg-[#064675] text-white' : 'border-[#dce4ea] bg-white text-[#5f6f7c] hover:border-[#064675]'}`}
                onClick={() => setFilter(category)}
              >
                {labels[category] || category}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-[18px] max-[980px]:grid-cols-2 max-[640px]:grid-cols-1">
            {visible.map(product => (
              <article className="border border-[#e1e7ed] bg-white" key={product.id}>
                {product.image && <SafeImage className="h-[220px] w-full bg-[#f5f7fa] object-contain" src={product.image} alt={product[language].name} />}
                <div className="p-5">
                  <h3 className="mb-2.5 font-bold text-[#064675]">{product[language].name}</h3>
                  <p className="leading-[1.6] text-[#71808e]">{product[language].description}</p>
                  <button className="mt-4 inline-flex items-center gap-1.5 border-0 bg-transparent p-0 text-[13px] font-extrabold text-[#f58220] hover:underline" onClick={() => setSelected(product)}>
                    {t.viewDetails}<ArrowRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {selected && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-[#051e30]/75 p-5" onMouseDown={() => setSelected(null)}>
          <div className={`grid max-h-[90vh] w-full max-w-[760px] overflow-auto bg-white ${selected.image ? 'grid-cols-2 max-[640px]:grid-cols-1' : 'grid-cols-1'}`} onMouseDown={event => event.stopPropagation()}>
            {selected.image && <SafeImage className="min-h-[380px] h-full w-full bg-[#f5f7fa] object-contain max-[640px]:h-[260px] max-[640px]:min-h-[260px]" src={selected.image} alt={selected[language].name} />}
            <div className="relative p-[34px]">
              <button className="absolute top-[14px] right-[14px] grid size-9 place-items-center rounded-full border-0 bg-[#edf2f5]" type="button" onClick={() => setSelected(null)} aria-label="Close"><X /></button>
              <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">{language === 'en' ? 'Product' : 'उत्पादन'}</div>
              <h2 className="mb-2.5 text-[#064675]">{selected[language].name}</h2>
              <p className="leading-[1.7] text-[#667783]">{selected[language].description}</p>
              <WhatsAppButton product={selected[language].name} className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#f58220] px-5 font-extrabold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#dd7316]">
                <span>{t.enquire}</span>
              </WhatsAppButton>
            </div>
          </div>
        </div>
      )}
      <ContactCTA />
    </>
  )
}
