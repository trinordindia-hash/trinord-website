import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

export function createOfficeMap(element, position, mapUrl, label, onError) {
  const map = L.map(element, {
    scrollWheelZoom: false,
    dragging: !window.matchMedia('(pointer: coarse)').matches,
    zoomControl: false,
  }).setView(position, 17)
  map.attributionControl.setPrefix(false)
  L.control.zoom({ position: 'topright' }).addTo(map)

  const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  })
  let loaded = false
  tiles.once('tileload', () => { loaded = true })
  tiles.once('load', () => { if (!loaded) onError() })
  tiles.addTo(map)

  const pin = document.createElement('a')
  pin.textContent = 'Trinord'
  pin.href = mapUrl
  pin.target = '_blank'
  pin.rel = 'noreferrer'
  pin.setAttribute('aria-label', 'Trinord · ' + label)
  const icon = L.divIcon({ html: pin, className: 'office-pin', iconSize: [106, 58], iconAnchor: [53, 58] })
  L.marker(position, { icon, keyboard: false }).addTo(map)
  return () => map.remove()
}
