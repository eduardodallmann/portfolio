import { useEffect, useRef, useState } from 'react'
import { PhoneFrame, SectionHeading, Tag } from '@portfolio/ui-react'
import './projects.css'

const projects = [
  {
    id: 'loader-balance',
    wrapInPhone: true,
    title: 'Testes A/B e liberação progressiva',
    stack: 'React',
    description: [
      'Para comparar duas versões de uma página, precisávamos que cada cliente encontrasse a mesma versão quando voltasse. Ajudei a distribuir os visitantes entre A e B e a contar cada um uma única vez. Assim, quem acessava a página com mais frequência não ganhava peso extra na contagem.',
      'Também passamos a liberar funcionalidades por estado. A equipe podia começar com um grupo menor, acompanhar o que acontecia com esses clientes e decidir quando ampliar o acesso.',
    ],
    load: () => import('balance/mount'),
  },
  {
    id: 'bank-value-transfers',
    wrapInPhone: false,
    title: 'Pix entre duas contas',
    stack: 'Angular',
    description: [
      'Trabalhei no Pix de um grande banco tradicional, desenvolvendo interfaces em Angular para os microfrontends do aplicativo. Um cuidado de segurança foi reunir destinatário, valor e saldo na tela de envio. Assim, o cliente pode perceber um engano antes de transferir, e o formulário bloqueia valores acima do saldo.',
      'Um caso que levei em conta foi o toque duplo em “Enviar Pix”. O segundo toque pode chegar antes de o comprovante aparecer. Por isso, vinculei o envio ao estado do formulário. Assim que a interface aceita a transferência, ela ignora novas tentativas de enviar pelo mesmo formulário.',
    ],
    load: () => import('transfers/mount'),
  },
  {
    id: 'modular-landing',
    wrapInPhone: false,
    title: 'Landing pages para múltiplas marcas e países',
    stack: 'Vite · React · TypeScript',
    description: [
      'Ao desenvolver landing pages para diferentes mercados, percebi que o idioma, a identidade visual e até a ordem dos argumentos de campanha variavam. Manter uma cópia por país obrigaria a equipe a repetir a mesma correção em várias páginas.',
      'Desenvolvi uma base modular que já é usada nas páginas de sete países. Para lançar uma campanha em um novo mercado, a equipe configura a identidade da marca, o conteúdo local e a ordem das seções. Uma melhoria em um componente beneficia todas as páginas que o utilizam.',
      'Separei o conteúdo da interface por meio de um contrato tipado. Para integrar um sistema de gestão de conteúdo (CMS), a equipe mapeia os campos do fornecedor para esse contrato e reaproveita os componentes já testados.',
    ],
    load: () => import('landing/mount'),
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
      {status === 'loading' && <p role="status">Carregando projeto…</p>}
      {status === 'failed' && <p role="alert">Projeto indisponível no momento.</p>}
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
              {project.wrapInPhone ? (
                <PhoneFrame className="project-phone">
                  <Demo project={project} />
                </PhoneFrame>
              ) : (
                <Demo project={project} />
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
