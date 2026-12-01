import { MessageCircle } from 'lucide-react'
import { whatsappHref } from '../lib/contact'

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de saber mais sobre os vossos serviços.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Fale connosco pelo WhatsApp"
    >
      <MessageCircle size={21} strokeWidth={1.8} />
      <span>WhatsApp</span>
    </a>
  )
}
