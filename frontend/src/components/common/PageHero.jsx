export default function PageHero({ title, copy, eyebrow }) {
  return (
    <section className="page-intro relative overflow-hidden py-[clamp(2.25rem,6vw,4.75rem)] text-white">
      <div className="site-container relative z-10">
        <div className="eyebrow">{eyebrow}</div>
        <h1 className="my-2 text-[clamp(2.125rem,6vw,4rem)] leading-tight font-bold">{title}</h1>
        <p className="max-w-[640px] leading-[1.7] text-[#d8e6ef]">{copy}</p>
      </div>
    </section>
  )
}
