/** A slotted value keeps formatting, escaping and updates with the consumer. */
export class PortfolioMetric extends HTMLElement {
  constructor() {
    super()
    const shadow = this.attachShadow({ mode: 'open' })
    shadow.innerHTML = `
      <style>
        :host {display:grid;gap:.45rem;padding:1rem 0;font-family:system-ui;color:inherit}
        .label {font:500 .75rem/1.4 ui-monospace,monospace;color:inherit}
        strong {font-size:clamp(1.4rem,3vw,2.1rem);line-height:1.1;letter-spacing:-.045em}
      </style>
      <span class="label"><slot name="label"></slot></span><strong><slot></slot></strong>
    `
  }
}

if (!customElements.get('portfolio-metric')) {
  customElements.define('portfolio-metric', PortfolioMetric)
}

export * from './elements'
import './phone-frame'
