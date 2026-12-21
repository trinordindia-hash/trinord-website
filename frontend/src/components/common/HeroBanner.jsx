import { ArrowRight } from 'lucide-react'
import { localize } from '../../data/siteSettings'
import { mediaUrl } from '../../services/api'
import '../../styles/heroBanner.css'

export default function HeroBanner({ banner, language, preview = false }) {
  const title = localize(banner.title, language)
  const description = localize(banner.description, language)
  const label = localize(banner.buttonLabel, language) || (language === 'mr' ? 'अधिक माहिती' : 'Learn more')
  const kind = banner.kind === 'offer'
    ? (language === 'mr' ? 'खास ऑफर' : 'Special offer')
    : (language === 'mr' ? 'जाहिरात' : 'Advertisement')
  const image = mediaUrl(banner.imageUrl)
  const Heading = preview ? 'strong' : 'h1'
  const Action = preview ? 'span' : 'a'
  const link = preview ? {} : { href: banner.linkUrl }
  if (banner.layout === 'image') {
    const artwork = image && <img src={image} alt={title} />
    return (
      <div className="tr-banner tr-artwork">
        {banner.linkUrl && !preview ? <a {...link}>{artwork}</a> : artwork}
        {!preview && <h1 className="sr-only">{title}</h1>}
      </div>
    )
  }
  return (
    <div className={'tr-banner' + (preview ? ' tr-preview' : '')} lang={language}>
      {image && <img className="tr-banner-image" src={image} alt="" />}
      <div className="tr-banner-content">
        <div className="tr-banner-copy">
          <span className="tr-banner-label">{kind}</span>
          <Heading className="tr-banner-title">{title || 'Your headline'}</Heading>
          {description && <p>{description}</p>}
          {banner.linkUrl && <Action className="tr-banner-button" {...link}>{label}<ArrowRight /></Action>}
        </div>
      </div>
    </div>
  )
}
