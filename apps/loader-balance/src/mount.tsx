import { useId, useState } from 'react'
import { createRoot } from 'react-dom/client'
import type { Mount } from '@portfolio/contracts'
import { Icon } from '@portfolio/ui-react'
import { Balance } from './Balance'
import { Rollout } from './Rollout'
import './loader-balance.css'

const tabs = [
  { label: 'Balanceamento', Panel: Balance },
  { label: 'Segregação', Panel: Rollout },
]

function LoaderBalance() {
  const id = useId()
  const [selected, setSelected] = useState(0)

  return (
    <section className="loader-balance" aria-label="Simulador de distribuição de tráfego">
      <div className="loader-balance-brand">
        <span>
          <Icon name="route" />
        </span>
        Distribuição de tráfego
      </div>
      <div className="loader-balance-tabs" role="tablist" aria-label="Modo da simulação">
        {tabs.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={selected === index}
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => {
              const next = { ArrowRight: 1 - index, ArrowLeft: 1 - index, Home: 0, End: 1 }[
                event.key
              ]
              if (next === undefined) return
              event.preventDefault()
              setSelected(next)
              document.getElementById(`${id}-tab-${next}`)?.focus()
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="loader-balance-panels">
        {tabs.map(({ label, Panel }, index) => (
          <div
            key={label}
            role="tabpanel"
            id={`${id}-panel-${index}`}
            aria-labelledby={`${id}-tab-${index}`}
            inert={selected !== index}
          >
            <Panel visible={selected === index} />
          </div>
        ))}
      </div>
    </section>
  )
}

export const mount: Mount = async (host) => {
  const root = createRoot(host)
  root.render(<LoaderBalance />)
  return () => root.unmount()
}
