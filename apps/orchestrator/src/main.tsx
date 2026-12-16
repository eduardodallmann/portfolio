import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import type { Profile } from '@portfolio/contracts'
import { Brand, Card, Icon, SectionHeading, Tag } from '@portfolio/ui-react'
import { Projects } from './Projects'
import './style.css'

const links = [
  ['inicio', 'Início'],
  ['sobre', 'Sobre'],
  ['experiencia', 'Experiência'],
  ['projetos', 'Projetos'],
] as const

const jobs = [
  {
    period: '2023 — Atual',
    title: 'Desenvolvedor Fullstack',
    company: 'Estúdio Órbita',
    text: 'Criação de plataformas web com React e Node.js, do desenho das APIs à experiência de quem usa.',
    stack: ['React', 'Node.js'],
  },
  {
    period: '2021 — 2023',
    title: 'Desenvolvedor Frontend',
    company: 'Norte Digital',
    text: 'Desenvolvimento de interfaces acessíveis e de uma biblioteca de componentes para produtos digitais.',
    stack: ['Angular', 'TypeScript'],
  },
]

function Navigation() {
  const [active, setActive] = useState('inicio')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (open) document.querySelector<HTMLAnchorElement>('#site-nav a')?.focus()
  }, [open])
  useEffect(() => {
    const sections = [
      ...document.querySelectorAll<HTMLElement>('main section[id], footer[id]'),
    ].filter((el) => el.id !== 'demonstracao')
    function update() {
      const line = window.innerHeight * 0.32
      const section = sections
        .filter((el) => el.getBoundingClientRect().top <= line)
        .at(-1)
      setActive(section?.id ?? 'inicio')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          document.getElementById('menu-button')?.focus()
        }
      }}
    >
      <div className="nav-wrap wrap">
        <Brand href="#inicio" />
        <nav
          id="site-nav"
          className={open ? 'site-nav open' : 'site-nav'}
          aria-label="Principal"
        >
          {links.map(([id, label]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          className="pf-action nav-contact"
          href="#contato"
          onClick={() => setOpen(false)}
        >
          Vamos conversar <Icon name="arrow" />
        </a>
        <button
          id="menu-button"
          className="menu-toggle"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}

function Portrait() {
  return (
    <div className="portrait" aria-hidden="true">
      <div className="orbit" />
      <div className="portrait-plate" />
      <div className="photo-mask">
        <img
          src="/assets/retrato.webp"
          width="765"
          height="1189"
          alt=""
          fetchPriority="high"
        />
      </div>
      <i className="cross cross-top" />
      <i className="cross cross-bottom" />
      <div className="float-tag react-tag">
        <Icon name="react" />
        React
      </div>
      <div className="float-tag ts-tag">
        <b>TS</b>TypeScript
      </div>
      <span className="code-tile">
        <Icon name="code" />
      </span>
    </div>
  )
}

function Hero() {
  const [profile, setProfile] = useState<Profile>()
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      const response = await fetch('/api/profile', {
        signal: controller.signal,
      })
      if (!response.ok) throw new Error('Perfil indisponível')
      setProfile(await response.json())
    }
    load().catch(() => {
      if (!controller.signal.aborted) setFailed(true)
    })
    return () => controller.abort()
  }, [])
  const [first, ...rest] = (profile?.name ?? 'Eduardo Dallmann')
    .trim()
    .split(/\s+/)
  return (
    <section className="hero" id="inicio">
      <div className="hero-inner wrap">
        <div className="hero-copy">
          <p className="availability">
            <i /> Disponível para projetos
          </p>
          <h1>
            {first}
            {rest.length > 0 && (
              <>
                {' '}
                <br />
                <span className="selection">
                  {rest.join(' ')}
                  <span>.</span>
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </>
            )}
          </h1>
          <p className="hero-role">
            {profile?.role ?? 'Desenvolvedor Fullstack'}
          </p>
          <p className="intro">
            {failed
              ? 'Perfil indisponível no momento.'
              : (profile?.introduction ?? 'Carregando perfil…')}
          </p>
          <div className="hero-actions">
            <a className="pf-action pf-action-primary" href="#projetos">
              Ver projetos <Icon name="arrow" />
            </a>
            <a
              className="pf-action pf-action-secondary"
              href="/eduardo-dallmann-cv.pdf"
              download
            >
              Baixar CV <Icon name="download" />
            </a>
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  )
}

const stack = [
  'React',
  'TypeScript',
  'Node.js',
  'Angular',
  'NestJS',
  'JavaScript',
  'CSS',
]
function StackStrip() {
  return (
    <div className="strip">
      <div className="strip-line" aria-label="Tecnologias">
        {[0, 1, 2].map((copy) => (
          <div
            className="strip-group"
            key={copy}
            aria-hidden={copy > 0 || undefined}
          >
            {stack.map((name) => (
              <span key={name}>
                {name}
                <i aria-hidden="true">✳</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="sobre" className="about section wrap">
      <div>
        <SectionHeading label="Sobre mim" title="Além do" accent="código." />
      </div>
      <div className="about-body">
        <p>
          Sou Eduardo, desenvolvedor fullstack. Gosto de transformar problemas
          complexos em interfaces simples, daquelas que fazem sentido no
          primeiro clique.
        </p>
        <p>
          Trabalho entre o frontend e o backend, conectando boas ideias a
          produtos que as pessoas gostam de usar.
        </p>
        <div className="education">
          <span className="icon-square">
            <Icon name="education" />
          </span>
          <div>
            <small>Formação</small>
            <h3>Análise e Desenvolvimento de Sistemas</h3>
            <p>Tecnólogo · 2018 — 2021</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experiencia" className="experience">
      <div className="section wrap">
        <SectionHeading
          label="Experiência"
          title="Minha"
          accent="trajetória."
        />
        <div className="card-grid">
          {jobs.map((job) => (
            <Card key={job.company}>
              <div className="job-meta">
                <Icon name="work" />
                <span>{job.period}</span>
              </div>
              <h3>{job.title}</h3>
              <p className="company">{job.company}</p>
              <p className="job-desc">{job.text}</p>
              <div className="tags">
                {job.stack.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Navigation />
      <main id="conteudo">
        <Hero />
        <StackStrip />
        <About />
        <Experience />
        <Projects />
      </main>
      <footer id="contato">
        <div className="wrap contact">
          <SectionHeading label="Contato" title="Vamos" accent="conversar?" />
          <p>Tem um projeto em mente? Me conte sua ideia.</p>
          <a
            className="pf-action pf-action-primary"
            href="mailto:eduardo@example.com"
          >
            <Icon name="mail" />
            eduardo@example.com
          </a>
          <div className="footer-line">
            <Brand href="#inicio" />
            <a href="#inicio">Voltar ao início ↑</a>
          </div>
        </div>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
