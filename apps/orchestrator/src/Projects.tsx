import { useEffect, useRef, useState } from 'react'
import { SectionHeading, Tag } from '@portfolio/ui-react'
import { PhoneFrame } from './PhoneFrame'
import './projects.css'

const projects = [
  {
    id: 'loader-balance',
    title: 'Loader Balance',
    stack: 'React',
    description:
      'Uma landing page, duas versões. Experimente como o Canary distribui visitantes em um teste A/B ou libera um recurso aos poucos para grupos diferentes.',
    load: () => import('balance/mount'),
  },
  {
    id: 'bank-value-transfers',
    title: 'Bank Value Transfers',
    stack: 'Angular',
    description:
      'Consulte transferências concluídas e acompanhe o valor, o destinatário e a referência de cada operação.',
    load: () => import('transfers/mount'),
  },
]

function Demo({ project }: { project: (typeof projects)[number] }) {
  const container = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading')
  useEffect(() => {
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
    <div className="project-demo">
      {status === 'loading' && <p role="status">Carregando demonstração…</p>}
      {status === 'failed' && <p role="alert">Demonstração indisponível no momento.</p>}
      <div ref={container} />
    </div>
  )
}

export function Projects() {
  return (
    <section id="projetos" className="section wrap">
      <SectionHeading label="Projetos" title="Projetos em" accent="destaque." />
      <div className="project-list">
        {projects.map((project) => (
          <article
            className="project-row"
            data-project={project.id}
            key={project.id}
            aria-labelledby={project.id}
          >
            <div className="project-copy">
              <Tag>{project.stack}</Tag>
              <h3 id={project.id}>{project.title}</h3>
              <p>{project.description}</p>
            </div>
            <div className="project-stage">
              <PhoneFrame className="project-phone">
                <Demo project={project} />
              </PhoneFrame>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
