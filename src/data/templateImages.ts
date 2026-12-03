const companyImage = '/images/templates/detail-empresa.webp'
const hotelImage = '/images/templates/detail-hotel.webp'
const portfolioImage = '/images/templates/detail-portfolio-pessoal.webp'
const estateImage = '/images/templates/detail-imobiliaria.webp'

export const templateImages: Record<string, string> = {
  empresa: companyImage,
  restaurante: '/images/templates/detail-restaurante.webp',
  hotel: hotelImage,
  clinica: '/images/templates/detail-clinica.webp',
  escola: '/images/templates/detail-escola.webp',
  imobiliaria: estateImage,
  'portfolio-pessoal': portfolioImage,
  'loja-online': '/images/templates/detail-loja-online.webp',
  'salao-beleza': '/images/templates/detail-salao-beleza.webp',
  barbearia: '/images/templates/detail-barbearia.webp',
  ginasio: '/images/templates/detail-ginasio.webp',
  'construcao-civil': '/images/templates/detail-construcao-civil.webp',
  'escritorio-juridico': '/images/templates/detail-escritorio-juridico.webp',
  'transportes-logistica': '/images/templates/detail-transportes-logistica.webp',
  'agencia-turismo': '/images/templates/detail-agencia-turismo.webp',
  eventos: '/images/templates/detail-eventos.webp',
  ong: '/images/templates/detail-ong.webp',
  agricultura: '/images/templates/detail-agricultura.webp',
  'startup-tecnologica': '/images/templates/detail-startup-tecnologica.webp',
  'curriculo-digital': '/images/templates/detail-curriculo-digital.webp',
}

export function getTemplateImage(templateId: string) {
  return templateImages[templateId]
}

export function getTemplatePreviewImage(templateId: string) {
  const image = getTemplateImage(templateId)
  return image?.replace('/images/templates/', '/images/templates/previews/')
}
