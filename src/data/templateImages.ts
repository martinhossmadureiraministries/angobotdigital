const businessTeam = '/images/templates/business-team.jpg'
const hospitality = '/images/templates/hospitality.jpg'
const creativeStudio = '/images/templates/creative-studio.jpg'
const realEstate = '/images/templates/real-estate.jpg'

export const templateImages: Record<string, string> = {
  empresa: businessTeam,
  restaurante: '/images/templates/restaurant.jpg',
  hotel: hospitality,
  clinica: '/images/templates/clinic.jpg',
  escola: '/images/templates/school.jpg',
  imobiliaria: realEstate,
  'portfolio-pessoal': creativeStudio,
  'loja-online': '/images/templates/shop.jpg',
  'salao-beleza': '/images/templates/beauty.jpg',
  barbearia: '/images/templates/barber.jpg',
  ginasio: '/images/templates/gym.jpg',
  'construcao-civil': '/images/templates/construction.jpg',
  'escritorio-juridico': '/images/templates/legal.jpg',
  'transportes-logistica': '/images/templates/logistics.jpg',
  'agencia-turismo': '/images/templates/tourism.jpg',
  eventos: '/images/templates/events.jpg',
  ong: '/images/templates/ngo.jpg',
  agricultura: '/images/templates/agriculture.jpg',
  'startup-tecnologica': '/images/templates/startup.jpg',
  'curriculo-digital': '/images/templates/resume.jpg',
}

export function getTemplateImage(templateId: string) {
  return templateImages[templateId]
}
