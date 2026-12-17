import { useId, useState } from 'react'
import { RouteBoard } from './RouteBoard'

const states = [
  ['BA', 'Bahia'],
  ['MG', 'Minas Gerais'],
  ['SC', 'Santa Catarina'],
  ['SP', 'São Paulo'],
]

export function Rollout() {
  const select = useId()
  const [allowed, setAllowed] = useState(['SC'])
  const [state, setState] = useState('SC')
  const enabled = allowed.includes(state)
  const name = states.find(([code]) => code === state)![1]

  function toggle(state: string) {
    setAllowed((previous) =>
      previous.includes(state) ? previous.filter((code) => code !== state) : [...previous, state],
    )
  }

  return (
    <>
      <h3>Liberação por estado</h3>
      <p className="canary-intro">
        Cada estado representa um grupo de clientes. Escolha quem pode ver o novo recurso.
      </p>
      <RouteBoard
        sourceLabel="Origem do visitante"
        source={name}
        destinations={['Versão atual', 'Novo recurso']}
        values={enabled ? ['—', 'Liberado'] : ['Mantida', '—']}
        active={Number(enabled)}
      />
      <fieldset className="canary-states">
        <legend>Estados com acesso</legend>
        {states.map(([code, label]) => (
          <label key={code} title={label}>
            <input
              type="checkbox"
              checked={allowed.includes(code)}
              aria-label={label}
              onChange={() => toggle(code)}
            />
            {code}
          </label>
        ))}
      </fieldset>
      <label className="canary-field-label" htmlFor={select}>
        Estado do visitante
      </label>
      <select id={select} value={state} onChange={(event) => setState(event.target.value)}>
        {states.map(([code, label]) => (
          <option value={code} key={code}>
            {label}
          </option>
        ))}
      </select>
      <p role="status" className="canary-feedback">
        {name}
        {enabled ? ' recebe o novo recurso.' : ' continua na versão atual.'}
      </p>
    </>
  )
}
