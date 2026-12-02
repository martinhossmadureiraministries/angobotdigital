const companyImage = '/images/templates/detail-empresa.jpg'
const hotelImage = '/images/templates/detail-hotel.jpg'
const portfolioImage = '/images/templates/detail-portfolio-pessoal.jpg'
const estateImage = '/images/templates/detail-imobiliaria.jpg'

export const templateImages: Record<string, string> = {
  empresa: companyImage,
  restaurante: '/images/templates/detail-restaurante.jpg',
  hotel: hotelImage,
  clinica: '/images/templates/detail-clinica.jpg',
  escola: '/images/templates/detail-escola.jpg',
  imobiliaria: estateImage,
  'portfolio-pessoal': portfolioImage,
  'loja-online': '/images/templates/detail-loja-online.jpg',
  'salao-beleza': '/images/templates/detail-salao-beleza.jpg',
  barbearia: '/images/templates/detail-barbearia.jpg',
  ginasio: '/images/templates/detail-ginasio.jpg',
  'construcao-civil': '/images/templates/detail-construcao-civil.jpg',
  'escritorio-juridico': '/images/templates/detail-escritorio-juridico.jpg',
  'transportes-logistica': '/images/templates/detail-transportes-logistica.jpg',
  'agencia-turismo': '/images/templates/detail-agencia-turismo.jpg',
  eventos: '/images/templates/detail-eventos.jpg',
  ong: '/images/templates/detail-ong.jpg',
  agricultura: '/images/templates/detail-agricultura.jpg',
  'startup-tecnologica': '/images/templates/detail-startup-tecnologica.jpg',
  'curriculo-digital': '/images/templates/detail-curriculo-digital.jpg',
}

export function getTemplateImage(templateId: string) {
  return templateImages[templateId]
}

export function getTemplatePreviewImage(templateId: string) {
  const image = getTemplateImage(templateId)
  return image?.replace('/images/templates/', '/images/templates/previews/').replace(/\.jpe?g$/i, '.webp')
}
