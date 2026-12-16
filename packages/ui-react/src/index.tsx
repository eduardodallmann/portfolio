import '@portfolio/ui'
import { createElement, type ReactNode } from 'react'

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
