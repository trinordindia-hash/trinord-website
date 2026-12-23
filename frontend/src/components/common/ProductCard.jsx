import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, MessageCircle, PackageOpen, X } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import WhatsAppButton from './WhatsAppButton'
import SafeImage from './SafeImage'

function ProductDetails({ product, onClose }) {
  const { language } = useLanguage()
  const dialog = useRef(null)

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog
      ref={dialog}
      aria-labelledby="product-title"
      className="product-dialog m-auto max-h-[calc(100dvh-2rem)] w-[min(760px,100%-2rem)] overflow-y-auto overscroll-contain bg-white shadow-xl backdrop:bg-[#051e30]/75"
      onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#e1e7ed] bg-white py-2 pr-3 pl-5 sm:pl-7">
        <span className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">{language === 'en' ? 'Product' : 'उत्पादन'}</span>
        <button className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-[#edf2f5]" type="button" onClick={onClose} aria-label={language === 'en' ? 'Close' : 'बंद करा'}><X /></button>
      </div>
      <div className={`grid grid-cols-1 ${product.image ? 'sm:grid-cols-2' : ''}`}>
        {product.image && <SafeImage className="h-[clamp(9rem,32dvh,16rem)] w-full bg-[#f5f7fa] object-contain sm:h-full sm:max-h-[24rem]" src={product.image} alt={product[language].name} />}
        <div className="self-center p-5 sm:p-7">
          <h2 id="product-title" className="mb-3 text-2xl leading-tight font-bold text-[#064675]">{product[language].name}</h2>
          <p className="leading-[1.7] text-[#667783]">{product[language].description}</p>
          <WhatsAppButton product={product[language].name} className="action action-orange mt-5 max-sm:w-full">
            {translations[language].enquire}
          </WhatsAppButton>
        </div>
      </div>
    </dialog>
  )
}

export default function ProductCard({ product, directEnquiry = false }) {
  const [open, setOpen] = useState(false)
  const { language } = useLanguage()
  const t = translations[language]
  const copy = product[language]
  return (
    <article className="product-card">
      <div className="product-photo">
        <PackageOpen aria-hidden="true" size={38} />
        <SafeImage src={product.image} alt={copy.name} />
      </div>
      <div className="product-body">
        <h3>{copy.name}</h3>
        <p>{copy.description}</p>
        <div className="product-actions">
          <button type="button" className="text-link" aria-haspopup="dialog" onClick={() => setOpen(true)}>
            {t.viewDetails}<ArrowUpRight size={17} />
          </button>
          {directEnquiry && <WhatsAppButton className="quick-enquiry" product={copy.name}>
            <span className="sr-only">{t.enquire}</span><MessageCircle size={18} />
          </WhatsAppButton>}
        </div>
      </div>
      {open && <ProductDetails product={product} onClose={() => setOpen(false)} />}
    </article>
  )
}
