export type TemplateLayout =
  | 'corporate'
  | 'architecture'
  | 'food'
  | 'commerce'
  | 'travel'
  | 'health'
  | 'beauty'
  | 'learning'
  | 'editorial'
  | 'agriculture'
  | 'finance'
  | 'fitness'
  | 'hospitality'
  | 'media'
  | 'construction'
  | 'audio'
  | 'dashboard'
  | 'personal'

export interface WebsiteTemplate {
  id: string
  name: string
  category: string
  description: string
  accent: string
  tint: string
  layout: TemplateLayout
  wordmark: string
}

// Cada modelo tem uma identidade visual própria. As pré-visualizações são ilustrações originais
// em SVG, para que a biblioteca possa crescer sem depender de imagens genéricas ou externas.
export const templates: WebsiteTemplate[] = [
  {
    id: 'nexo',
    name: 'Nexo',
    category: 'Negócios',
    description: 'Uma presença confiante para consultoras, escritórios e empresas de serviços.',
    accent: '#168BFF',
    tint: '#EAF4FF',
    layout: 'corporate',
    wordmark: 'NEXO',
  },
  {
    id: 'lume',
    name: 'Lume',
    category: 'Imobiliário',
    description: 'Imóveis em primeiro plano, com pesquisa simples e apresentação cuidada.',
    accent: '#C59662',
    tint: '#F4EEE7',
    layout: 'architecture',
    wordmark: 'LUME',
  },
  {
    id: 'kiala',
    name: 'Kiala',
    category: 'Restauração',
    description: 'Um espaço digital apetitoso para restaurantes, cafés e experiências locais.',
    accent: '#E77742',
    tint: '#FFF0E8',
    layout: 'food',
    wordmark: 'KIALA',
  },
  {
    id: 'vela',
    name: 'Vela',
    category: 'Comércio',
    description: 'Uma montra online elegante, preparada para destacar produtos e colecções.',
    accent: '#A774C8',
    tint: '#F4ECFA',
    layout: 'commerce',
    wordmark: 'VELA',
  },
  {
    id: 'atlas',
    name: 'Atlas',
    category: 'Turismo',
    description: 'Destinos, roteiros e reservas apresentados de forma clara e inspiradora.',
    accent: '#2CA995',
    tint: '#E8F6F2',
    layout: 'travel',
    wordmark: 'ATLAS',
  },
  {
    id: 'pulso',
    name: 'Pulso',
    category: 'Bem-estar',
    description: 'Uma experiência acolhedora para clínicas, profissionais e centros de saúde.',
    accent: '#4D9D91',
    tint: '#EAF5F2',
    layout: 'health',
    wordmark: 'PULSO',
  },
  {
    id: 'casa-norte',
    name: 'Casa Norte',
    category: 'Imobiliário',
    description: 'Linhas arquitectónicas e espaços amplos para estúdios e projectos residenciais.',
    accent: '#718B81',
    tint: '#EEF2EF',
    layout: 'architecture',
    wordmark: 'CASA NORTE',
  },
  {
    id: 'mavie',
    name: 'Mavie',
    category: 'Bem-estar',
    description: 'Uma identidade leve para beleza, estética e cuidado pessoal.',
    accent: '#CE7893',
    tint: '#F9EDF1',
    layout: 'beauty',
    wordmark: 'MAVIE',
  },
  {
    id: 'bantu',
    name: 'Bantu',
    category: 'Educação',
    description: 'Conteúdos, cursos e inscrições organizados numa experiência de aprendizagem.',
    accent: '#E2A344',
    tint: '#FBF3E4',
    layout: 'learning',
    wordmark: 'BANTU',
  },
  {
    id: 'mosaico',
    name: 'Mosaico',
    category: 'Criativo',
    description: 'Um portfólio editorial para estúdios, fotógrafos e profissionais criativos.',
    accent: '#6A71DB',
    tint: '#EEEFFD',
    layout: 'editorial',
    wordmark: 'MOSAICO',
  },
  {
    id: 'terra-viva',
    name: 'Terra Viva',
    category: 'Negócios',
    description: 'Uma apresentação próxima para agricultura, produção e marcas sustentáveis.',
    accent: '#638E50',
    tint: '#EEF4E9',
    layout: 'agriculture',
    wordmark: 'TERRA VIVA',
  },
  {
    id: 'linka',
    name: 'Linka',
    category: 'Tecnologia',
    description: 'Uma base digital directa para serviços financeiros e produtos fintech.',
    accent: '#286FE6',
    tint: '#EAF0FD',
    layout: 'finance',
    wordmark: 'LINKA',
  },
  {
    id: 'habito',
    name: 'Hábito',
    category: 'Bem-estar',
    description: 'Rotinas, aulas e planos em destaque para ginásios e marcas de movimento.',
    accent: '#D34F58',
    tint: '#FCEDEE',
    layout: 'fitness',
    wordmark: 'HÁBITO',
  },
  {
    id: 'muxima',
    name: 'Muxima',
    category: 'Eventos',
    description: 'Uma página de impacto para conferências, encontros e eventos especiais.',
    accent: '#D89337',
    tint: '#FAF0E1',
    layout: 'editorial',
    wordmark: 'MUXIMA',
  },
  {
    id: 'kubo',
    name: 'Kubo',
    category: 'Turismo',
    description: 'Uma experiência de hospitalidade calorosa para hotéis, lodges e alojamentos.',
    accent: '#98755E',
    tint: '#F3ECE7',
    layout: 'hospitality',
    wordmark: 'KUBO',
  },
  {
    id: 'onda',
    name: 'Onda',
    category: 'Criativo',
    description: 'Um ponto de encontro para editoras, projectos culturais e media digitais.',
    accent: '#197FA3',
    tint: '#E7F2F6',
    layout: 'media',
    wordmark: 'ONDA',
  },
  {
    id: 'novo-lar',
    name: 'Novo Lar',
    category: 'Imobiliário',
    description: 'Uma vitrine organizada para construção, empreendimentos e novas habitações.',
    accent: '#3A8D97',
    tint: '#E8F3F4',
    layout: 'construction',
    wordmark: 'NOVO LAR',
  },
  {
    id: 'semba',
    name: 'Semba',
    category: 'Criativo',
    description: 'Uma presença vibrante para artistas, músicos e projectos de entretenimento.',
    accent: '#E45E45',
    tint: '#FCEDE9',
    layout: 'audio',
    wordmark: 'SEMBA',
  },
  {
    id: 'nimbu',
    name: 'Nimbu',
    category: 'Tecnologia',
    description: 'Um lançamento de produto digital com benefícios e informação bem estruturados.',
    accent: '#596BDD',
    tint: '#ECEEFC',
    layout: 'dashboard',
    wordmark: 'NIMBU',
  },
  {
    id: 'essencia',
    name: 'Essência',
    category: 'Negócios',
    description: 'Uma apresentação pessoal e serena para especialistas e consultores independentes.',
    accent: '#A27C59',
    tint: '#F4EFE9',
    layout: 'personal',
    wordmark: 'ESSÊNCIA',
  },
]

export const templateCategories = ['Todos', ...Array.from(new Set(templates.map((template) => template.category)))]
