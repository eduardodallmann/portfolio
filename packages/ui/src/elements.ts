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

const symbols = {
  arrow: '<path d="M5 19 19 5M6 5h13v13"/>',
  down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
  education: '<path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6c3 3 9 3 12 0v-6m4-2v7"/>',
  work: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12c4 3 14 3 18 0m-9 0v3"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
  menu: '<path d="M3 7h18M3 12h18M3 17h18"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  react:
    '<g stroke-width="1.35"><ellipse cx="12" cy="12" rx="11" ry="4.2"/><ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(120 12 12)"/></g><circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/>',
} as const

export type IconName = keyof typeof symbols

export class PortfolioIcon extends HTMLElement {
  static observedAttributes = ['name']
  private graphic = this.attachShadow({ mode: 'open' })

  attributeChangedCallback() {
    const name = this.getAttribute('name') as IconName
    this.graphic.innerHTML = `<style>:host{display:inline-flex;width:1.1em;height:1.1em;flex:none}svg{width:100%;height:100%}</style>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Object.hasOwn(symbols, name) ? symbols[name] : ''}</svg>`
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
