import { useEffect } from 'react'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import { solutions } from '../../data/solutions'
import PageHero from '../../components/common/PageHero'
import ContactCTA from '../../components/common/ContactCTA'
import WhatsAppButton from '../../components/common/WhatsAppButton'
import SafeImage from '../../components/common/SafeImage'

export default function Business() {
  useEffect(() => { document.title = 'We Deal With | TRINORD PVT. LTD.' }, [])
  const { language } = useLanguage()

  return (
    <>
      <PageHero
        eyebrow={language === 'en' ? 'Our Capabilities' : 'आमची क्षमता'}
        title={language === 'en' ? 'We Deal With' : 'आमचा व्यवसाय'}
        copy={language === 'en' ? 'A focused overview of Trinord’s represented product and solution sectors.' : 'Trinord ने प्रतिनिधित्व केलेल्या उत्पादन आणि समाधान क्षेत्रांचा विहंगावलोकन.'}
      />
      <section className="py-[88px] max-[640px]:py-[58px]">
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
          {solutions.map((area, index) => (
            <article id={area.slug} key={area.slug} className="mb-[70px] grid grid-cols-2 items-center gap-16 max-[980px]:grid-cols-1">
              <div className="relative min-h-[430px] overflow-hidden bg-[#f5f7fa] max-[640px]:min-h-[320px]">
                <SafeImage className="h-[430px] w-full object-contain max-[640px]:h-[320px]" src={area.image} alt={area[language].title} />
                <span className="absolute -bottom-4 -left-4 size-[90px] border-[14px] border-[#f58220]" />
              </div>
              <div>
                <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">{String(index + 1).padStart(2, '0')}</div>
                <h2 className="my-[10px] mb-[18px] text-[clamp(30px,4vw,44px)] leading-[1.05] font-bold tracking-[-0.04em] text-[#064675]">{area[language].title}</h2>
                <p className="mb-5 max-w-[680px] leading-[1.75] text-[#5d6b78]">{area[language].description}</p>
                <WhatsAppButton className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#f58220] px-5 font-extrabold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#dd7316]"><span>{translations[language].enquire}</span></WhatsAppButton>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactCTA />
    </>
  )
}
