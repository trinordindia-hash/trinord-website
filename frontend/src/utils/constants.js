export const COMPANY = {
  name: 'TRINORD PVT. LTD.',
  phones: ['+91 7507 192 292', '+91 90 11 6666 94'],
  phoneLinks: ['+917507192292', '+919021666633'],
  email: 'trinordindia@gmail.com',
  address: 'Nagar, Manmad Rd, Savedi, Ahilyanagar, Maharashtra 414003, India',
  gstin: '27AXXPB8172C1Z7',
  whatsappNumber: '917507192292',
}

const officeCoordinates = [19.1286754, 74.7258322]
const officeMapUrl = 'https://maps.app.goo.gl/3pJpo39yw4DkQbCW7'

export function officeLocation(address) {
  // If an admin moves the office, use their new address instead of the Savedi pin.
  const position = address.trim() === COMPANY.address ? officeCoordinates : null
  const destination = encodeURIComponent(position ? position.join(',') : address.trim())
  return {
    position,
    directions: 'https://www.google.com/maps/dir/?api=1&destination=' + destination,
    mapUrl: position ? officeMapUrl : 'https://www.google.com/maps/search/?api=1&query=' + destination,
  }
}
