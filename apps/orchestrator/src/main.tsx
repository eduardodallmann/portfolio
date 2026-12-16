import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import type { Profile } from '@portfolio/contracts'
import './style.css'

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
    <section className="demo" aria-label={project.title}>
      <header>
        <h3>{project.title}</h3>
        <span className="stack">{project.stack}</span>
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

function App() {
  const [profile, setProfile] = useState<Profile>()
  const [failed, setFailed] = useState(false)
  const [selected, select] = useState(0)
  useEffect(() => {
    async function loadProfile() {
      const response = await fetch('/api/profile')
      if (!response.ok) throw new Error('Perfil indisponível')
      setProfile(await response.json())
    }
    loadProfile().catch(() => setFailed(true))
  }, [])
  return (
    <main>
      <nav>
        <a className="brand" href="#inicio">
          <b>ed.</b> Portfólio
        </a>
        <a href="#projetos">Projetos ↓</a>
      </nav>
      <section className="hero" id="inicio">
        <div className="intro">
          <span className="role">
            {profile?.role ?? 'Desenvolvimento de software'}
          </span>
          <h1>
            {profile?.name ?? 'Portfólio pessoal'}
            <span>.</span>
          </h1>
          <p>
            {failed
              ? 'Perfil indisponível no momento.'
              : (profile?.introduction ?? 'Carregando perfil…')}
          </p>
        </div>
        <div className="art" aria-hidden="true">
          <div className="sheets">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      </section>
      <section id="projetos">
        <h2>
          Projetos em execução<span>.</span>
        </h2>
        <div className="workspace">
          <div className="choices">
            {projects.map((project, index) => (
              <button
                key={project.title}
                aria-pressed={selected === index}
                onClick={() => select(index)}
              >
                <small>{project.stack} / Microfrontend</small>
                <strong>
                  {project.title} <span>↗</span>
                </strong>
                <span>{project.description}</span>
              </button>
            ))}
          </div>
          <Demo key={selected} project={projects[selected]} />
        </div>
      </section>
      <footer>
        Eduardo Dallmann <span>Portfólio de desenvolvimento</span>
      </footer>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
