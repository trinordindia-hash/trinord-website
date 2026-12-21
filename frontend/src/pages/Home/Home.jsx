import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import { companyStats } from '../../data/company'
import { useSiteContent } from '../../hooks/useSiteContent'
import { localize } from '../../data/siteSettings'
import WhatsAppButton from '../../components/common/WhatsAppButton'
import HeroBanner from '../../components/common/HeroBanner'
import ContactCTA from '../../components/common/ContactCTA'
import SafeImage from '../../components/common/SafeImage'
import Contact from '../Contact/Contact'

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
    <span ref={ref} className="block text-[clamp(32px,7vw,78px)] font-semibold leading-none text-[#064675]">
      <motion.span>{roundedCount}</motion.span>+
    </span>
  )
}

export default function Home() {
  const { language } = useLanguage()
  const t = translations[language]
  const { solutions, products, galleryImages, settings, banners } = useSiteContent()
  const slides = banners.length ? banners : galleryImages
  const [slideIndex, setActiveIndex] = useState(0)
  const activeIndex = slideIndex % (slides.length || 1)
  const activeSlide = slides[activeIndex] || { en: 'TRINORD PVT. LTD.', mr: 'TRINORD PVT. LTD.' }
  const activeSolution = solutions.find(solution => solution.image === activeSlide.image)
  const activeProduct = products.find(product => product.image === activeSlide.image)
  const activeSlideDescription = localize(settings.homeContent, language)
    || activeSlide.description?.[language] || activeSolution?.[language].description
    || activeProduct?.[language].description || localize(settings.companyIntroduction, language)

  useEffect(() => {
    document.title = 'TRINORD PVT. LTD. | Corporate Solutions'
  }, [])

  useEffect(() => {
    if (slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const timer = window.setInterval(() => {
      setActiveIndex(index => (index + 1) % slides.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [activeIndex, slides.length])

  function showSlide(index) {
    setActiveIndex((index + slides.length) % slides.length)
  }

  return (
    <>
      <section
        id="home"
        className={banners.length
          ? "relative scroll-mt-[82px] bg-[#09283e] text-white max-[640px]:scroll-mt-[72px]"
          : "scroll-mt-[82px] relative flex min-h-[640px] items-center overflow-hidden bg-[#064675] text-white max-[640px]:scroll-mt-[72px] max-[640px]:min-h-[600px]"}
        aria-label={t.heroCarousel}
        aria-roledescription="carousel"
      >
        {banners.length ? (
          <HeroBanner key={activeSlide.id} banner={activeSlide} language={language} />
        ) : <>
          <div className="absolute inset-0" aria-live="off">
            {slides.map((slide, index) => (
              <div
                className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out motion-reduce:transition-none ${index === activeIndex ? 'opacity-100' : 'opacity-0'}`}
                key={slide.id}
                aria-hidden={index !== activeIndex}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} / ${slides.length}`}
              >
                <img className="h-full w-full object-cover object-center" src={slide.image} alt={index === activeIndex ? slide[language] : ''} />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,70,117,0.97)_0%,rgba(6,70,117,0.82)_52%,rgba(6,70,117,0.18)_100%)]" />
          <div className="relative z-10 mx-auto w-[min(1180px,calc(100%-40px))] py-[88px] max-[640px]:w-[calc(100%-28px)]">
            <motion.div
              key={activeSlide.id || activeSlide.image}
              className="max-w-[690px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
            >
              <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">TRINORD PVT. LTD.</div>
              <h1 className="my-[14px] mb-[22px] max-w-[650px] text-[clamp(48px,7vw,78px)] leading-[0.98] font-bold tracking-[-0.055em]">{activeSlide[language]}</h1>
              <p className="max-w-[610px] text-[clamp(17px,2vw,21px)] leading-[1.65] text-[#edf4f8]">{activeSlideDescription}</p>
              <div className="mt-8 flex gap-3 max-[640px]:flex-col max-[640px]:items-stretch">
                <a className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#f58220] px-5 font-extrabold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#dd7316]" href="#business">
                  {t.explore}<ArrowRight size={18} />
                </a>
                <a className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-white/70 px-5 font-extrabold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10" href="#contact">{t.contact}</a>
              </div>
            </motion.div>
          </div>
        </>}
        {slides.length > 1 && <div className={activeSlide.layout === 'image'
          ? "flex items-center justify-center gap-2 py-2"
          : "absolute right-6 bottom-[22px] z-20 flex items-center gap-2 max-[640px]:right-[14px] max-[640px]:bottom-[14px] max-[640px]:gap-[5px]"}>
          <button
            className="grid size-[38px] place-items-center rounded-full border border-white/55 bg-[#064675]/60 text-white transition hover:bg-[#f58220] focus-visible:bg-[#f58220] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white max-[640px]:size-[34px]"
            type="button"
            aria-label={t.previousSlide}
            onClick={() => showSlide(activeIndex - 1)}
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex max-w-[58vw] flex-wrap items-center gap-[5px] max-[640px]:gap-1" role="group" aria-label={t.heroCarouselSlides}>
            {slides.map((slide, index) => (
              <button
                className={`h-[7px] rounded-[10px] transition-[width,background] duration-200 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white max-[640px]:size-[6px] ${index === activeIndex ? 'w-5 bg-white max-[640px]:w-4' : 'w-[7px] bg-white/60'}`}
                key={slide.id}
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
        </div>}
      </section>

      <section className="border-t-2 border-[#f58220] bg-[#fff8ef] px-5 pt-4 pb-2 text-center max-[640px]:px-[14px] max-[640px]:pt-[14px]">
        <div className="mx-auto grid w-full max-w-[900px] grid-cols-3 items-center">
          {companyStats.map((stat, index) => (
            <div className={`px-6 max-[640px]:px-2 ${index < companyStats.length - 1 ? 'border-r-[3px] border-[#f1c79f] max-[640px]:border-r-2' : ''}`} key={stat.label}>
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

      <section id="about" className="scroll-mt-[82px] bg-[#fffaf4] py-[88px] max-[640px]:scroll-mt-[72px] max-[640px]:py-[58px]">
        <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-2 items-center gap-16 max-[980px]:grid-cols-1 max-[640px]:w-[calc(100%-28px)]">
          <motion.div
            className="relative min-h-[430px] overflow-hidden bg-[#f5f7fa] max-[640px]:min-h-[320px]"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SafeImage className="h-[430px] w-full object-contain max-[640px]:h-[320px]" src="/assets/brochure/CompanyProfile.png" alt="Trinord company profile" />
            <span className="absolute -bottom-4 -left-4 size-[90px] border-[14px] border-[#f58220]" />
          </motion.div>
          <div>
            <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">{language === 'en' ? 'Company Profile' : 'कंपनी प्रोफाइल'}</div>
            <h2 className="my-[10px] mb-[18px] text-[clamp(34px,5vw,58px)] leading-[1.05] font-bold tracking-[-0.04em] text-[#064675]">{language === 'en' ? 'Technology and security solutions' : 'तंत्रज्ञान आणि सुरक्षा समाधान'}</h2>
            <p className="mb-4 max-w-[680px] whitespace-pre-line leading-[1.75] text-[#5d6b78]">{localize(settings.companyIntroduction, language)}</p>
            {['vision', 'mission'].map(key => localize(settings[key], language) && (
              <div key={key} className="mt-5 border-l-2 border-[#f58220] pl-4">
                <h3 className="font-bold text-[#064675]">{key === 'vision' ? (language === 'en' ? 'Vision' : '??????') : (language === 'en' ? 'Mission' : '?????')}</h3>
                <p className="whitespace-pre-line leading-[1.75] text-[#5d6b78]">{localize(settings[key], language)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="business" className="scroll-mt-[82px] bg-[#edf4f8] py-[88px] max-[640px]:scroll-mt-[72px] max-[640px]:py-[58px]">
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
          <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">{language === 'en' ? 'Our Capabilities' : 'आमची क्षमता'}</div>
          <h2 className="my-[10px] mb-[18px] text-[clamp(34px,5vw,58px)] leading-[1.05] font-bold tracking-[-0.04em] text-[#064675]">{language === 'en' ? 'Our Business Areas' : 'आमचे व्यवसाय क्षेत्र'}</h2>
          <p className="max-w-[680px] leading-[1.75] text-[#5d6b78]">{language === 'en' ? 'A diversified portfolio designed to serve institutional, public and community requirements.' : 'संस्थात्मक, सार्वजनिक आणि सामुदायिक गरजा पूर्ण करण्यासाठी विविध उत्पादने.'}</p>
          <div className="mt-[42px] grid grid-cols-4 gap-[18px] max-[980px]:grid-cols-2 max-[640px]:grid-cols-1">
            {solutions.map(area => (
              <motion.article
                className="min-h-[250px] border border-[#dce7ef] border-t-4 border-t-[#f58220] bg-white shadow-sm transition-shadow hover:shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                key={area.slug} id={area.slug}
              >
                <SafeImage className="h-[180px] w-full bg-[#f5f7fa] object-contain" src={area.image} alt={area[language].title} />
                <div className="p-[22px]">
                  <h3 className="mb-2 text-xl font-bold text-[#064675]">{area[language].title}</h3>
                  <p className="text-sm leading-[1.6] text-[#71808e]">{area[language].short || area[language].description}</p>
                  {area[language].short && area[language].description && <details className="mt-2 text-sm text-[#526878]"><summary className="cursor-pointer text-[#064675]">{t.viewDetails}</summary><p>{area[language].description}</p></details>}
                  <WhatsAppButton className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-extrabold text-[#f58220]" product={area[language].title}>{t.enquire}<ArrowRight size={15} /></WhatsAppButton>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="scroll-mt-[82px] bg-[#fff8f1] py-[88px] max-[640px]:scroll-mt-[72px] max-[640px]:py-[58px]">
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
          <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">{language === 'en' ? 'Selected Catalogue' : 'निवडक कॅटलॉग'}</div>
          <h2 className="my-[10px] mb-[18px] text-[clamp(34px,5vw,58px)] leading-[1.05] font-bold tracking-[-0.04em] text-[#064675]">{t.featured}</h2>
          <a href="/products" className="inline-flex items-center gap-2 font-semibold text-[#064675]">{language === 'en' ? 'View all products' : '???? ???????? ???'}<ArrowRight size={16} /></a>
          <div className="mt-[38px] grid grid-cols-4 gap-[18px] max-[980px]:grid-cols-2 max-[640px]:grid-cols-1">
            {products.filter(product => product.featured !== false).map(product => (
              <article className="overflow-hidden border border-[#f0dfcf] border-t-4 border-t-[#f58220] bg-white shadow-sm transition-shadow hover:shadow-lg" key={product.id}>
                {product.image && <SafeImage className="h-[220px] w-full bg-[#f5f7fa] object-contain" src={product.image} alt={product[language].name} />}
                <div className="p-5">
                  <h3 className="mb-2.5 font-bold text-[#064675]">{product[language].name}</h3>
                  <p className="mb-3 text-sm leading-[1.6] text-[#71808e]">{product[language].description}</p>
                  <WhatsAppButton className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-[#f58220]" product={product[language].name}>{t.enquire}<ArrowRight size={15} /></WhatsAppButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#064675] py-[88px] text-white max-[640px]:py-[58px]">
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
          <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">{language === 'en' ? 'Our Approach' : 'आमचा दृष्टिकोन'}</div>
          <h2 className="my-[10px] mb-[18px] text-[clamp(34px,5vw,58px)] leading-[1.05] font-bold tracking-[-0.04em] text-white">{t.why}</h2>
          <div className="mt-[42px] grid grid-cols-3 gap-[34px] max-[640px]:grid-cols-1">
            <div className="border-t-[3px] border-[#f58220] pt-[22px]"><h3 className="font-bold text-white">{language === 'en' ? 'Diverse solution portfolio' : 'विविध समाधान पोर्टफोलिओ'}</h3><p className="leading-[1.7] text-[#d8e6ef]">{language === 'en' ? 'Products across multiple practical sectors presented in one corporate catalogue.' : 'एकाच कॉर्पोरेट कॅटलॉगमध्ये अनेक व्यावहारिक क्षेत्रातील उत्पादने.'}</p></div>
            <div className="border-t-[3px] border-[#f58220] pt-[22px]"><h3 className="font-bold text-white">{language === 'en' ? 'Clear product enquiries' : 'स्पष्ट उत्पाद चौकशी'}</h3><p className="leading-[1.7] text-[#d8e6ef]">{language === 'en' ? 'Direct WhatsApp and phone enquiries help customers discuss the right solution.' : 'थेट WhatsApp आणि फोन चौकशी ग्राहकांना योग्य समाधान चर्चा करण्यास मदत करते.'}</p></div>
            <div className="border-t-[3px] border-[#f58220] pt-[22px]"><h3 className="font-bold text-white">{language === 'en' ? 'Editable company content' : 'संपादनीय कंपनी माहिती'}</h3><p className="leading-[1.7] text-[#d8e6ef]">{language === 'en' ? 'Business information is maintained clearly and can be confirmed or updated through the administration area.' : 'व्यावसायिक माहिती स्पष्टपणे व्यवस्थापित असून प्रशासनाद्वारे अद्ययावत करता येते.'}</p></div>
          </div>
        </div>
      </section>

      <section id="gallery" className="scroll-mt-[82px] bg-[#f3f7fa] py-[88px] max-[640px]:scroll-mt-[72px] max-[640px]:py-[58px]">
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
          <h2 className="my-[10px] mb-[18px] text-[clamp(34px,5vw,58px)] leading-[1.05] font-bold tracking-[-0.04em] text-[#064675]">{language === 'en' ? 'From the Brochure' : 'ब्रोशर मधील झलक'}</h2>
          <div className="grid grid-cols-12 auto-rows-[220px] gap-3 max-[640px]:grid-cols-1 max-[640px]:auto-rows-[240px]">
            {galleryImages.map((item, index) => (
              <div className={`overflow-hidden border border-[#dce7ef] bg-white max-[640px]:col-span-1 ${index === 0 || index === 4 ? 'col-span-7' : index === 1 || index === 5 ? 'col-span-5' : 'col-span-6'}`} key={item.id || item.image}>
                <SafeImage className="h-full w-full object-contain transition duration-[400ms]" src={item.image} alt={item[language]} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
      <section className="bg-[#fff8f1] py-9 max-[640px]:py-7" aria-labelledby="partners-heading">
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
          <div className="mb-5 text-center">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">
              {language === 'en' ? 'Our Partners' : 'आमचे भागीदार'}
            </div>
            <h2 id="partners-heading" className="mt-1 text-[clamp(24px,3vw,32px)] leading-tight font-bold tracking-[-0.04em] text-[#064675]">
              {language === 'en' ? 'Trusted Partnerships' : 'विश्वासू भागीदारी'}
            </h2>
          </div>
          <div className="partner-marquee" role="region" aria-label={language === 'en' ? 'Trusted partners' : 'विश्वासू भागीदार'}>
            <div className="partner-marquee__track">
              {[false, true].map(isDuplicate => (
                <div
                  className="partner-marquee__group"
                  key={String(isDuplicate)}
                  role="list"
                  aria-hidden={isDuplicate}
                >
                  {partners.map(partner => (
                    <div className="flex h-[92px] w-[156px] shrink-0 items-center justify-center rounded-sm border border-[#f0dfcf] bg-white p-3 transition-shadow hover:shadow-md" key={partner.name} role="listitem">
                      <img className="max-h-[68px] max-w-full object-contain" src={partner.image} alt={isDuplicate ? '' : partner.name} loading="lazy" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div id="contact" className="scroll-mt-[82px] max-[640px]:scroll-mt-[72px]">
        <Contact />
      </div>
    </>
  )
}
