import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SafeImage from '../common/SafeImage'

export default function SolutionCard({ area, language, learnMore }) {
  return (
    <motion.article className="business-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <SafeImage src={area.image} alt={area[language].title} />
      <div className="business-card-body">
        <h3>{area[language].title}</h3>
        <p>{area[language].short}</p>
        <Link className="card-link" to={`/business#${area.slug}`}>{learnMore}<ArrowRight size={15} /></Link>
      </div>
    </motion.article>
  )
}
