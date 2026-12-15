import contact from '../data/contact.json'

export const WHATSAPP_DISPLAY = contact.whatsappDisplay
export const WHATSAPP_E164 = contact.whatsappE164
export const CONTACT_EMAIL = contact.email
export const MINISTRY_EMAIL = contact.ministryEmail
const WHATSAPP_NUMBER = contact.whatsappNumber

export function whatsappHref(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
