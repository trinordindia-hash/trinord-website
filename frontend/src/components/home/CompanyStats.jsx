import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import { useLanguage } from '../../hooks/useLanguage'
import { translations } from '../../translations'
import { companyStats } from '../../data/company'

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
    <span className="company-stat-value" ref={ref}>
      <motion.span>{roundedCount}</motion.span>+
    </span>
  )
}

export default function CompanyStats() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section className="company-stats" aria-label={t.companyStats}>
      <div className="company-stats-grid">
        {companyStats.map(stat => (
          <div className="company-stat" key={stat.label}>
            <CountUp value={stat.value} />
            <p>{t[stat.label]}</p>
          </div>
        ))}
      </div>
      <div className="company-stats-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </section>
  )
}
