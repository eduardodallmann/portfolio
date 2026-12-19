import { z } from 'zod'

const text = z.string().trim().min(1)
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/)
const period = z.object({ start: month, end: month.nullable() })
const group = z.object({ label: text, items: z.array(text).nonempty() })
const webUrl = z.url({ protocol: /^https$/ })

export const profileSchema = z.object({
  name: text,
  role: text,
  introduction: text,
  about: z.array(text).nonempty(),
  technologies: z.array(text).nonempty(),
  contact: z.object({
    location: text,
    email: z.email(),
    phone: text,
    whatsapp: webUrl,
    linkedin: webUrl,
    github: webUrl,
  }),
  education: z.array(period.extend({ degree: text, institution: text.optional() })),
  experience: z.array(z.object({
    company: text,
    assignment: text.optional(),
    roles: z.array(period.extend({ title: text, details: z.array(text).nonempty() })).nonempty(),
    portfolio: z.object({ title: text, summary: text, stack: z.array(text) }).optional(),
  })),
  resume: z.object({
    headline: text,
    summary: z.array(text).nonempty(),
    skills: z.array(group),
    languages: z.array(z.object({ name: text, level: text })),
  }),
})

export type Profile = z.infer<typeof profileSchema>

export interface Balance {
  requestsPerMinute: number
  nodes: { name: string; share: number }[]
}

export interface Transfers {
  currency: string
  entries: { reference: string; recipient: string; amountCents: number }[]
}

export interface ProjectLink {
  href: string
  label: string
}

export interface MountOptions {
  onProjectLinkChange?: (link: ProjectLink) => void
}

/** Each remote owns its subtree and returns a disposer to the host. */
export type Mount = (host: HTMLElement, options?: MountOptions) => Promise<() => void>
