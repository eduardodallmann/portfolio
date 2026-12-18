export const markets = [
  { code: 'BR', name: 'Brasil', language: 'pt-BR', contact: 'atendimento.br@orla.example' },
  { code: 'MX', name: 'México', language: 'es-MX', contact: 'ayuda.mx@orla.example' },
  { code: 'AR', name: 'Argentina', language: 'es-AR', contact: 'equipo.ar@orla.example' },
] as const

export type Market = (typeof markets)[number]
export type Template = 'registration' | 'otp'

export const sample = {
  name: 'Clara',
  registrationId: 'OR–2048',
  advisor: 'Luz Díaz',
  token: '482 916',
}

type RegistrationBlock = 'member' | 'store' | 'advisor' | 'steps'
type LocalBlock = { kind: RegistrationBlock; title: string; detail?: string }

type Copy = {
  inbox: string
  team: string
  to: string
  help: string
  registration: {
    subject: string
    heading: (name: string) => string
    intro: string
    blocks: LocalBlock[]
  }
  otp: { subject: string; heading: string; intro: (name: string) => string; expiry: string }
}

const spanishOtp: Copy['otp'] = {
  subject: 'Tu código de verificación',
  heading: 'Verifica tu identidad.',
  intro: name => `Hola, ${name}. Usa este código para confirmar tu correo electrónico.`,
  expiry: 'El código es válido durante 10 minutos.',
}

export const messages: Record<Market['code'], Copy> = {
  BR: {
    inbox: 'Caixa de entrada', team: 'Equipe Orla', to: 'para', help: 'Precisa de ajuda?',
    registration: {
      subject: 'Seu cadastro foi aprovado',
      heading: name => `Boas-vindas, ${name}!`,
      intro: 'Seu cadastro está pronto. Estes são os dados para começar a vender com a Orla.',
      blocks: [
        { kind: 'member', title: 'Seu número de cadastro' },
        { kind: 'store', title: 'Sua loja digital', detail: 'Sua vitrine já está disponível na área de vendas.' },
      ],
    },
    otp: {
      subject: 'Seu código de verificação', heading: 'Confirme sua identidade.',
      intro: name => `Olá, ${name}. Use este código para confirmar seu endereço de e-mail.`,
      expiry: 'O código vale por 10 minutos.',
    },
  },
  MX: {
    inbox: 'Bandeja de entrada', team: 'Equipo Orla', to: 'para', help: '¿Necesitas ayuda?',
    registration: {
      subject: 'Tu registro fue aprobado',
      heading: name => `¡Bienvenida, ${name}!`,
      intro: 'Tu registro está listo. Guarda tu número para hacer tu primer pedido.',
      blocks: [
        { kind: 'member', title: 'Tu número de registro' },
        { kind: 'advisor', title: 'Tu asesora', detail: 'Te acompañará en tu primer pedido.' },
      ],
    },
    otp: spanishOtp,
  },
  AR: {
    inbox: 'Bandeja de entrada', team: 'Equipo Orla', to: 'para', help: '¿Necesitás ayuda?',
    registration: {
      subject: 'Ya está lista tu cuenta',
      heading: name => `¡Hola, ${name}!`,
      intro: 'Aprobamos tu registro. Ya podés empezar a vender con Orla.',
      blocks: [
        { kind: 'advisor', title: 'Tu referente', detail: 'Contá con ella para empezar.' },
        { kind: 'steps', title: 'Tu primer pedido', detail: 'Ingresá al catálogo y elegí los productos de tu primer pedido.' },
      ],
    },
    otp: {
      ...spanishOtp, heading: 'Verificá tu identidad.',
      intro: name => `Hola, ${name}. Usá este código para confirmar tu correo electrónico.`,
    },
  },
}
