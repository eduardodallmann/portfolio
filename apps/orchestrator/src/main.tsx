import { createRoot } from 'react-dom/client'
import { inject } from '@vercel/analytics'
import { Brand, Card, Icon, SectionHeading, Tag } from '@portfolio/ui-react'
import { Opening } from './Opening'
import { Projects } from './Projects'
import './style.css'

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
      <main>
        <Opening />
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
            <a href="#inicio">Voltar ao início <Icon name="up" /></a>
          </div>
        </div>
      </footer>
    </>
  )
}

inject()
createRoot(document.getElementById('root')!).render(<App />)
