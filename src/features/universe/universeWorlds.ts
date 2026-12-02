import { templates, type WebsiteTemplate } from '../../data/templates'

export type UniverseWorldId = WebsiteTemplate['id']
export type UniverseRegionId = 'business-innovation' | 'hospitality-experiences' | 'health-wellbeing' | 'knowledge-impact' | 'spaces-operations'
export type UniverseWorldIconKey =
  | 'building' | 'utensils' | 'hotel' | 'medical' | 'school' | 'home' | 'person' | 'shop'
  | 'beauty' | 'barber' | 'fitness' | 'construction' | 'law' | 'transport' | 'travel'
  | 'events' | 'community' | 'agriculture' | 'technology' | 'resume'

export interface UniverseRegion {
  id: UniverseRegionId
  code: string
  name: string
  shortName: string
  description: string
  color: string
  center: [number, number]
  worldIds: UniverseWorldId[]
}

export interface UniverseWorld {
  id: UniverseWorldId
  number: number
  name: string
  category: string
  description: string
  accent: string
  regionId: UniverseRegionId
  regionName: string
  regionCode: string
  icon: UniverseWorldIconKey
  position: [number, number]
  href: string
}

const regionDefinitions: UniverseRegion[] = [
  {
    id: 'business-innovation',
    code: 'SECTOR 01',
    name: 'Negócios & inovação',
    shortName: 'Negócios',
    description: 'Marcas, produtos e ideias que fazem novos negócios avançar.',
    color: '#168BFF',
    center: [-5.05, 2.75],
    worldIds: ['empresa', 'portfolio-pessoal', 'loja-online', 'startup-tecnologica'],
  },
  {
    id: 'hospitality-experiences',
    code: 'SECTOR 02',
    name: 'Hospitalidade & experiências',
    shortName: 'Experiências',
    description: 'Lugares, sabores, viagens e momentos para descobrir.',
    color: '#65C8FF',
    center: [0, 3.75],
    worldIds: ['restaurante', 'hotel', 'agencia-turismo', 'eventos'],
  },
  {
    id: 'health-wellbeing',
    code: 'SECTOR 03',
    name: 'Saúde & bem-estar',
    shortName: 'Bem-estar',
    description: 'Cuidados, movimento e serviços pensados para as pessoas.',
    color: '#57D6C8',
    center: [5.05, 2.75],
    worldIds: ['clinica', 'salao-beleza', 'barbearia', 'ginasio'],
  },
  {
    id: 'knowledge-impact',
    code: 'SECTOR 04',
    name: 'Conhecimento & impacto',
    shortName: 'Conhecimento',
    description: 'Aprendizagem, orientação e iniciativas com propósito.',
    color: '#9B91FF',
    center: [-3.25, -3.15],
    worldIds: ['escola', 'escritorio-juridico', 'ong', 'curriculo-digital'],
  },
  {
    id: 'spaces-operations',
    code: 'SECTOR 05',
    name: 'Espaços & operações',
    shortName: 'Operações',
    description: 'Estruturas, produção e ligações que mantêm tudo em movimento.',
    color: '#FFC978',
    center: [3.25, -3.15],
    worldIds: ['imobiliaria', 'construcao-civil', 'transportes-logistica', 'agricultura'],
  },
]

const worldIcons: Record<string, UniverseWorldIconKey> = {
  empresa: 'building',
  restaurante: 'utensils',
  hotel: 'hotel',
  clinica: 'medical',
  escola: 'school',
  imobiliaria: 'home',
  'portfolio-pessoal': 'person',
  'loja-online': 'shop',
  'salao-beleza': 'beauty',
  barbearia: 'barber',
  ginasio: 'fitness',
  'construcao-civil': 'construction',
  'escritorio-juridico': 'law',
  'transportes-logistica': 'transport',
  'agencia-turismo': 'travel',
  eventos: 'events',
  ong: 'community',
  agricultura: 'agriculture',
  'startup-tecnologica': 'technology',
  'curriculo-digital': 'resume',
}

const nodeOffsets: [number, number][] = [
  [-0.82, 0.68],
  [0.82, 0.68],
  [-0.82, -0.68],
  [0.82, -0.68],
]

const templateById = new Map(templates.map((template) => [template.id, template]))
const assignedIds = regionDefinitions.flatMap((region) => region.worldIds)
const uniqueAssignedIds = new Set(assignedIds)

if (
  assignedIds.length !== templates.length
  || uniqueAssignedIds.size !== templates.length
  || templates.some((template) => !uniqueAssignedIds.has(template.id))
  || templates.some((template) => !worldIcons[template.id])
) {
  throw new Error('Cada template existente deve corresponder a um único mundo do universo.')
}

export const universeRegions = regionDefinitions

export const universeWorlds: UniverseWorld[] = regionDefinitions.flatMap((region) => (
  region.worldIds.map((id, regionIndex) => {
    const template = templateById.get(id)
    const icon = worldIcons[id]
    const offset = nodeOffsets[regionIndex]

    if (!template || !icon || !offset) {
      throw new Error(`Não foi possível preparar o mundo ${id}.`)
    }

    return {
      id,
      number: templates.findIndex((item) => item.id === id) + 1,
      name: template.name,
      category: template.category,
      description: template.description,
      accent: template.accent,
      regionId: region.id,
      regionName: region.name,
      regionCode: region.code,
      icon,
      position: [region.center[0] + offset[0], region.center[1] + offset[1]],
      href: `/sites/${id}/index.html`,
    }
  })
))

export const getUniverseWorld = (id: UniverseWorldId | null) => (
  id ? universeWorlds.find((world) => world.id === id) ?? null : null
)
