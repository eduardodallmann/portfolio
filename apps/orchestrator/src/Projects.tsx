import { useEffect, useRef, useState } from 'react'
import { SectionHeading, Tag } from '@portfolio/ui-react'
import { PhoneFrame } from './PhoneFrame'
import './projects.css'

const projects = [
  {
    id: 'loader-balance',
    title: 'Testes A/B e liberação progressiva',
    stack: 'React',
    description: [
      'Na empresa em que trabalhei, precisávamos comparar versões de uma página e lançar funcionalidades com segurança. Ajudei a construir uma solução para testar novidades com um grupo de clientes antes de ampliar o acesso.',
      'Recriei essas decisões em React. Distribua os visitantes entre A e B e volte com o mesmo IP para conferir a versão atribuída. Depois, libere uma funcionalidade por estado e acompanhe a experiência de cada grupo de clientes.',
    ],
    load: () => import('balance/mount'),
  },
  {
    id: 'bank-value-transfers',
    title: 'Pix entre duas contas',
    stack: 'Angular',
    description: [
      'Participei do desenvolvimento do Pix em um grande banco tradicional. Construí interfaces em Angular para a jornada de transferências do aplicativo, trabalhando em uma arquitetura de microfrontends.',
      'Neste portfólio, recriei os dois lados de um Pix. Envie um valor pela conta da Clara, confira o comprovante e acompanhe a notificação na conta do Miguel. As duas contas são fictícias e a simulação acontece no navegador.',
    ],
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
              {project.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="project-stage">
              {project.id === 'bank-value-transfers' ? (
                <Demo project={project} />
              ) : (
                <PhoneFrame className="project-phone">
                  <Demo project={project} />
                </PhoneFrame>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
