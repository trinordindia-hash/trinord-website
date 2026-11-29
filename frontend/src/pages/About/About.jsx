import { useEffect } from 'react'
import { useLanguage } from '../../hooks/useLanguage'
import PageHero from '../../components/common/PageHero'
import ContactCTA from '../../components/common/ContactCTA'
import SafeImage from '../../components/common/SafeImage'
import { companyProfile } from '../../data/company'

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
      <section className="section">
        <div className="container grid-2">
          <div>
            <div className="eyebrow">{language === 'en' ? 'Introduction' : 'परिचय'}</div>
            <h2 className="section-title">TRINORD PVT. LTD.</h2>
            <p className="section-copy">{companyProfile[language]}</p>
            <p className="section-copy">{language === 'en' ? 'The brochure also presents rental basis assets, annual maintenance contract and e-waste collection.' : 'ब्रोशरमध्ये भाडेतत्त्वावरील अॅसेट, वार्षिक देखभाल करार आणि ई-कचरा संकलन यांचा समावेश आहे.'}</p>
          </div>
          <div className="feature-image"><SafeImage src="/assets/brochure/Smart%20Home%20Security%20System.png" alt="Trinord security and networking solutions" /></div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2 className="section-title">{language === 'en' ? 'Brochure profile' : 'ब्रोशर प्रोफाइल'}</h2>
          <div className="grid-2">
            <SafeImage src="/assets/brochure/Smart%20Home%20Security%20System.png" alt="Trinord brochure security page" />
            <div>
              <p className="section-copy">The brochure presents TRINORD PVT. LTD. alongside the Government e-Marketplace (GeM).</p>
              <p className="section-copy">The brochure states 10+ years market stand, 25+ corporate partners and 1000+ satisfied clients.</p>
            </div>
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  )
}
