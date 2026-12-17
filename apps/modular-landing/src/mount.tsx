import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import type { Mount } from '@portfolio/contracts'
import { brands, compositions, getLandingPage, markets } from './content'
import type { Brand, LandingPage, Market } from './content'
import './landing.css'

function Preview({ page }: { page: LandingPage }) {
  return (
    <article className="lp-preview" lang={page.language} data-theme={page.theme} aria-label={page.title}>
      <header className="lp-masthead">
        <strong>{page.brandName}</strong>
        <span>{page.edition}</span>
      </header>
      <div className="lp-poster">
        <div className="lp-print" aria-hidden="true" />
        <span className="lp-date">{page.date}</span>
        <h4>{page.title}</h4>
      </div>
      <div className="lp-sections">
        {page.sections.map((section) => (
          <section key={section.kind}>
            <h5>{section.heading}</h5>
            <p>{section.body}</p>
          </section>
        ))}
      </div>
    </article>
  )
}

function LandingStudio() {
  const [brand, setBrand] = useState<Brand>('forma')
  const [market, setMarket] = useState<Market>('BR')
  const [composition, setComposition] = useState(0)
  const [titles, setTitles] = useState<Record<string, string>>({})
  const edition = `${brand}-${market}`
  const page = getLandingPage(brand, market, compositions[composition].sections)
  const title = titles[edition] ?? page.title
  return (
    <section className="lp-studio" aria-label="Configurador de landing page">
      <fieldset>
        <legend>Configurar página</legend>
        <div className="lp-controls">
          <label>Marca
            <select value={brand} onChange={event => setBrand(event.target.value as Brand)}>
              {Object.entries(brands).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
          <label>País
            <select value={market} onChange={event => setMarket(event.target.value as Market)}>
              {Object.entries(markets).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
          <label>Título da campanha
            <input value={title} placeholder={page.title} maxLength={80}
              onChange={event => setTitles({ ...titles, [edition]: event.target.value })} />
          </label>
          <label>Seções
            <select value={composition} onChange={event => setComposition(Number(event.target.value))}>
              {compositions.map(({ label }, index) => <option key={label} value={index}>{label}</option>)}
            </select>
          </label>
        </div>
      </fieldset>
      <Preview page={{ ...page, title: title.trim() || page.title }} />
    </section>
  )
}

export const mount: Mount = async (host) => {
  const root = createRoot(host)
  root.render(<LandingStudio />)
  return () => root.unmount()
}
