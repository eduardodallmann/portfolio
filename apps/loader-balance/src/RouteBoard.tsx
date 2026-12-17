import { useLayoutEffect, useRef, type ReactNode } from 'react'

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
  visible: boolean
  routeChange: number
}

export function RouteBoard({
  source,
  sourceLabel,
  destinations,
  values,
  active,
  visible,
  routeChange,
}: RouteBoardProps) {
  const packet = useRef<SVGCircleElement>(null)
  const previousChange = useRef(routeChange)
  useLayoutEffect(() => {
    if (previousChange.current === routeChange) return
    previousChange.current = routeChange
    if (!visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const animation = packet.current?.animate(
      [{ offsetDistance: '0%' }, { offsetDistance: '100%' }],
      { duration: 550, easing: 'ease-out' },
    )
    return () => animation?.cancel()
  }, [routeChange, visible, active])

  return (
    <div className="loader-balance-board">
      <div className="loader-balance-source-label">{sourceLabel}</div>
      <strong className="loader-balance-source">{source}</strong>
      <svg
        className="loader-balance-routes"
        viewBox="0 0 240 42"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {routes.map((path) => (
          <path key={path} d={path} />
        ))}
        {active !== undefined && (
          <>
            <path d={routes[active]} className="route-active" />
            <circle
              ref={packet}
              r="4"
              className="loader-balance-packet"
              style={{ offsetPath: `path('${routes[active]}')` }}
            />
          </>
        )}
      </svg>
      <div className="loader-balance-destinations">
        {destinations.map((label, index) => (
          <div key={label} className="loader-balance-destination" data-active={index === active}>
            <span>{label}</span>
            <strong>{values[index]}</strong>
          </div>
        ))}
      </div>
    </div>
  )
}
