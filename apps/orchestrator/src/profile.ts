import type { Profile } from '@portfolio/contracts'

const monthFormat = new Intl.DateTimeFormat('pt-BR', {
  month: 'long', year: 'numeric', timeZone: 'UTC',
})

export function formatPeriod({ start, end }: { start: string; end: string | null }) {
  const month = (value: string) => monthFormat.format(new Date(value + '-01T00:00:00Z'))
  return `${month(start)} – ${end ? month(end) : 'atual'}`
}

export function toSiteProfile(profile: Profile) {
  const { name, role, introduction, about, technologies, contact, education } = profile
  const jobs = profile.experience.flatMap(({ company, assignment, roles, portfolio }) =>
    portfolio ? [{
      company, assignment, roles, ...portfolio,
      period: formatPeriod({ start: roles[roles.length - 1].start, end: roles[0].end }),
    }] : [],
  )
  return { name, role, introduction, about, technologies, contact, education, jobs }
}

export type SiteProfile = ReturnType<typeof toSiteProfile>
