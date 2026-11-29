export default function PageHero({ title, copy, eyebrow }) {
  return (
    <section className="relative overflow-hidden bg-[#064675] py-[82px] pb-[68px] text-white">
      <div className="absolute -top-[120px] -right-20 size-[360px] rotate-45 border-[70px] border-[#f58220]/15" />
      <div className="relative z-10 mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
        <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f58220]">{eyebrow}</div>
        <h1 className="my-2 text-[clamp(42px,6vw,64px)] leading-tight font-bold">{title}</h1>
        <p className="max-w-[640px] leading-[1.7] text-[#d8e6ef]">{copy}</p>
      </div>
    </section>
  )
}
