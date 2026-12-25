import { useEffect } from 'react'
import { useLanguage } from '../../hooks/useLanguage'
import PageHero from '../../components/common/PageHero'
import ContactCTA from '../../components/common/ContactCTA'
import SafeImage from '../../components/common/SafeImage'
import { companyProfile, companyStats } from '../../data/company'
import { translations } from '../../translations'

export default function About() {
  useEffect(() => { document.title = 'About Us | TRINORD PVT. LTD.' }, [])
  const { language } = useLanguage()

  return (
    <>
      <PageHero
        eyebrow={language === 'en' ? 'About TRINORD' : 'TRINORD बद्दल'}
        title={language === 'en' ? 'Company Profile' : 'कंपनी प्रोफाइल'}
        copy={language === 'en' ? 'Learn about Trinord’s business activities and represented associations.' : 'Trinord चे व्यवसाय आणि प्रतिनिधित्व असलेली सहकार्ये जाणून घ्या.'}
      />
      <section className="py-[88px] max-[640px]:py-[58px]">
        <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-2 items-center gap-16 max-[980px]:grid-cols-1 max-[640px]:w-[calc(100%-28px)]">
          <div>
            <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">{language === 'en' ? 'Introduction' : 'परिचय'}</div>
            <h2 className="my-[10px] mb-[18px] text-[clamp(34px,5vw,58px)] leading-[1.05] font-bold tracking-[-0.04em] text-[#064675]">TRINORD PVT. LTD.</h2>
            <p className="mb-4 max-w-[680px] leading-[1.75] text-[#5d6b78]">{companyProfile[language]}</p>
            <p className="max-w-[680px] leading-[1.75] text-[#5d6b78]">{language === 'en' ? 'The brochure also presents rental basis assets, annual maintenance contract and e-waste collection.' : 'ब्रोशरमध्ये भाडेतत्त्वावरील अॅसेट, वार्षिक देखभाल करार आणि ई-कचरा संकलन यांचा समावेश आहे.'}</p>
          </div>
          <div className="relative min-h-[430px] overflow-hidden bg-[#f5f7fa] max-[640px]:min-h-[320px]">
            <SafeImage className="h-[430px] w-full object-contain max-[640px]:h-[320px]" src="/assets/brochure/Smart%20Home%20Security%20System.png" alt="Trinord security and networking solutions" />
            <span className="absolute -bottom-4 -left-4 size-[90px] border-[14px] border-[#f58220]" />
          </div>
        </div>
      </section>
      <section className="py-[88px] max-[640px]:py-[58px]">
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
          <h2 className="my-[10px] mb-[18px] text-[clamp(34px,5vw,58px)] leading-[1.05] font-bold tracking-[-0.04em] text-[#064675]">{language === 'en' ? 'Brochure profile' : 'ब्रोशर प्रोफाइल'}</h2>
          <div className="grid grid-cols-2 items-center gap-16 max-[980px]:grid-cols-1">
            <SafeImage src="/assets/brochure/Smart%20Home%20Security%20System.png" alt="Trinord brochure security page" />
            <div>
              <p className="mb-4 max-w-[680px] leading-[1.75] text-[#5d6b78]">The brochure presents TRINORD PVT. LTD. alongside the Government e-Marketplace (GeM).</p>
              <p className="max-w-[680px] leading-[1.75] text-[#5d6b78]">
                {companyStats.map(stat => `${stat.value.toLocaleString('en-IN')}+ ${translations[language][stat.label]}`).join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  )
}
