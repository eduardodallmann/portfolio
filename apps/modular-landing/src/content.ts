export const brands = { forma: 'Forma', prisma: 'Prisma' }
export const markets = { BR: 'Brasil', MX: 'México' }

export type Brand = keyof typeof brands
export type Market = keyof typeof markets
type Section = 'program' | 'visit'

export interface LandingPage {
  brandName: string
  theme: Brand
  language: string
  edition: string
  title: string
  date: string
  sections: { kind: Section; heading: string; body: string }[]
}

export const compositions = [
  { label: 'Programa e visita', sections: ['program', 'visit'] },
  { label: 'Visita e programa', sections: ['visit', 'program'] },
  { label: 'Somente programa', sections: ['program'] },
] as const satisfies { label: string; sections: readonly Section[] }[]

const marketsContent = {
  BR: {
    language: 'pt-BR', city: 'São Paulo', date: '18–20 SET',
    program: 'Programa', visit: 'Visite', venue: 'Galpão do Pátio · Entrada livre',
  },
  MX: {
    language: 'es-MX', city: 'Ciudad de México', date: '09–11 OCT',
    program: 'Programa', visit: 'Visítanos', venue: 'Casa del Patio · Entrada libre',
  },
}

const exhibitions = {
  forma: {
    BR: { title: 'Matéria em movimento', program: 'Gravura em relevo e oficina de impressão manual.' },
    MX: { title: 'Materia en movimiento', program: 'Grabado en relieve y taller de impresión manual.' },
  },
  prisma: {
    BR: { title: 'Espectros de luz', program: 'Instalações de luz e laboratório aberto de cor.' },
    MX: { title: 'Espectros de luz', program: 'Instalaciones de luz y laboratorio abierto de color.' },
  },
} satisfies Record<Brand, Record<Market, { title: string; program: string }>>

export function getLandingPage(brand: Brand, market: Market, order: readonly Section[]): LandingPage {
  const local = marketsContent[market]
  const exhibition = exhibitions[brand][market]
  const modules = {
    program: { heading: local.program, body: exhibition.program },
    visit: { heading: local.visit, body: local.venue },
  }
  return {
    brandName: brands[brand],
    theme: brand,
    language: local.language,
    edition: local.city,
    title: exhibition.title,
    date: local.date,
    sections: order.map(kind => ({ kind, ...modules[kind] })),
  }
}
