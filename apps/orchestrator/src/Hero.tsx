import type { IconName } from '@portfolio/ui'
import type { SiteProfile } from './profile'
import { Icon } from '@portfolio/ui-react'

interface HeroProps {
  profile: SiteProfile
  id?: string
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
      <Icon name="plus" className="cross cross-top" />
      <Icon name="plus" className="cross cross-bottom" />
      <div className="float-tag react-tag">
        <Icon name="react" />
        React
      </div>
      <div className="float-tag ts-tag">
        <Icon name="typescript" /> TypeScript
      </div>
      <span className="code-tile">
        <Icon name="code" />
      </span>
    </div>
  )
}

export function Hero({ profile, id }: HeroProps) {
  const [first, ...rest] = profile.name
    .trim()
    .split(/\s+/)
  return (
    <section className="hero" id={id} tabIndex={id ? -1 : undefined}>
      <div className="hero-inner wrap">
        <div className="hero-copy">
          <p className="availability">
            <Icon name="dot" /> Disponível para projetos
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
            {profile.role}
          </p>
          <p className="intro">
            {profile.introduction}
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
      <StackStrip technologies={profile.technologies} />
    </section>
  )
}

const brandIcons: Record<string, IconName | undefined> = {
  React: 'react', TypeScript: 'typescript', 'Node.js': 'nodejs', Angular: 'angular',
  NestJS: 'nestjs', JavaScript: 'javascript', CSS: 'css', 'Next.js': 'nextjs', Vite: 'vite', HTML5: 'html5',
}

function StackStrip({ technologies }: Pick<SiteProfile, 'technologies'>) {
  return (
    <div className="strip">
      <div className="strip-line" aria-label="Tecnologias">
        {[0, 1, 2].map((copy) => (
          <div
            className="strip-group"
            key={copy}
            aria-hidden={copy > 0 || undefined}
          >
            {technologies.map((label) => (
              <span key={label}>
                <Icon name={brandIcons[label] ?? 'code'} />
                {label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
