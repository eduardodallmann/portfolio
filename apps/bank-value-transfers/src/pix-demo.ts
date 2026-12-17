import { Component, CUSTOM_ELEMENTS_SCHEMA, DestroyRef, ElementRef, inject, signal } from '@angular/core'
import { IconComponent } from '@portfolio/ui-angular'
import './pix-demo.css'

const accounts = [
  { id: 'sender', first: 'Clara', name: 'Clara Lima', initialBalance: 35000 },
  { id: 'recipient', first: 'Miguel', name: 'Miguel Reis', initialBalance: 8000 },
] as const
type AccountId = (typeof accounts)[number]['id']

interface Receipt {
  amount: number
  reference: string
  date: string
}

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const timestamp = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' })

function parseCents(value: string) {
  const parts = /^(\d+)(?:[,.](\d{1,2}))?$/.exec(value.trim())
  return parts ? Number(parts[1]) * 100 + Number((parts[2] ?? '').padEnd(2, '0')) : NaN
}

@Component({
  selector: 'pf-pix-demo',
  imports: [IconComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './pix-demo.html',
})
export class PixDemo {
  readonly accounts = accounts
  readonly presets = [10, 25, 50]
  readonly active = signal<AccountId>('sender')
  readonly draft = signal('25,00')
  readonly error = signal('')
  readonly totalSent = signal(0)
  readonly receipt = signal<Receipt | null>(null)
  readonly composing = signal(true)
  readonly delivered = signal(false)
  readonly announcement = signal('')

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef)
  private deliveryTimer?: number
  private sequence = 0

  constructor() {
    inject(DestroyRef).onDestroy(() => window.clearTimeout(this.deliveryTimer))
  }

  money(cents: number) {
    return currency.format(cents / 100)
  }

  edit(value: string) {
    this.draft.set(value)
    this.error.set('')
  }

  showAccount(id: AccountId) {
    if (id === 'recipient' && this.receipt() && !this.delivered()) {
      this.deliver()
    } else {
      this.active.set(id)
    }
  }

  send(event: SubmitEvent, heading: HTMLElement, input: HTMLInputElement) {
    event.preventDefault()
    if (!this.composing() || this.active() !== 'sender') return
    const amount = parseCents(this.draft())
    if (!Number.isSafeInteger(amount) || amount <= 0) {
      this.error.set('Informe um valor positivo com até duas casas decimais.')
    } else if (amount > accounts[0].initialBalance - this.totalSent()) {
      this.error.set('O valor ultrapassa o saldo da Clara.')
    } else {
      this.totalSent.update((total) => total + amount)
      this.receipt.set({
        amount,
        reference: 'PIX-' + String(++this.sequence).padStart(4, '0'),
        date: timestamp.format(new Date()),
      })
      this.delivered.set(false)
      this.composing.set(false)
      this.announcement.set('Pix enviado. Comprovante de ' + this.money(amount) + ' para Miguel Reis.')
      heading.focus({ preventScroll: true })
      this.deliveryTimer = window.setTimeout(() => this.deliver(), 3200)
      return
    }
    input.focus()
  }

  private deliver() {
    const payment = this.receipt()
    if (!payment) return
    window.clearTimeout(this.deliveryTimer)
    const keepFocus = this.host.nativeElement.contains(document.activeElement)
    this.delivered.set(true)
    this.active.set('recipient')
    this.announcement.set('Miguel recebeu ' + this.money(payment.amount) + ' de Clara Lima.')
    if (keepFocus) this.focusSwitch('recipient')
  }

  viewReceipt() {
    this.composing.set(false)
    this.active.set('sender')
    this.focusSwitch('sender')
  }

  newPayment() {
    this.active.set('sender')
    this.composing.set(true)
    this.edit('25,00')
    this.focusSwitch('sender')
  }

  private focusSwitch(id: AccountId) {
    this.host.nativeElement.querySelector<HTMLButtonElement>(`[data-account="${id}"]`)?.focus({ preventScroll: true })
  }
}
