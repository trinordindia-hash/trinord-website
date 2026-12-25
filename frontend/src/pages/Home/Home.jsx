import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { ArrowUpRight, Award, Boxes, Handshake, Headset, Settings2, UsersRound } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import { companyStats } from '../../data/company'
import { useSiteContent } from '../../hooks/useSiteContent'
import { localize } from '../../data/siteSettings'
import SafeImage from '../../components/common/SafeImage'
import Contact from '../Contact/Contact'
import Showcase from './Showcase'
import Solutions from './Solutions'
import FeaturedProducts from './FeaturedProducts'
import MediaGallery from './MediaGallery'

const partners = [
  { name: 'Akaya', image: '/assets/PATNER/AKAYA.jpeg' },
  { name: 'Baraskar Furniture', image: '/assets/PATNER/BARASKAR.jpeg' },
  { name: 'CIE India', image: '/assets/PATNER/CIE.jpeg' },
  { name: 'Jyoti Kranti Co-operative Credit Society', image: '/assets/PATNER/JOTI%20KRANTI.jpeg' },
  { name: 'Kaipattaru', image: '/assets/PATNER/KAIPATTARU.jpeg' },
  { name: 'Om Sai Enterprises', image: '/assets/PATNER/OM%20SAI%20ENTERPRISES.jpeg' },
  { name: 'R.R. Enterprises', image: '/assets/PATNER/RR%20ENTERPRISES.jpeg' },
]

const statIcons = [Award, Handshake, UsersRound]

const benefits = [
  { icon: Boxes, en: ['One list for the whole room', 'Opening a classroom? Put the interactive panel, desks and notebooks on the same shopping list. We can help with all three.'],
    mr: ['संपूर्ण वर्गासाठी एकच यादी', 'नवीन वर्ग सुरू करत आहात? बाकांपासून इंटरॅक्टिव्ह पॅनल आणि प्रत्येक विद्यार्थ्याच्या वहीपर्यंत सगळ्यांची एकच यादी आम्हाला पाठवा.'] },
  { icon: Headset, en: ['Start with a photo', 'Matching a fabric or replacing a switch? Send a photo on WhatsApp so our team can help you compare options.'],
    mr: ['फोटो पाठवून सुरुवात करा', 'कापडाशी जुळणारा रंग हवा आहे किंवा स्विच बदलायचा आहे? WhatsApp वर फोटो पाठवा. योग्य पर्यायांची तुलना करण्यासाठी आम्ही मदत करू.'] },
  { icon: Settings2, en: ['Rent, maintain or recycle', 'Rent equipment for a short project, arrange annual maintenance or ask us to collect electronics you no longer use.'],
    mr: ['गरजेनुसार उपकरण सेवा', 'कमी कालावधीच्या कामासाठी उपकरणे भाड्याने घ्या, वार्षिक देखभाल करार करा किंवा जुनी इलेक्ट्रॉनिक उपकरणे संकलनासाठी द्या.'] },
]

function CountUp({ value }) {
  const ref = useRef(null)
  const visible = useInView(ref, { once: true, amount: .3 })
  const reduced = useReducedMotion()
  const count = useMotionValue(0)
  const rounded = useTransform(count, latest => Math.round(latest).toLocaleString('en-IN'))

  useEffect(() => {
    if (!visible || reduced) return
    const controls = animate(count, value, { duration: 1.3, ease: 'easeOut' })
    return () => controls.stop()
  }, [count, visible, value, reduced])

  return <strong ref={ref} aria-label={value + '+'}>
    <motion.span aria-hidden="true">{reduced ? value.toLocaleString('en-IN') : rounded}</motion.span><b aria-hidden="true">+</b>
  </strong>
}

export default function Home() {
  const { language } = useLanguage()
  const en = language === 'en'
  const t = translations[language]
  const { settings } = useSiteContent()
  useEffect(() => { document.title = 'TRINORD PVT. LTD. | Corporate Solutions' }, [])

  return (
    <>
      <Showcase />
      <section className="site-section benefits">
        <div className="site-container">
          <div className="eyebrow">{en ? 'Our approach' : 'आमचा दृष्टिकोन'}</div>
          <h2 className="section-heading">{t.why}</h2>
          <div className="benefit-list">
            {benefits.map(({ icon: Icon, [language]: [title, copy] }) => (
              <div key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{copy}</p></div>
            ))}
          </div>
        </div>
      </section>
      <div className="stat-band" role="group" aria-label={t.companyStats}>
        <div className="site-container">
          {companyStats.map((stat, index) => {
            const Icon = statIcons[index]
            return <div className="stat" key={stat.label}>
              <span className="stat-icon"><Icon aria-hidden="true" /></span>
              <div><CountUp value={stat.value} /><p>{t[stat.label]}</p></div>
            </div>
          })}
        </div>
      </div>
      <section id="about">
        <div className="site-container site-section company-profile">
          <div className="company-photo">
            <SafeImage src="/assets/office.webp" alt={en ? 'Trinord premises' : 'ट्रिनॉर्ड कार्यालय'} />
          </div>
          <div>
            <div className="eyebrow">{en ? 'About Trinord' : 'ट्रिनॉर्ड बद्दल'}</div>
            <h2 className="section-heading">{en ? 'For homes, schools and workplaces' : 'घर, शाळा आणि कार्यालयांसाठी'}</h2>
            <p>{localize(settings.companyIntroduction, language)}</p>
            {['vision', 'mission'].map(key => localize(settings[key], language) && (
              <div key={key} className="profile-note">
                <h3>{key === 'vision' ? (en ? 'Vision' : 'दृष्टी') : (en ? 'Mission' : 'ध्येय')}</h3>
                <p>{localize(settings[key], language)}</p>
              </div>
            ))}
            <a className="text-link mt-4" href="#contact">{en ? 'Talk to our team' : 'आमच्याशी बोला'}<ArrowUpRight size={18} /></a>
          </div>
        </div>
      </section>

      <Solutions />
      <FeaturedProducts />
      <MediaGallery />

      <Contact />
      <section className="partners" aria-labelledby="partners-heading">
        <div className="site-container">
          <h2 id="partners-heading">{en ? 'Our partners' : 'आमचे भागीदार'}</h2>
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
                    <div className="partner-logo" key={partner.name} role="listitem">
                      <img className="max-h-[68px] max-w-full object-contain" src={partner.image} alt={isDuplicate ? '' : partner.name} loading="lazy" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
