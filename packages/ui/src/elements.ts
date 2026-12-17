import { icons, type IconName } from './icons'

export type { IconName } from './icons'

export class PortfolioTag extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host { display:inline-flex; align-items:center; gap:.45em; padding:.38em .75em; border:1px solid var(--tag-border,#444840); border-radius:5px; font:600 .75rem/1.3 ui-monospace,monospace; color:inherit; background:var(--tag-bg,transparent) }
      </style>
      <slot></slot>`
  }
}

export class PortfolioCard extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host { display:block; background:var(--card-bg,#1c1e1b); border:1px solid var(--card-border,#383b35); border-radius:var(--card-radius,16px); padding:var(--card-padding,clamp(20px,3vw,36px)); color:inherit }
      </style>
      <slot></slot>`
  }
}

export class PortfolioIcon extends HTMLElement {
  static observedAttributes = ['name']
  private graphic = this.attachShadow({ mode: 'open' })

  attributeChangedCallback() {
    const name = this.getAttribute('name') as IconName
    const svg = Object.hasOwn(icons, name) ? icons[name] : ''
    this.graphic.innerHTML = `
      <style>
        :host { display:inline-flex;width:1.1em;height:1.1em;flex:none }
        span { display:contents;fill:currentColor }
        svg { width:100%;height:100% }
      </style>
      <span aria-hidden="true">${svg}</span>`
  }
}

if (!customElements.get('portfolio-tag'))
  customElements.define('portfolio-tag', PortfolioTag)
if (!customElements.get('portfolio-card'))
  customElements.define('portfolio-card', PortfolioCard)
if (!customElements.get('portfolio-icon'))
  customElements.define('portfolio-icon', PortfolioIcon)

export class PortfolioSectionHeading extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host { display:block }
        p { display:flex;align-items:center;gap:9px;color:var(--lime,#c1f765);font:600 11px/1.5 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;margin:0 0 17px }
        p::before { content:'';width:23px;height:2px;background:currentColor }
        h2 { margin:0;font-size:clamp(38px,4.6vw,68px);line-height:1.06;font-weight:660;letter-spacing:-.065em }
        .accent { color:var(--lime,#c1f765) }
      </style>
      <p><slot name="label"></slot></p>
      <h2><slot></slot> <span class="accent"><slot name="accent"></slot></span></h2>`
  }
}

if (!customElements.get('portfolio-section-heading'))
  customElements.define('portfolio-section-heading', PortfolioSectionHeading)

export class PortfolioBrand extends HTMLElement {
  static observedAttributes = ['href']
  private link: HTMLAnchorElement
  constructor() {
    super()
    const shadow = this.attachShadow({ mode: 'open' })
    shadow.innerHTML = `
      <style>
        :host { display:inline-flex }
        a { display:inline-flex;align-items:center;line-height:1.2;font-family:inherit;font-size:21px;font-weight:750;letter-spacing:-1px;color:inherit;text-decoration:none;white-space:nowrap }
        a:focus-visible { outline:3px solid #84bff6;outline-offset:5px }
        b { display:grid;place-items:center;width:36px;height:36px;background:var(--lime,#c1f765);color:#111310;margin-right:11px;border-radius:8px;font-size:22px;letter-spacing:-2px;font-weight:850 }
        span { color:var(--muted,#b8bab2);font-weight:450 }
        @media(max-width:670px){a{font-size:17px}b{width:30px;height:30px;margin-right:7px;font-size:19px}}
      </style>
      <a aria-label="Dallmann.dev, início"><b aria-hidden="true">ed.</b>dallmann<span>.dev</span></a>`
    this.link = shadow.querySelector('a')!
  }
  attributeChangedCallback() {
    this.link.href = this.getAttribute('href') ?? '/'
  }
}

if (!customElements.get('portfolio-brand'))
  customElements.define('portfolio-brand', PortfolioBrand)
