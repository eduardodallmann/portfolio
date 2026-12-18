import type { Field } from './markets'

type Labels = Record<Exclude<Field, 'document'>, string>

const pt = {
  step: 'Etapa', of: 'de', title: 'Seu cadastro', document: 'Informe seu', example: 'Exemplo',
  help: 'Use dados fictícios para experimentar o cadastro.',
  labels: { name: 'Nome completo', phone: 'Celular', email: 'E-mail', postalCode: 'CEP', birthday: 'Data de nascimento', gender: 'Gênero' } satisfies Labels,
  prompts: { name: 'Como você se chama?', phone: 'Qual é o seu celular?', email: 'Qual é o seu e-mail?', birthday: 'Quando você nasceu?', postalCode: 'Qual é o seu CEP?', gender: 'Como você se identifica?' } satisfies Labels,
  genders: ['Mulher cis', 'Homem cis', 'Mulher trans', 'Homem trans', 'Travesti', 'Pessoa não binária', 'Pessoa de gênero fluido', 'Pessoa agênero', 'Outra identidade de gênero', 'Prefiro não informar'],
  select: 'Selecione uma opção', next: 'Avançar', back: 'Voltar', finish: 'Concluir',
  saving: 'Salvando suas informações…', success: 'Cadastro concluído!', restart: 'A demonstração vai recomeçar em instantes.',
}

const es: typeof pt = {
  step: 'Paso', of: 'de', title: 'Tu registro', document: 'Ingresa tu', example: 'Ejemplo',
  help: 'Usa datos ficticios para probar el registro.',
  labels: { name: 'Nombre completo', phone: 'Celular', email: 'Correo electrónico', postalCode: 'Código postal', birthday: 'Fecha de nacimiento', gender: 'Género' },
  prompts: { name: '¿Cómo te llamas?', phone: '¿Cuál es tu celular?', email: '¿Cuál es tu correo?', birthday: '¿Cuándo naciste?', postalCode: '¿Cuál es tu código postal?', gender: '¿Cómo te identificas?' },
  genders: ['Mujer cis', 'Hombre cis', 'Mujer trans', 'Hombre trans', 'Travesti', 'Persona no binaria', 'Persona de género fluido', 'Persona agénero', 'Otra identidad de género', 'Prefiero no decirlo'],
  select: 'Selecciona una opción', next: 'Continuar', back: 'Volver', finish: 'Finalizar',
  saving: 'Guardando tus datos…', success: '¡Registro completado!', restart: 'La demostración volverá a empezar en unos segundos.',
}

export const copyByLanguage = {
  'pt-BR': pt,
  'es-MX': es,
  'es-AR': { ...es, document: 'Ingresá tu', select: 'Seleccioná una opción', help: 'Usá datos ficticios para probar el registro.', prompts: { ...es.prompts, name: '¿Cómo te llamás?', gender: '¿Cómo te identificás?' } },
}
