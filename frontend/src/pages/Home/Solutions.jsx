import { useState } from 'react'
import { ArrowUpRight, AudioLines, Cctv, Fingerprint, KeyRound, Laptop, MonitorPlay, Network, Package, Plus, Recycle } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { useSiteContent } from '../../hooks/useSiteContent'
import { translations } from '../../translations'
import SafeImage from '../../components/common/SafeImage'
import WhatsAppButton from '../../components/common/WhatsAppButton'

const icons = {
  security: Cctv, networking: Network, software: Laptop, interactive: MonitorPlay,
  'attendance-pos': Fingerprint, 'access-communication': KeyRound,
  'audio-gaming': AudioLines, 'asset-services': Recycle,
}

export default function Solutions() {
  const { solutions } = useSiteContent()
  const { language } = useLanguage()
  const [selection, setSelection] = useState(() => window.location.hash.slice(1))
  const [expanded, setExpanded] = useState(true)
  const active = solutions.find(area => area.slug === selection) || solutions[0]
  return (
    <section className="site-section solutions" id="business">
      <div className="site-container">
        <div className="eyebrow">{language === 'en' ? 'What we do' : 'आमची सेवा'}</div>
        <h2 className="section-heading">{language === 'en' ? 'Our business areas' : 'आमचे व्यवसाय क्षेत्र'}</h2>
        {active && <div className="solution-layout">
          <div className="solution-list">
            {solutions.map(area => {
              const Icon = icons[area.slug] || Package
              const selected = active === area && expanded
              const copy = area[language]
              return (
                <div className="solution-row" key={area.id} id={area.slug}>
                  <h3>
                    <button type="button" aria-expanded={selected}
                      aria-controls={`solution-${area.id}`} onClick={() => { setSelection(area.slug); setExpanded(!selected) }}>
                      <Icon size={22} />{copy.title}<Plus className="expand-icon" size={20} />
                    </button>
                  </h3>
                  <div hidden={!selected} id={`solution-${area.id}`} className="solution-detail">
                    {selected && <SafeImage className="solution-mobile-image" src={area.image} alt={copy.title} />}
                    <p>{copy.description || copy.short}</p>
                    <WhatsAppButton product={copy.title} className="text-link">{translations[language].enquire}<ArrowUpRight size={16} /></WhatsAppButton>
                  </div>
                </div>
              )
            })}
          </div>
          <figure className="solution-photo" key={active.id}>
            <SafeImage src={active.image} alt={active[language].title} />
            <figcaption>
              <span>{String(solutions.indexOf(active) + 1).padStart(2, '0')}</span>
              {active[language].title}
            </figcaption>
          </figure>
        </div>}
      </div>
    </section>
  )
}
