import { COMPANY, officeLocation } from '../utils/constants'
import { companyProfile } from './company'

export const localize = (value, language) => value?.[language] || value?.en || ''

export function siteSettings(saved = {}) {
  const phones = saved.phones?.length ? saved.phones : COMPANY.phones
  const address = saved.address || COMPANY.address
  return {
    ...COMPANY,
    ...saved,
    phones,
    phoneLinks: phones.map(number => number.replace(/[^+0-9]/g, '')),
    whatsapp: saved.whatsapp || COMPANY.whatsappNumber,
    address,
    location: officeLocation(address),
    email: saved.email || COMPANY.email,
    companyIntroduction: saved.companyIntroduction?.en ? saved.companyIntroduction : companyProfile,
  }
}
