import type { ReactNode } from 'react'

const routes = [
  'M120 0 V11 Q120 20 110 20 H67 Q58 20 58 29 V41',
  'M120 0 V11 Q120 20 130 20 H173 Q182 20 182 29 V41',
]

interface RouteBoardProps {
  source: ReactNode
  sourceLabel: string
  destinations: [string, string]
  values: [number, number] | [string, string]
  active?: number
  visit?: number
}

export function RouteBoard({
  source,
  sourceLabel,
  destinations,
  values,
  active,
  visit,
}: RouteBoardProps) {
  return (
    <div className="canary-board">
      <div className="canary-source-label">{sourceLabel}</div>
      <strong className="canary-source">{source}</strong>
      <svg
        className="canary-routes"
        viewBox="0 0 240 42"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {routes.map((path, index) => (
          <path key={path} d={path} className={index === active ? 'route-active' : ''} />
        ))}
        {active !== undefined && (
          <circle
            key={visit}
            r="4"
            className="canary-packet"
            style={{ offsetPath: `path('${routes[active]}')` }}
          />
        )}
      </svg>
      <div className="canary-destinations">
        {destinations.map((label, index) => (
          <div key={label} className="canary-destination" data-active={index === active}>
            <span>{label}</span>
            <strong>{values[index]}</strong>
          </div>
        ))}
      </div>
    </div>
  )
}
