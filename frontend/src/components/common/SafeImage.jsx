export default function SafeImage({ src, alt = '', className = '', loading = 'lazy' }) {
  function handleError(event) {
    event.currentTarget.onerror = null
    event.currentTarget.style.display = 'none'
  }

  if (!src) return null
  return <img key={src} className={className} src={src} alt={alt} loading={loading} onError={handleError} />
}
