import { useEffect, useRef, useState } from 'react'
import type { MountOptions, ProjectLink } from '@portfolio/contracts'
import { Icon, PhoneFrame, SectionHeading, Tag } from '@portfolio/ui-react'
import './projects.css'

const projects = [
  {
    id: 'loader-balance',
    wrapInPhone: true,
    title: 'Testes A/B e liberação progressiva',
    stack: 'React · NestJS',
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
    stack: 'Angular · Spring Boot',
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
    stack: 'Next.js · React · SSG',
    description: [
      'Ao desenvolver landing pages para diferentes mercados, percebi que o idioma, a identidade visual e até a ordem dos argumentos de campanha variavam. Manter uma cópia por país obrigaria a equipe a repetir a mesma correção em várias páginas.',
      'Desenvolvi uma base modular que já é usada nas páginas de sete países. Para lançar uma campanha em um novo mercado, a equipe configura a identidade da marca, o conteúdo local e a ordem das seções. Uma melhoria em um componente beneficia todas as páginas que o utilizam.',
      'Separei o conteúdo da interface por meio de um contrato tipado. Para integrar um sistema de gestão de conteúdo (CMS), a equipe mapeia os campos do fornecedor para esse contrato e reaproveita os componentes já testados.',
    ],
    load: () => import('landing/mount'),
  },
  {
    id: 'modular-register',
    wrapInPhone: false,
    title: 'Cadastro por marca e país',
    stack: 'Remix.run · React · SSR',
    description: [
      'O formulário de cadastro era pesado e demorava a abrir, especialmente para quem usava dados móveis em regiões mais afastadas da América Latina.',
      'Ajudei a substituir o formulário longo por um cadastro em etapas curtas. Passamos a gerar cada tela no servidor para que o celular precisasse baixar menos código antes de mostrar a próxima pergunta.',
      'Cada país passou a usar a mesma base, com liberdade para definir os textos, a ordem das perguntas e as regras para validar dados como documentos e telefones. As páginas mais leves e o preenchimento passo a passo facilitaram o cadastro de milhares de pessoas.',
    ],
    load: () => import('registration/mount'),
  },
  {
    id: 'email-builder',
    wrapInPhone: false,
    title: 'E-mails transacionais para vários países',
    stack: 'NestJS · React',
    description: [
      'Uma pequena correção em um e-mail de cadastro exigia editar vários arquivos HTML no S3. Cada país mantinha cópias quase idênticas da mensagem. Era fácil atualizar uma versão e deixar a mesma orientação desatualizada em outra.',
      'Propus um serviço em NestJS que monta os e-mails com React no servidor. A aplicação informa à API o país, a variação e os dados da mensagem. Um único modelo por tipo de e-mail combina os blocos locais e preenche campos como o nome da pessoa ou o código de verificação.',
      'Com essa estrutura, a equipe corrige um bloco uma vez e a mudança chega a todas as mensagens que o utilizam. A mesma composição gera uma prévia para que qualidade e produto possam conferir o que cada cliente vai ler antes do envio.',
    ],
    load: () => import('emailBuilder/mount'),
  },
]

type Project = (typeof projects)[number]

function Demo({ project, onProjectLinkChange }: { project: Project } & MountOptions) {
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
      dispose = await remote.mount(target, { onProjectLinkChange })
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
  }, [project, onProjectLinkChange])
  return (
    <div className="project-demo">
      {status === 'loading' && <p role="status">Carregando projeto…</p>}
      {status === 'failed' && <p role="alert">Projeto indisponível no momento.</p>}
      <div ref={container} />
    </div>
  )
}

function ProjectRow({ project }: { project: Project }) {
  const [link, setLink] = useState<ProjectLink>()
  return (
    <article
      className="project-row"
      data-project={project.id}
      aria-labelledby={project.id}
    >
      <div className="project-copy">
        <Tag>{project.stack}</Tag>
        <h3 id={project.id}>{project.title}</h3>
        {project.description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {link && (
          <a className="project-link" href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label} <Icon name="link" />
          </a>
        )}
      </div>
      <div className="project-stage">
        {project.wrapInPhone ? (
          <PhoneFrame className="project-phone">
            <Demo project={project} onProjectLinkChange={setLink} />
          </PhoneFrame>
        ) : (
          <Demo project={project} onProjectLinkChange={setLink} />
        )}
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="projetos" className="section wrap">
      <SectionHeading label="Projetos" title="Projetos em" accent="destaque." />
      <div className="project-list">
        {projects.map((project) => (
          <ProjectRow project={project} key={project.id} />
        ))}
      </div>
    </section>
  )
}
