import { Component, DestroyRef, inject, signal } from '@angular/core'
import { createApplication } from '@angular/platform-browser'
import { MetricComponent } from '@portfolio/ui-angular'
import type { Mount, Transfers } from '@portfolio/contracts'

@Component({
  selector: 'pf-transfers',
  standalone: true,
  imports: [MetricComponent],
  styles: [
    `
      :host {
        display: block;
        font-family: system-ui;
      }
      article {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        border-top: 1px solid #dce0e8;
        padding: 12px 0;
      }
      small {
        display: block;
        color: #566075;
      }
    `,
  ],
  template: `
    @if (transfers(); as data) {
      <pf-metric label="Transferências concluídas">{{
        data.entries.length
      }}</pf-metric>
      @for (entry of data.entries; track entry.reference) {
        <article>
          <span
            >{{ entry.recipient }}<small>{{ entry.reference }}</small></span
          >
          <strong>{{ formatAmount(entry.amountCents, data.currency) }}</strong>
        </article>
      }
    } @else if (failed()) {
      <p role="alert">Transferências indisponíveis.</p>
    } @else {
      <p role="status">Carregando transferências…</p>
    }
  `,
})
class TransfersPanel {
  readonly transfers = signal<Transfers | null>(null)
  readonly failed = signal(false)

  constructor() {
    const controller = new AbortController()
    inject(DestroyRef).onDestroy(() => controller.abort())
    this.load(controller.signal).catch(() => {
      if (!controller.signal.aborted) this.failed.set(true)
    })
  }

  private async load(signal: AbortSignal) {
    const response = await fetch('/api/bank-value-transfers', { signal })
    if (!response.ok) throw new Error('Falha ao carregar transferências')
    this.transfers.set(await response.json())
  }

  formatAmount(cents: number, currency: string) {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency,
    }).format(cents / 100)
  }
}

export const mount: Mount = async (host) => {
  const app = await createApplication()
  try {
    app.bootstrap(TransfersPanel, host)
    return () => app.destroy()
  } catch (error) {
    app.destroy()
    throw error
  }
}
