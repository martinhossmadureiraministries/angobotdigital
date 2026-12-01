export const WHATSAPP_DISPLAY = '+244 974 723 062'
const WHATSAPP_NUMBER = '244974723062'

export function whatsappHref(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
