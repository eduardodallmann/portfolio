import './switch.css'
import type { IconName } from '@portfolio/ui'
import { createElement, type ComponentProps, type ReactNode } from 'react'

if (!import.meta.env.SSR) await import('@portfolio/ui')

export function Metric({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return createElement(
    'portfolio-metric',
    null,
    <span slot="label">{label}</span>,
    children,
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return createElement('portfolio-tag', null, children)
}

export function Card({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return createElement('portfolio-card', { className }, children)
}

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return createElement('portfolio-icon', { name, className, 'aria-hidden': 'true' })
}

export function SectionHeading({
  label,
  title,
  accent,
}: {
  label: string
  title: string
  accent: string
}) {
  return createElement(
    'portfolio-section-heading',
    null,
    <span slot="label">{label}</span>,
    title,
    <span slot="accent">{accent}</span>,
  )
}

export function Brand({ href }: { href: string }) {
  return createElement('portfolio-brand', { href })
}

export function PhoneFrame({ children, className = '', ...props }: ComponentProps<'div'>) {
  return (
    <div {...props} className={`phone-device ${className}`}>
      {createElement('portfolio-phone-frame', null, children)}
    </div>
  )
}

export function CountrySelector<T extends { code: string; name: string }>({
  countries, selected, onSelect,
}: {
  countries: readonly T[]
  selected: T
  onSelect: (country: T) => void
}) {
  return (
    <div className="pf-switch" role="group" aria-label="País">
      {countries.map(country => (
        <button key={country.code} className="pf-country-code" type="button" title={country.name}
          aria-label={country.name} aria-pressed={country.code === selected.code} onClick={() => onSelect(country)}>
          {country.code}
        </button>
      ))}
    </div>
  )
}
