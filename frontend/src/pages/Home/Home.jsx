import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import { companyStats } from '../../data/company'
import { galleryImages } from '../../data/gallery'
import { products } from '../../data/products'
import { solutions } from '../../data/solutions'
import ContactCTA from '../../components/common/ContactCTA'
import SafeImage from '../../components/common/SafeImage'

const partners = [
  { name: 'Akaya', image: '/assets/PATNER/AKAYA.jpeg' },
  { name: 'Baraskar Furniture', image: '/assets/PATNER/BARASKAR.jpeg' },
  { name: 'CIE India', image: '/assets/PATNER/CIE.jpeg' },
  { name: 'Jyoti Kranti Co-operative Credit Society', image: '/assets/PATNER/JOTI%20KRANTI.jpeg' },
  { name: 'Kaipattaru', image: '/assets/PATNER/KAIPATTARU.jpeg' },
  { name: 'Om Sai Enterprises', image: '/assets/PATNER/OM%20SAI%20ENTERPRISES.jpeg' },
  { name: 'R.R. Enterprises', image: '/assets/PATNER/RR%20ENTERPRISES.jpeg' },
]

function CountUp({ value }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.6 })
  const count = useMotionValue(0)
  const roundedCount = useTransform(count, latest => Math.round(latest))

  useEffect(() => {
    if (!isInView) return undefined

    const controls = animate(count, value, { duration: 1.8, ease: 'easeOut' })
    return () => controls.stop()
  }, [count, isInView, value])

  return (
    <span ref={ref} className="block text-[clamp(32px,7vw,78px)] font-semibold leading-none text-[#a8aaad]">
      <motion.span>{roundedCount}</motion.span>+
    </span>
  )
}

export default function Home() {
  const { language } = useLanguage()
  const t = translations[language]
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    document.title = 'TRINORD PVT. LTD. | Corporate Solutions'
  }, [])

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const timer = window.setInterval(() => {
      setActiveIndex(index => (index + 1) % galleryImages.length)
    }, 5500)

    return () => window.clearInterval(timer)
  }, [activeIndex, paused])

  function showSlide(index) {
    setActiveIndex((index + galleryImages.length) % galleryImages.length)
  }

  return (
    <>
      <section
        className="relative flex min-h-[640px] items-center overflow-hidden bg-[#064675] text-white max-[640px]:min-h-[600px]"
        aria-label={t.heroCarousel}
        aria-roledescription="carousel"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="absolute inset-0" aria-live="off">
          {galleryImages.map((slide, index) => (
            <div
              className={`absolute inset-0 transition-opacity duration-[800ms] motion-reduce:transition-none ${index === activeIndex ? 'opacity-100' : 'opacity-0'}`}
              key={slide.image}
              aria-hidden={index !== activeIndex}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} / ${galleryImages.length}`}
            >
              <img className="h-full w-full object-cover object-center" src={slide.image} alt={index === activeIndex ? slide[language] : ''} />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,70,117,0.97)_0%,rgba(6,70,117,0.82)_52%,rgba(6,70,117,0.18)_100%)]" />
        <div className="relative z-10 mx-auto w-[min(1180px,calc(100%-40px))] py-[88px] max-[640px]:w-[calc(100%-28px)]">
          <motion.div
            className="max-w-[690px]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">TRINORD PVT. LTD.</div>
            <h1 className="my-[14px] mb-[22px] max-w-[650px] text-[clamp(48px,7vw,78px)] leading-[0.98] font-bold tracking-[-0.055em]">{t.heroTitle}</h1>
            <p className="max-w-[610px] text-[clamp(17px,2vw,21px)] leading-[1.65] text-[#edf4f8]">{t.heroText}</p>
            <div className="mt-8 flex gap-3 max-[640px]:flex-col max-[640px]:items-stretch">
              <Link className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#f58220] px-5 font-extrabold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#dd7316]" to="/business">
                {t.explore}<ArrowRight size={18} />
              </Link>
              <Link className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-white/70 px-5 font-extrabold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10" to="/contact">{t.contact}</Link>
            </div>
          </motion.div>
        </div>
        <div className="absolute right-6 bottom-[22px] z-20 flex items-center gap-2 max-[640px]:right-[14px] max-[640px]:bottom-[14px] max-[640px]:gap-[5px]">
          <button
            className="grid size-[38px] place-items-center rounded-full border border-white/55 bg-[#064675]/60 text-white transition hover:bg-[#f58220] focus-visible:bg-[#f58220] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white max-[640px]:size-[34px]"
            type="button"
            aria-label={t.previousSlide}
            onClick={() => showSlide(activeIndex - 1)}
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex items-center gap-[5px] max-[640px]:gap-1" role="group" aria-label={t.heroCarouselSlides}>
            {galleryImages.map((slide, index) => (
              <button
                className={`h-[7px] rounded-[10px] transition-[width,background] duration-200 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white max-[640px]:size-[6px] ${index === activeIndex ? 'w-5 bg-white max-[640px]:w-4' : 'w-[7px] bg-white/60'}`}
                key={slide.image}
                type="button"
                aria-label={`${t.goToSlide} ${index + 1}: ${slide[language]}`}
                aria-pressed={index === activeIndex}
                onClick={() => showSlide(index)}
              />
            ))}
          </div>
          <button
            className="grid size-[38px] place-items-center rounded-full border border-white/55 bg-[#064675]/60 text-white transition hover:bg-[#f58220] focus-visible:bg-[#f58220] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white max-[640px]:size-[34px]"
            type="button"
            aria-label={t.nextSlide}
            onClick={() => showSlide(activeIndex + 1)}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </section>

      <section className="border-t border-[#f1c79f] bg-white px-5 pt-4 pb-2 text-center max-[640px]:px-[14px] max-[640px]:pt-[14px]">
        <div className="mx-auto grid w-full max-w-[900px] grid-cols-3 items-center">
          {companyStats.map((stat, index) => (
            <div className={`px-6 max-[640px]:px-2 ${index < companyStats.length - 1 ? 'border-r-[3px] border-[#e6e7e8] max-[640px]:border-r-2' : ''}`} key={stat.label}>
              <CountUp value={stat.value} />
              <p className="mt-1 text-[clamp(14px,2.1vw,27px)] leading-[1.08] text-[#5d5d5d] max-[640px]:text-[13px]">{t[stat.label]}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-3 flex justify-center gap-2 max-[640px]:mt-2 max-[640px]:gap-1.5" aria-hidden="true">
          <span className="h-8 w-[14px] bg-[#064675] max-[640px]:h-6 max-[640px]:w-[10px]" />
          <span className="h-8 w-[14px] bg-[#f58220] max-[640px]:h-6 max-[640px]:w-[10px]" />
          <span className="h-8 w-[14px] bg-[#064675] max-[640px]:h-6 max-[640px]:w-[10px]" />
        </div>
      </section>

      <section className="py-[88px] max-[640px]:py-[58px]">
        <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-2 items-center gap-16 max-[980px]:grid-cols-1 max-[640px]:w-[calc(100%-28px)]">
          <motion.div
            className="relative min-h-[430px] overflow-hidden bg-[#f5f7fa] max-[640px]:min-h-[320px]"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SafeImage className="h-[430px] w-full object-contain max-[640px]:h-[320px]" src="/assets/brochure/Smart%20Home%20Security%20System.png" alt="Trinord security and networking solutions" />
            <span className="absolute -bottom-4 -left-4 size-[90px] border-[14px] border-[#f58220]" />
          </motion.div>
          <div>
            <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">{language === 'en' ? 'Company Profile' : 'कंपनी प्रोफाइल'}</div>
            <h2 className="my-[10px] mb-[18px] text-[clamp(34px,5vw,58px)] leading-[1.05] font-bold tracking-[-0.04em] text-[#064675]">{language === 'en' ? 'Technology and security solutions' : 'तंत्रज्ञान आणि सुरक्षा समाधान'}</h2>
            <p className="max-w-[680px] leading-[1.75] text-[#5d6b78]">TRINORD PVT. LTD. presents the security, networking, software, access, communication, audio, computing and asset services shown in the brochure.</p>
            <Link className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-extrabold text-[#f58220]" to="/about">{t.learnMore}<ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f7fa] py-[88px] max-[640px]:py-[58px]">
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
          <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">{language === 'en' ? 'Our Capabilities' : 'आमची क्षमता'}</div>
          <h2 className="my-[10px] mb-[18px] text-[clamp(34px,5vw,58px)] leading-[1.05] font-bold tracking-[-0.04em] text-[#064675]">{language === 'en' ? 'Our Business Areas' : 'आमचे व्यवसाय क्षेत्र'}</h2>
          <p className="max-w-[680px] leading-[1.75] text-[#5d6b78]">{language === 'en' ? 'A diversified portfolio designed to serve institutional, public and community requirements.' : 'संस्थात्मक, सार्वजनिक आणि सामुदायिक गरजा पूर्ण करण्यासाठी विविध उत्पादने.'}</p>
          <div className="mt-[42px] grid grid-cols-3 gap-[18px] max-[980px]:grid-cols-2 max-[640px]:grid-cols-1">
            {solutions.map(area => (
              <motion.article
                className="min-h-[250px] border border-[#e3e9ef] bg-white"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                key={area.slug}
              >
                <SafeImage className="h-[180px] w-full bg-[#f5f7fa] object-contain" src={area.image} alt={area[language].title} />
                <div className="p-[22px]">
                  <h3 className="mb-2 text-xl font-bold text-[#064675]">{area[language].title}</h3>
                  <p className="text-sm leading-[1.6] text-[#71808e]">{area[language].short}</p>
                  <Link className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-extrabold text-[#f58220]" to={`/business#${area.slug}`}>{t.learnMore}<ArrowRight size={15} /></Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[88px] max-[640px]:py-[58px]">
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
          <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">{language === 'en' ? 'Selected Catalogue' : 'निवडक कॅटलॉग'}</div>
          <h2 className="my-[10px] mb-[18px] text-[clamp(34px,5vw,58px)] leading-[1.05] font-bold tracking-[-0.04em] text-[#064675]">{t.featured}</h2>
          <div className="mt-[38px] grid grid-cols-3 gap-[18px] max-[980px]:grid-cols-2 max-[640px]:grid-cols-1">
            {products.slice(0, 6).map(product => (
              <article className="border border-[#e1e7ed] bg-white" key={product.id}>
                {product.image && <SafeImage className="h-[220px] w-full bg-[#f5f7fa] object-contain" src={product.image} alt={product[language].name} />}
                <div className="p-5">
                  <h3 className="mb-2.5 font-bold text-[#064675]">{product[language].name}</h3>
                  <Link className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-[#f58220]" to="/products">{t.viewDetails}<ArrowRight size={15} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f7fa] py-[88px] max-[640px]:py-[58px]">
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
          <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">{language === 'en' ? 'Our Approach' : 'आमचा दृष्टिकोन'}</div>
          <h2 className="my-[10px] mb-[18px] text-[clamp(34px,5vw,58px)] leading-[1.05] font-bold tracking-[-0.04em] text-[#064675]">{t.why}</h2>
          <div className="mt-[42px] grid grid-cols-3 gap-[34px] max-[640px]:grid-cols-1">
            <div className="border-t-[3px] border-[#f58220] pt-[22px]"><h3 className="font-bold text-[#064675]">{language === 'en' ? 'Diverse solution portfolio' : 'विविध समाधान पोर्टफोलिओ'}</h3><p className="leading-[1.7] text-[#6b7985]">{language === 'en' ? 'Products across multiple practical sectors presented in one corporate catalogue.' : 'एकाच कॉर्पोरेट कॅटलॉगमध्ये अनेक व्यावहारिक क्षेत्रातील उत्पादने.'}</p></div>
            <div className="border-t-[3px] border-[#f58220] pt-[22px]"><h3 className="font-bold text-[#064675]">{language === 'en' ? 'Clear product enquiries' : 'स्पष्ट उत्पाद चौकशी'}</h3><p className="leading-[1.7] text-[#6b7985]">{language === 'en' ? 'Direct WhatsApp and phone enquiries help customers discuss the right solution.' : 'थेट WhatsApp आणि फोन चौकशी ग्राहकांना योग्य समाधान चर्चा करण्यास मदत करते.'}</p></div>
            <div className="border-t-[3px] border-[#f58220] pt-[22px]"><h3 className="font-bold text-[#064675]">{language === 'en' ? 'Editable company content' : 'संपादनीय कंपनी माहिती'}</h3><p className="leading-[1.7] text-[#6b7985]">{language === 'en' ? 'Business information is maintained clearly and can be confirmed or updated through the administration area.' : 'व्यावसायिक माहिती स्पष्टपणे व्यवस्थापित असून प्रशासनाद्वारे अद्ययावत करता येते.'}</p></div>
          </div>
        </div>
      </section>

      <section className="py-[88px] max-[640px]:py-[58px]">
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
          <h2 className="my-[10px] mb-[18px] text-[clamp(34px,5vw,58px)] leading-[1.05] font-bold tracking-[-0.04em] text-[#064675]">{language === 'en' ? 'From the Brochure' : 'ब्रोशर मधील झलक'}</h2>
          <div className="grid grid-cols-12 auto-rows-[220px] gap-3 max-[640px]:grid-cols-1 max-[640px]:auto-rows-[240px]">
            {galleryImages.slice(0, 6).map((item, index) => (
              <div className={`overflow-hidden bg-[#f5f7fa] max-[640px]:col-span-1 ${index === 0 || index === 4 ? 'col-span-7' : index === 1 || index === 5 ? 'col-span-5' : 'col-span-6'}`} key={item.image}>
                <SafeImage className="h-full w-full object-contain transition duration-[400ms]" src={item.image} alt={item[language]} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
      <section className="bg-[#f5f7fa] py-[72px] max-[640px]:py-[52px]" aria-labelledby="partners-heading">
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
          <div className="mb-9 text-center">
            <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">
              {language === 'en' ? 'Our Partners' : 'आमचे भागीदार'}
            </div>
            <h2 id="partners-heading" className="my-[10px] text-[clamp(30px,4vw,44px)] leading-tight font-bold tracking-[-0.04em] text-[#064675]">
              {language === 'en' ? 'Trusted Partnerships' : 'विश्वासू भागीदारी'}
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {partners.map(partner => (
              <div className="flex min-h-[176px] items-center justify-center rounded-sm border border-[#e3e9ef] bg-white p-5 transition-shadow hover:shadow-md" key={partner.name}>
                <div className="flex h-[124px] w-full items-center justify-center">
                  <img className="max-h-full max-w-full object-contain" src={partner.image} alt={partner.name} loading="lazy" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
