import { useWhatsApp } from '../../hooks/useWhatsApp'

export default function WhatsAppButton({ product, children, className = '' }) {
  return (
    <a className={className} href={useWhatsApp(product)} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}
