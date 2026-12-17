import { useId, useState } from 'react'
import { Icon } from '@portfolio/ui-react'
import { RouteBoard } from './RouteBoard'

interface Visitor {
  ip: string
  version: 0 | 1
}

export function Balance({ visible }: { visible: boolean }) {
  const slider = useId()
  const [shareB, setShareB] = useState(50)
  const [traffic, setTraffic] = useState({
    a: 0,
    b: 0,
    visitors: [] as Visitor[],
    current: 0,
    returning: false,
    routeChange: 0,
  })
  const visitor = traffic.visitors[traffic.current]

  function newVisitor() {
    setTraffic((previous) => {
      const total = previous.a + previous.b + 1
      const targetB = Math.round((total * shareB) / 100)
      const toB = previous.b < targetB
      const ip = `10.${Math.floor(total / 65536)}.${Math.floor(total / 256) % 256}.${total % 256}`
      const visitor: Visitor = { ip, version: toB ? 1 : 0 }
      return {
        a: previous.a + Number(!toB),
        b: previous.b + Number(toB),
        visitors: [...previous.visitors, visitor],
        current: previous.visitors.length,
        returning: false,
        routeChange: previous.routeChange + 1,
      }
    })
  }

  function revisit(index: number, replayRoute = false) {
    setTraffic((previous) => ({
      ...previous,
      current: index,
      returning: true,
      routeChange: replayRoute ? previous.routeChange + 1 : previous.routeChange,
    }))
  }

  const version = visitor?.version === 0 ? 'A' : 'B'
  return (
    <>
      <h3>Distribuição A/B</h3>
      <p className="loader-balance-intro">
        Ajuste a divisão e envie visitantes para duas versões de uma página.
      </p>
      <RouteBoard
        sourceLabel="IP do visitante"
        source={
          visitor ? (
            <select
              className="loader-balance-ip"
              aria-label="Selecionar IP do visitante"
              value={traffic.current}
              onChange={(event) => revisit(Number(event.target.value))}
            >
              {traffic.visitors.map(({ ip }, index) => (
                <option key={ip} value={index}>
                  {ip}
                </option>
              ))}
            </select>
          ) : (
            'Aguardando visita'
          )
        }
        destinations={['Versão A', 'Versão B']}
        values={[traffic.a, traffic.b]}
        active={visitor?.version}
        visible={visible}
        routeChange={traffic.routeChange}
      />
      <label className="loader-balance-split" htmlFor={slider}>
        <span>
          A <b>{100 - shareB}%</b>
        </span>
        <span>
          B <b>{shareB}%</b>
        </span>
      </label>
      <input
        type="range"
        id={slider}
        aria-label="Percentual destinado à versão B"
        aria-valuetext={`A ${100 - shareB}%, B ${shareB}%`}
        min="0"
        max="100"
        value={shareB}
        onChange={(event) => setShareB(Number(event.target.value))}
      />
      <button type="button" className="loader-balance-send" onClick={newVisitor}>
        <Icon name="plus" /> Novo visitante
      </button>
      <button
        type="button"
        className="loader-balance-repeat"
        onClick={() => revisit(traffic.current, true)}
        disabled={!visitor}
      >
        Repetir visita do mesmo IP
      </button>
      <p role="status" className="loader-balance-feedback">
        {!visitor
          ? 'Os contadores mostram visitantes únicos.'
          : traffic.returning
            ? `O mesmo IP continua na versão ${version}. Contagem mantida.`
            : `Visitante ${traffic.a + traffic.b} entrou na versão ${version}.`}
      </p>
    </>
  )
}
