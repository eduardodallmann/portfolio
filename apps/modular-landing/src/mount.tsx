import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import type { Mount } from '@portfolio/contracts'
import { PhoneFrame } from '@portfolio/ui-react'
import { brands, getLandingPage, markets } from './content'
import type { Brand, LandingPage } from './content'
import './landing.css'

function Feature({ content, layout }: { content: LandingPage['botanical']; layout: 'botanical' | 'collection' }) {
  return (
    <section className={`lp-feature lp-${layout}`}>
      <div>
        <p className="lp-label">{content.label}</p>
        <h5>{content.title}</h5>
        <p className="lp-description">{content.body}</p>
      </div>
      <img src={content.image} alt="" width="480" height="320" />
    </section>
  )
}

const modules = {
  botanical: (page: LandingPage) => <Feature layout="botanical" content={page.botanical} />,
  collection: (page: LandingPage) => <Feature layout="collection" content={page.collection} />,
  ritual: ({ ritual }: LandingPage) => (
    <section className="lp-ritual">
      <p className="lp-label">{ritual.label}</p>
      <h5>{ritual.title}</h5>
      <ol>{ritual.steps.map(step => <li key={step}>{step}</li>)}</ol>
    </section>
  ),
}

function Campaign({ page }: { page: LandingPage }) {
  return (
    <article className="lp-page" lang={page.language} data-theme={page.brand.theme}
      aria-label={`${page.brand.name} · ${page.city}`}>
      <header className="lp-hero">
        <img src={page.brand.portrait} alt="" width="880" height="586" />
        <div className="lp-masthead">
          <span className="lp-wordmark">{page.brand.name}</span>
          <span>{page.city}</span>
        </div>
        <div className="lp-headline">
          <p className="lp-label">{page.hero.label}</p>
          <h4>{page.hero.title} <em>{page.hero.accent}</em></h4>
        </div>
      </header>
      {page.sections.map(kind => {
        const Module = modules[kind]
        return <Module key={kind} {...page} />
      })}
    </article>
  )
}

function LandingStudio() {
  const [brand, setBrand] = useState<Brand>(brands[0])
  const [market, setMarket] = useState<(typeof markets)[number]>(markets[0])
  return (
    <section className="lp-studio" aria-label="Campanhas de beleza">
      <div className="lp-controls">
        <div className="lp-switch" role="group" aria-label="Marca">
          {brands.map(option => (
            <button key={option.name} type="button" aria-pressed={brand === option}
              onClick={() => setBrand(option)}>{option.name}</button>
          ))}
        </div>
        <div className="lp-switch" role="group" aria-label="País">
          {markets.map(option => (
            <button key={option.language} className="lp-flag" type="button" title={option.name}
              aria-label={option.name} aria-pressed={market === option} onClick={() => setMarket(option)}>
              <span aria-hidden="true">{option.flag}</span>
            </button>
          ))}
        </div>
      </div>
      <PhoneFrame className="lp-phone">
        <Campaign page={getLandingPage(brand, market)} />
      </PhoneFrame>
    </section>
  )
}

export const mount: Mount = async (host) => {
  const root = createRoot(host)
  root.render(<LandingStudio />)
  return () => root.unmount()
}
