type MiddleField = 'phone' | 'email' | 'gender' | 'postalCode' | 'birthday'
export type Field = 'document' | 'name' | MiddleField
export type Step = Field | 'saving' | 'success'

const brands = {
  forma: { name: 'Forma', accent: '#803e26', tint: '#f7ece3' },
  prisma: { name: 'Prisma', accent: '#5c4278', tint: '#f0ebf5' },
}

interface Journey {
  brand: keyof typeof brands
  sequence: readonly MiddleField[]
}

export interface Market {
  name: string
  code: string
  language: 'pt-BR' | 'es-MX' | 'es-AR'
  journeys: readonly [Journey, ...Journey[]]
  document: { label: string; mask: string; pattern: string; example: string }
  phoneMask: string
}

export const markets: readonly Market[] = [
  {
    name: 'Brasil', code: 'BR', language: 'pt-BR',
    document: { label: 'CPF', mask: '999.999.999-99', pattern: '[0-9]{3}\\.[0-9]{3}\\.[0-9]{3}-[0-9]{2}', example: '123.456.789-00' },
    phoneMask: '(99) 9 9999-9999',
    journeys: [{ brand: 'forma', sequence: ['phone', 'postalCode', 'email', 'birthday', 'gender'] }],
  },
  {
    name: 'México', code: 'MX', language: 'es-MX',
    document: { label: 'CURP', mask: 'AAAA999999AAAAAAX9', pattern: '[A-Z]{4}[0-9]{6}[HMX][A-Z]{5}[A-Z0-9][0-9]', example: 'ABCD900101HDFXYZ09' },
    phoneMask: '99999 99999',
    journeys: [{ brand: 'prisma', sequence: ['email', 'phone', 'birthday', 'gender'] }],
  },
  {
    name: 'Argentina', code: 'AR', language: 'es-AR',
    document: { label: 'DNI', mask: '99 999 999', pattern: '[0-9]{2} [0-9]{3} [0-9]{2,3}', example: '12 345 678' },
    phoneMask: '99 9999 9999',
    journeys: [{ brand: 'forma', sequence: ['birthday', 'gender', 'phone', 'email'] }],
  },
]

export function registrationFor(journey: Journey) {
  const steps: Step[] = ['document', 'name', ...journey.sequence, 'saving', 'success']
  return { brand: brands[journey.brand], steps }
}

// Only emit separators when another character follows, so partially typed values stay editable.
export function formatMasked(value: string, mask: string) {
  const source = value.toUpperCase().replace(/[^A-Z0-9]/g, '')
  const slots: Record<string, RegExp> = { '9': /[0-9]/, A: /[A-Z]/, X: /[A-Z0-9]/ }
  let result = ''
  let separators = ''
  let i = 0
  for (const token of mask) {
    const accepts = slots[token]
    if (!accepts) {
      separators += token
      continue
    }
    while (i < source.length && !accepts.test(source[i])) i++
    if (i === source.length) break
    result += separators + source[i++]
    separators = ''
  }
  return result
}
