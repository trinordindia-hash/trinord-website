export default function PageHero({ title, copy, eyebrow }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="eyebrow" style={{ color: '#f58220' }}>{eyebrow}</div>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
    </section>
  )
}
