import { useId } from 'react'
import { formatPeriod, type SiteProfile } from './profile'
import { Brand, Card, Icon, SectionHeading, Tag } from '@portfolio/ui-react'
import { Opening } from './Opening'
import { Projects } from './Projects'
import './style.css'

function About({ about, education }: Pick<SiteProfile, 'about' | 'education'>) {
  return (
    <section id="sobre" className="about section wrap">
      <div>
        <SectionHeading label="Sobre mim" title="Além do" accent="código." />
      </div>
      <div className="about-body">
        {about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        {education.map(course => (
          <div key={course.degree} className="education">
            <span className="icon-square"><Icon name="education" /></span>
            <div>
              <small>Formação</small>
              <h3>{course.degree}</h3>
              <p>{[course.institution, formatPeriod(course)].filter(Boolean).join(' · ')}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function ExperienceCard({ job }: { job: SiteProfile['jobs'][number] }) {
  const id = useId()
  return (
    <Card className="job">
      <span className="job-meta"><Icon name="work" />{job.period}</span>
      <h3>{job.company}</h3>
      <p className="company">{job.title}</p>
      <p className="job-desc">{job.summary}</p>
      <span className="tags">
        {job.stack.map(item => <Tag key={item}>{item}</Tag>)}
      </span>
      <button type="button" className="job-action" aria-haspopup="dialog"
        aria-label={`Ver experiência completa em ${job.company}`}
        {...{ commandfor: id, command: 'show-modal' }}>
        Ver experiência completa <Icon name="arrow" />
      </button>
      <dialog id={id} className="job-dialog" closedby="any" aria-labelledby={id + '-title'}>
        <header>
          <div>
            <h3 id={id + '-title'}>{job.company}</h3>
            {job.assignment && <p>{job.assignment}</p>}
          </div>
          <form method="dialog">
            <button className="dialog-close" aria-label="Fechar experiência"><Icon name="close" /></button>
          </form>
        </header>
        <div className="job-details" tabIndex={0}>
          {job.roles.map(role => (
            <section key={role.start}>
              <h4>{role.title}</h4>
              <small>{formatPeriod(role)}</small>
              <ul>{role.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
            </section>
          ))}
        </div>
      </dialog>
    </Card>
  )
}

function Experience({ jobs }: Pick<SiteProfile, 'jobs'>) {
  return (
    <section id="experiencia" className="experience">
      <div className="section wrap">
        <SectionHeading
          label="Experiência"
          title="Minha"
          accent="trajetória."
        />
        <div className="card-grid">
          {jobs.map(job => <ExperienceCard key={job.company} job={job} />)}
        </div>
      </div>
    </section>
  )
}

export function App({ profile }: { profile: SiteProfile | null }) {
  if (!profile) return (
    <main className="wrap">
      <p role="alert">Perfil indisponível no momento. Recarregue a página quando a API estiver disponível.</p>
      <Projects />
    </main>
  )
  const { contact } = profile
  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <main>
        <Opening profile={profile} />
        <About about={profile.about} education={profile.education} />
        <Experience jobs={profile.jobs} />
        <Projects />
      </main>
      <footer id="contato">
        <div className="wrap contact">
          <SectionHeading label="Contato" title="Vamos" accent="conversar?" />
          <p>Tem um projeto em mente? Me conte sua ideia.</p>
          <div className="contact-links">
            <a className="pf-action pf-action-primary" href={`mailto:${contact.email}`}>
              <Icon name="mail" />{contact.email}
            </a>
            <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}>{contact.phone}</a>
            <a href={contact.whatsapp}>WhatsApp</a>
            <a href={contact.linkedin}>LinkedIn</a>
            <a href={contact.github}>GitHub</a>
          </div>
          <p>{contact.location}</p>
          <div className="footer-line">
            <Brand href="#inicio" />
            <a href="#inicio">Voltar ao início <Icon name="up" /></a>
          </div>
        </div>
      </footer>
    </>
  )
}
