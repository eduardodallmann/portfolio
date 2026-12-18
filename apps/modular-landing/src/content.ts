import type { ProjectLink } from '@portfolio/contracts'
import flor from './assets/flor.webp'
import lua from './assets/lua.webp'
import serum from './assets/serum.webp'
import sol from './assets/sol.webp'

export const brands = [
  { name: 'Forma', theme: 'solar', portrait: sol },
  { name: 'Prisma', theme: 'lunar', portrait: lua },
] as const

export type Brand = (typeof brands)[number]
type Module = 'botanical' | 'collection' | 'ritual'

interface Market {
  name: string
  code: string
  language: 'pt-BR' | 'es-MX' | 'es-AR'
  officialLink: ProjectLink
  city: string
  sections: readonly [Module, Module]
}

export const markets = [
  {
    name: 'Brasil', code: 'BR', language: 'pt-BR', city: 'São Paulo',
    sections: ['botanical', 'collection'],
    officialLink: { href: 'https://accounts.natura-avon.com/queroserconsultora/', label: 'Visitar a página oficial no Brasil' },
  },
  {
    name: 'México', code: 'MX', language: 'es-MX', city: 'Ciudad de México',
    sections: ['collection', 'ritual'],
    officialLink: { href: 'https://registro.natura-avon.com/mx/quiero-ser-consultora', label: 'Visitar a página oficial no México' },
  },
  {
    name: 'Argentina', code: 'AR', language: 'es-AR', city: 'Buenos Aires',
    sections: ['ritual', 'botanical'],
    officialLink: { href: 'https://registro.natura-avon.com/ar/quiero-ser-consultora', label: 'Visitar a página oficial na Argentina' },
  },
] as const satisfies readonly Market[]

interface Feature {
  label: string
  title: string
  body: string
  image: string
}

interface Copy {
  hero: Record<Brand['theme'], { label: string; title: string; accent: string }>
  botanical: Feature
  collection: Feature
  ritual: { label: string; title: string; steps: readonly [string, string] }
}

const portuguese: Copy = {
  hero: {
    solar: { label: 'Coleção solar', title: 'Banho', accent: 'de luz.' },
    lunar: { label: 'Coleção lunar', title: 'Pele ao', accent: 'luar.' },
  },
  botanical: {
    label: 'Botânica', title: 'Flor de laranjeira', image: flor,
    body: 'Pétalas brancas, folhas verdes e um perfume cítrico delicado.',
  },
  collection: {
    label: 'Coleção', title: 'Óleo de pétalas', image: serum,
    body: 'Um óleo acetinado de toque leve e notas de flor de laranjeira.',
  },
  ritual: { label: 'Ritual de pele', title: 'Dois gestos de cuidado', steps: ['Aqueça o óleo nas mãos.', 'Massageie a pele devagar.'] },
}

const spanish: Copy = {
  hero: {
    solar: { label: 'Colección solar', title: 'Baño', accent: 'de luz.' },
    lunar: { label: 'Colección lunar', title: 'Piel de', accent: 'luna.' },
  },
  botanical: {
    label: 'Botánica', title: 'Flor de azahar', image: flor,
    body: 'Pétalos blancos, hojas verdes y un delicado aroma cítrico.',
  },
  collection: {
    label: 'Colección', title: 'Aceite de pétalos', image: serum,
    body: 'Un aceite de tacto sedoso con suaves notas de azahar.',
  },
  ritual: { label: 'Ritual de piel', title: 'Dos gestos de cuidado', steps: ['Entibia el aceite en tus manos.', 'Masajea la piel con suavidad.'] },
}

const copyByLanguage: Record<Market['language'], Copy> = {
  'pt-BR': portuguese,
  'es-MX': spanish,
  'es-AR': {
    ...spanish,
    ritual: { ...spanish.ritual, steps: ['Entibiá el aceite en tus manos.', 'Masajeá la piel con suavidad.'] },
  },
}

export function getLandingPage(brand: Brand, market: Market) {
  const copy = copyByLanguage[market.language]
  return {
    brand, city: market.city, language: market.language,
    hero: copy.hero[brand.theme], sections: market.sections,
    botanical: copy.botanical, collection: copy.collection, ritual: copy.ritual,
  }
}

export type LandingPage = ReturnType<typeof getLandingPage>
