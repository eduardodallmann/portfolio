import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Metric } from '@portfolio/ui-react'
import type { Balance, Mount } from '@portfolio/contracts'

function BalancePanel() {
  const [data, setData] = useState<Balance>()
  const [error, setError] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      const response = await fetch('/api/loader-balance', {
        signal: controller.signal,
      })
      if (!response.ok) throw new Error('Falha ao carregar distribuição')
      setData(await response.json())
    }
    load().catch(() => {
      if (!controller.signal.aborted) setError(true)
    })
    return () => controller.abort()
  }, [])
  if (error) return <p role="alert">Distribuição indisponível.</p>
  if (!data) return <p role="status">Carregando distribuição…</p>
  return (
    <section
      aria-label="Distribuição de tráfego"
      style={{ fontFamily: 'system-ui' }}
    >
      <Metric label="Requisições por minuto">
        {data.requestsPerMinute.toLocaleString('pt-BR')}
      </Metric>
      {data.nodes.map((node) => (
        <div
          key={node.name}
          style={{
            display: 'grid',
            gridTemplateColumns: '6rem 1fr 3rem',
            alignItems: 'center',
            gap: 12,
            margin: '12px 0',
          }}
        >
          <span>{node.name}</span>
          <div style={{ height: 8, background: '#e7e9ed', borderRadius: 4 }}>
            <div
              style={{
                width: node.share + '%',
                background: '#384edc',
                height: '100%',
                borderRadius: 4,
              }}
            />
          </div>
          <strong>{node.share}%</strong>
        </div>
      ))}
    </section>
  )
}

export const mount: Mount = async (host) => {
  const root = createRoot(host)
  root.render(<BalancePanel />)
  return () => root.unmount()
}
