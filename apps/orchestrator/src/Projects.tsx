import { useEffect, useRef, useState } from 'react'
import { Card, Icon, SectionHeading, Tag } from '@portfolio/ui-react'

const projects = [
  {
    title: 'Loader Balance',
    stack: 'React',
    description: 'Distribuição de tráfego entre servidores.',
    load: () => import('balance/mount'),
  },
  {
    title: 'Bank Value Transfers',
    stack: 'Angular',
    description: 'Consulta de transferências bancárias.',
    load: () => import('transfers/mount'),
  },
]

function Demo({ project }: { project: (typeof projects)[number] }) {
  const container = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>(
    'loading',
  )
  useEffect(() => {
    // Keep a separate mount point for each selection, even during slow imports.
    const target = document.createElement('div')
    container.current!.append(target)
    let active = true
    let dispose: (() => void) | undefined
    async function open() {
      const remote = await project.load()
      if (!active) return
      dispose = await remote.mount(target)
      if (active) setStatus('ready')
      else dispose()
    }
    open().catch((error) => {
      console.error('Falha ao carregar', project.title, error)
      if (active) setStatus('failed')
    })
    return () => {
      active = false
      dispose?.()
      target.remove()
    }
  }, [project])
  return (
    <section
      className="demo"
      id="demonstracao"
      aria-label={project.title}
      tabIndex={-1}
    >
      <header>
        <h3>{project.title}</h3>
        <Tag>{project.stack}</Tag>
      </header>
      {status === 'loading' && <p role="status">Conectando ao projeto…</p>}
      {status === 'failed' && (
        <p role="alert">
          Projeto indisponível. Verifique se o microfront está em execução.
        </p>
      )}
      <div ref={container} />
    </section>
  )
}

export function Projects() {
  const [selected, select] = useState(0)
  const panel = useRef<HTMLDivElement>(null)

  function openProject(index: number) {
    select(index)
    requestAnimationFrame(() => {
      panel.current
        ?.querySelector<HTMLElement>('.demo')
        ?.focus({ preventScroll: true })
      panel.current?.scrollIntoView({ block: 'start' })
    })
  }

  return (
    <section id="projetos" className="section wrap">
      <SectionHeading label="Projetos" title="Projetos em" accent="destaque." />
      <div className="card-grid">
        {projects.map((project, index) => (
          <Card className={'project-card project-' + index} key={project.title}>
            <div className="project-cover" aria-hidden="true">
              {index === 0 ? (
                <div className="traffic-graphic">
                  <div className="mini-bar">
                    <i />
                    <i />
                    <i />
                    <b>/ traffic</b>
                  </div>
                  <div className="traffic-value">
                    12.840 <small>req/min</small>
                  </div>
                  <div className="chart">
                    {[25, 39, 32, 53, 46, 67, 56, 79, 64, 91, 75, 100].map(
                      (height) => (
                        <i key={height} style={{ height: height + '%' }} />
                      ),
                    )}
                  </div>
                </div>
              ) : (
                <div className="transfer-graphic">
                  <div className="bank-card back-card" />
                  <div className="bank-card front-card">
                    <Icon name="chip" className="chip" />
                    <Icon name="arrow" />
                    <strong>•••• &nbsp; •••• &nbsp; 1042</strong>
                  </div>
                </div>
              )}
            </div>
            <div className="project-copy">
              <div className="tags">
                <Tag>{project.stack}</Tag>
                <Tag>Microfrontend</Tag>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <button
                className="text-link"
                onClick={() => openProject(index)}
                aria-pressed={selected === index}
                aria-label={'Ver demonstração de ' + project.title}
                aria-controls="demonstracao"
              >
                Ver demonstração <Icon name="down" />
              </button>
            </div>
          </Card>
        ))}
      </div>
      <div ref={panel} className="live-panel">
        <Demo key={selected} project={projects[selected]} />
      </div>
    </section>
  )
}
