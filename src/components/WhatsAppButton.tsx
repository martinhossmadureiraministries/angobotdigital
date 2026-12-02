import { MessageCircle } from 'lucide-react'
import { whatsappHref } from '../lib/contact'

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappHref('Olá, ANGOBOT DIGITAL AO! Gostaria de conversar sobre os vossos serviços digitais para o meu negócio.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Solicitar orçamento pelo WhatsApp comercial"
    >
      <MessageCircle size={21} strokeWidth={1.8} />
      <span>WhatsApp</span>
    </a>
  )
}
