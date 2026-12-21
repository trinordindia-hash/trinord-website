import { COMPANY } from '../utils/constants'
import { companyProfile } from './company'

export const localize = (value, language) => value?.[language] || value?.en || ''

export function siteSettings(saved = {}) {
  const phones = saved.phones?.length ? saved.phones : COMPANY.phones
  return {
    ...COMPANY,
    ...saved,
    phones,
    phoneLinks: phones.map(number => number.replace(/[^+0-9]/g, '')),
    whatsapp: saved.whatsapp || COMPANY.whatsappNumber,
    address: saved.address || COMPANY.address,
    email: saved.email || COMPANY.email,
    companyIntroduction: saved.companyIntroduction?.en ? saved.companyIntroduction : {
      en: companyProfile.en + '\n\nThe brochure also presents rental basis assets, annual maintenance contract and e-waste collection.',
      mr: companyProfile.mr + '\n\nब्रोशरमध्ये भाडेतत्त्वावरील अॅसेट, वार्षिक देखभाल करार आणि ई-कचरा संकलन यांचा समावेश आहे.',
    },
  }
}
