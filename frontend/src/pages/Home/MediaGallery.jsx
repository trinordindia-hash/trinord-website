import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { useSiteContent } from '../../hooks/useSiteContent'
import SafeImage from '../../components/common/SafeImage'

function Viewer({ images, start, onClose }) {
  const { language } = useLanguage()
  const en = language === 'en'
  const dialog = useRef(null)
  const [position, setPosition] = useState(start)
  const index = position % images.length
  const current = images[index]
  const move = offset => setPosition((index + offset + images.length) % images.length)

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog ref={dialog} className="photo-viewer" aria-labelledby="photo-caption" onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}>
      <div className="viewer-head">
        <span>{index + 1} / {images.length}</span>
        <button type="button" aria-label={en ? 'Close' : 'बंद करा'} onClick={onClose}><X /></button>
      </div>
      <img src={current.image} alt={current[language]} />
      <div className="viewer-caption">
        {images.length > 1 && <button type="button" aria-label={en ? 'Previous image' : 'मागील चित्र'} onClick={() => move(-1)}><ArrowLeft /></button>}
        <strong id="photo-caption" aria-live="polite">{current[language]}</strong>
        {images.length > 1 && <button type="button" aria-label={en ? 'Next image' : 'पुढील चित्र'} onClick={() => move(1)}><ArrowRight /></button>}
      </div>
    </dialog>
  )
}

export default function MediaGallery() {
  const { galleryImages } = useSiteContent()
  const { language } = useLanguage()
  const en = language === 'en'
  const [selected, setSelected] = useState(null)
  const [expanded, setExpanded] = useState(false)
  const items = expanded ? galleryImages : galleryImages.slice(0, 6)
  return (
    <section className="site-section media-gallery" id="gallery">
      <div className="site-container">
        <div className="section-top">
          <div>
            <div className="eyebrow">{en ? 'Gallery' : 'गॅलरी'}</div>
            <h2 className="section-heading">{en ? 'Explore our range' : 'आमची उत्पादने पहा'}</h2>
          </div>
          {galleryImages.length > 6 && <button className="text-link" type="button" aria-expanded={expanded} aria-controls="gallery-images" onClick={() => setExpanded(value => !value)}>
            {expanded ? (en ? 'Show less' : 'कमी पहा') : (en ? 'View all images' : 'सर्व चित्रे पहा')}<span>({galleryImages.length})</span>
          </button>}
        </div>
        <div id="gallery-images" className="gallery-grid">
          {items.map((item, i) => (
            <button type="button" key={item.id} onClick={() => setSelected(i)} aria-label={item[language]}>
              <SafeImage src={item.image} alt={item[language]} />
              <span><Expand size={17} /></span>
            </button>
          ))}
        </div>
        {selected !== null && galleryImages.length > 0 && <Viewer images={galleryImages} start={selected} onClose={() => setSelected(null)} />}
      </div>
    </section>
  )
}
