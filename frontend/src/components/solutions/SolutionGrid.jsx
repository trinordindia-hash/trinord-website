import SolutionCard from './SolutionCard'

export default function SolutionGrid({ solutions, language, learnMore }) {
  return (
    <div className="business-grid">
      {solutions.map(area => <SolutionCard key={area.slug} area={area} language={language} learnMore={learnMore} />)}
    </div>
  )
}
