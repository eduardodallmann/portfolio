import { useId, useState } from 'react'
import { createRoot } from 'react-dom/client'
import type { Mount } from '@portfolio/contracts'
import { Icon } from '@portfolio/ui-react'
import { Balance } from './Balance'
import { Rollout } from './Rollout'
import './canary.css'

const tabs = ['Balanceamento', 'Segregação']

function Canary() {
  const id = useId()
  const [selected, setSelected] = useState(0)

  return (
    <section className="canary" aria-label="Simulador Canary">
      <div className="canary-brand">
        <span>
          <Icon name="route" />
        </span>
        Canary
      </div>
      <div className="canary-tabs" role="tablist" aria-label="Modo da simulação">
        {tabs.map((tab, index) => (
          <button
            key={tab}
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
            {tab}
          </button>
        ))}
      </div>
      {[<Balance />, <Rollout />].map((panel, index) => (
        <div
          key={tabs[index]}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={selected !== index}
        >
          {panel}
        </div>
      ))}
    </section>
  )
}

export const mount: Mount = async (host) => {
  const root = createRoot(host)
  root.render(<Canary />)
  return () => root.unmount()
}
