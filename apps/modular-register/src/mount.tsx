import { useEffect, useId, useRef, useState, type ChangeEvent, type CSSProperties } from 'react'
import { createRoot } from 'react-dom/client'
import type { Mount } from '@portfolio/contracts'
import { CountrySelector, Icon, PhoneFrame } from '@portfolio/ui-react'
import { copyByLanguage } from './copy'
import { formatMasked, markets, registrationFor, type Field, type Market } from './markets'
import './registration.css'

function Registration({ market }: { market: Market }) {
  const { steps, brand } = registrationFor(market.journeys[0])
  const copy = copyByLanguage[market.language]
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Partial<Record<Field, string>>>({})
  const step = steps[index]
  const heading = useRef<HTMLHeadingElement>(null)
  const focusOnNavigate = useRef(false)
  const id = useId()

  useEffect(() => {
    if (focusOnNavigate.current) {
      heading.current?.focus({ preventScroll: true })
      focusOnNavigate.current = false
    }
    if (step === 'saving') {
      const timer = window.setTimeout(() => setIndex(index + 1), 1500)
      return () => window.clearTimeout(timer)
    }
    if (step === 'success') {
      const timer = window.setTimeout(() => {
        setAnswers({})
        setIndex(0)
      }, 5000)
      return () => window.clearTimeout(timer)
    }
  }, [index, step])

  function navigate(next: number) {
    focusOnNavigate.current = true
    setIndex(next)
  }

  function fieldView(field: Field) {
    const inputs: Record<Field, { mask?: string; type?: string; pattern?: string }> = {
      document: { mask: market.document.mask, type: 'text', pattern: market.document.pattern },
      name: { type: 'text', pattern: '.*\\S.*' },
      phone: { mask: market.phoneMask, type: 'tel' },
      postalCode: { mask: '99999-999', type: 'text' },
      email: { type: 'email' },
      birthday: { type: 'date' },
      gender: {},
    }
    const { mask, type, pattern } = inputs[field]
    const label = field === 'document' ? market.document.label : copy.labels[field]
    const example = field === 'document' ? market.document.example : mask?.replace(/9/g, '0')
    const value = answers[field] ?? ''

    function edit(event: ChangeEvent<HTMLInputElement>) {
      const input = event.currentTarget
      let next = input.value
      if (mask) {
        const beforeCursor = next.slice(0, input.selectionStart ?? next.length)
        next = formatMasked(next, mask)
        const caret = formatMasked(beforeCursor, mask).length
        input.value = next
        input.setSelectionRange(caret, caret)
      }
      setAnswers(previous => ({ ...previous, [field]: next }))
    }

    return (
      <form key={field} className="reg-form" autoComplete="off" onSubmit={event => {
        event.preventDefault()
        navigate(index + 1)
      }}>
        <div className="reg-fields">
          <h4 tabIndex={-1} ref={heading}>{field === 'document' ? `${copy.document} ${label}` : copy.prompts[field]}</h4>
          {field === 'document' && <p className="reg-hint">{copy.help}</p>}
          <label htmlFor={id}>{label}</label>
          {field === 'gender' ? (
            <select id={id} value={value} required onChange={event => setAnswers({ ...answers, gender: event.target.value })}>
              <option value="" disabled>{copy.select}</option>
              {copy.genders.map(option => <option key={option}>{option}</option>)}
            </select>
          ) : (
            <input id={id} name={field} type={type} value={value} onChange={edit} required
              inputMode={mask && !mask.includes('A') ? 'numeric' : undefined}
              pattern={pattern ?? (mask && `.{${mask.length}}`)}
              aria-describedby={example ? `${id}-example` : undefined}
              placeholder={field === 'email' ? 'maria@example.com' : undefined} />
          )}
          {example && <p className="reg-example" id={`${id}-example`}>{copy.example}: {example}</p>}
        </div>
        <div className="reg-actions">
          {index > 0 && <button type="button" onClick={() => navigate(index - 1)}>{copy.back}</button>}
          <button className="reg-primary" type="submit">{steps[index + 1] === 'saving' ? copy.finish : copy.next}</button>
        </div>
      </form>
    )
  }

  return (
    <div className="reg-page" lang={market.language} style={{ '--reg-accent': brand.accent, '--reg-tint': brand.tint } as CSSProperties}>
      <header className="reg-header">
        <span className="reg-brand"><Icon name="leaf" />{brand.name}</span>
        <span>{copy.title}</span>
      </header>
      <div className="reg-progress">
        <span>{copy.step} <strong>{index + 1}</strong> {copy.of} {steps.length}</span>
        <progress value={index + 1} max={steps.length} aria-label={copy.title} />
      </div>
      {step === 'saving' || step === 'success' ? (
        <div className="reg-result" role="status">
          {step === 'saving' ? <span className="reg-spinner" /> : <span className="reg-check"><Icon name="check" /></span>}
          <h4 tabIndex={-1} ref={heading}>{copy[step]}</h4>
          {step === 'success' && <p>{copy.restart}</p>}
        </div>
      ) : fieldView(step)}
    </div>
  )
}

function RegistrationStudio() {
  const [market, setMarket] = useState(markets[0])
  const [session, setSession] = useState(0)
  return (
    <section className="reg-studio" aria-label="Simulador de cadastro">
      <CountrySelector countries={markets} selected={market} onSelect={choice => {
        setMarket(choice)
        setSession(previous => previous + 1)
      }} />
      <PhoneFrame><Registration key={session} market={market} /></PhoneFrame>
    </section>
  )
}

export const mount: Mount = async host => {
  const root = createRoot(host, { identifierPrefix: 'registration-' })
  root.render(<RegistrationStudio />)
  return () => root.unmount()
}
