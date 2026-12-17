import styles from './phone-frame.css?inline'

const clock = new Intl.DateTimeFormat('pt-BR', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

class PortfolioPhoneFrame extends HTMLElement {
  private time: HTMLTimeElement
  private timer?: number

  constructor() {
    super()
    const shadow = this.attachShadow({ mode: 'open' })
    shadow.innerHTML = `
      <style>${styles}</style>
      <div class="phone-glass">
        <div class="phone-status" aria-hidden="true">
          <time></time><i class="phone-camera"></i>
          <span class="phone-indicators">
            <portfolio-icon name="signal"></portfolio-icon>
            <portfolio-icon name="battery"></portfolio-icon>
          </span>
        </div>
        <slot></slot>
        <div class="home-indicator" aria-hidden="true"></div>
      </div>`
    this.time = shadow.querySelector('time')!
  }

  connectedCallback() {
    this.sync()
    document.addEventListener('visibilitychange', this.sync)
  }

  disconnectedCallback() {
    window.clearTimeout(this.timer)
    document.removeEventListener('visibilitychange', this.sync)
  }

  private sync = () => {
    window.clearTimeout(this.timer)
    if (document.hidden) return
    const now = new Date()
    const time = clock.format(now)
    this.time.dateTime = time
    this.time.textContent = time
    this.timer = window.setTimeout(this.sync, 60_000 - now.getTime() % 60_000)
  }
}

if (!customElements.get('portfolio-phone-frame'))
  customElements.define('portfolio-phone-frame', PortfolioPhoneFrame)
