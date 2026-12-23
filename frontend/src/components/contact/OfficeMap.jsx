import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { MapPin, Navigation } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'

function PinnedMap({ position, mapUrl, title, label }) {
  const container = useRef(null)
  const nearMap = useInView(container, { once: true, margin: '250px' })
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    if (!nearMap || unavailable) return
    let cancelled = false
    let removeMap
    function onError() {
      if (!cancelled) setUnavailable(true)
    }
    import('./officeMapLayer').then(({ createOfficeMap }) => {
      if (!cancelled) removeMap = createOfficeMap(container.current, position, mapUrl, label, onError)
    }).catch(onError)
    return () => {
      cancelled = true
      removeMap?.()
    }
  }, [nearMap, position, mapUrl, label, unavailable])

  if (unavailable) {
    return <a className="map-fallback" href={mapUrl} target="_blank" rel="noreferrer">
      <MapPin size={20} />{position.join(', ')} · Google Maps
    </a>
  }
  return <div className="office-map" ref={container} role="region" aria-label={title} />
}

export default function OfficeMap({ address, location }) {
  const en = useLanguage().language === 'en'
  const title = en ? 'Trinord office location' : 'ट्रिनॉर्ड कार्यालयाचे स्थान'
  const label = en ? 'Get directions' : 'मार्ग पहा'
  return (
    <section className="office-location" aria-label={title}>
      <div className="office-heading">
        <div>
          <h3>Trinord Pvt. Ltd.</h3>
          <p><a href={location.mapUrl} target="_blank" rel="noreferrer">{address}</a></p>
        </div>
        <a className="action action-orange" href={location.directions} target="_blank" rel="noreferrer">
          <Navigation size={18} />{label}
        </a>
      </div>
      {location.position
        ? <PinnedMap position={location.position} mapUrl={location.mapUrl} title={title}
            label={en ? 'Open in Google Maps' : 'Google Maps मध्ये उघडा'} />
        : <iframe className="office-map" title={title} src={'https://www.google.com/maps?q=' + encodeURIComponent(address) + '&output=embed'} loading="lazy" />}
    </section>
  )
}
