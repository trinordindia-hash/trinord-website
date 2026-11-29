import { useEffect } from 'react'
import { useLanguage } from '../../hooks/useLanguage'
import { galleryImages } from '../../data/gallery'
import PageHero from '../../components/common/PageHero'
import ContactCTA from '../../components/common/ContactCTA'
import SafeImage from '../../components/common/SafeImage'

export default function Gallery() {
  useEffect(() => { document.title = 'Gallery | TRINORD PVT. LTD.' }, [])
  const { language } = useLanguage()

  return (
    <>
      <PageHero
        eyebrow={language === 'en' ? 'Visual Gallery' : 'व्हिज्युअल गॅलरी'}
        title={language === 'en' ? 'Gallery' : 'गॅलरी'}
        copy={language === 'en' ? 'Product and solution imagery represented in the Trinord brochure.' : 'Trinord ब्रोशरमध्ये प्रतिनिधित्व केलेल्या उत्पादन आणि समाधानांची चित्रे.'}
      />
      <section className="py-[88px] max-[640px]:py-[58px]">
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] max-[640px]:w-[calc(100%-28px)]">
          <div className="grid grid-cols-12 auto-rows-[220px] gap-3 max-[640px]:grid-cols-1 max-[640px]:auto-rows-[240px]">
            {galleryImages.map((item, index) => (
              <div className={`overflow-hidden bg-[#f5f7fa] max-[640px]:col-span-1 ${index === 0 || index === 4 ? 'col-span-7' : index === 1 || index === 5 ? 'col-span-5' : 'col-span-6'}`} key={item.image}>
                <SafeImage className="h-full w-full object-contain transition duration-[400ms] hover:scale-[1.03]" src={item.image} alt={item[language]} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  )
}
