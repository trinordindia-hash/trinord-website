import { useSiteContent } from './useSiteContent'

export function useWhatsApp(product) {
  const { settings } = useSiteContent()
  const text = product
    ? `Hello Trinord, I am interested in ${product}. Please share more information.`
    : 'Hello Trinord, I would like to know more about your company and services.'

  return `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(text)}`
}
