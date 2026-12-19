import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import type { Mount } from '@portfolio/contracts'
import { CountrySelector, Icon, PhoneFrame } from '@portfolio/ui-react'
import { markets, messages, sample, type Market, type Template } from './messages'
import './email.css'

type MailCopy = (typeof messages)[Market['code']]
type Recipient = typeof sample

function Registration({ copy, recipient }: { copy: MailCopy['registration']; recipient: Recipient }) {
  return <>
    <h5>{copy.heading(recipient.name)}</h5>
    <p>{copy.intro}</p>
    <div className="eb-blocks">
      {copy.blocks.map(({ kind, title, detail }) => (
        <section key={kind} className={`eb-block eb-${kind}`}>
          <h6>{title}</h6>
          {kind === 'member' && <strong className="eb-number">{recipient.registrationId}</strong>}
          {kind === 'advisor' && <strong>{recipient.advisor}</strong>}
          {detail && <p>{detail}</p>}
        </section>
      ))}
    </div>
  </>
}

function Otp({ copy, recipient }: { copy: MailCopy['otp']; recipient: Recipient }) {
  return <>
    <h5>{copy.heading}</h5>
    <p>{copy.intro(recipient.name)}</p>
    <strong className="eb-token">{recipient.token}</strong>
    <p className="eb-expiry">{copy.expiry}</p>
  </>
}

function Inbox({ market, template }: { market: Market; template: Template }) {
  const copy = messages[market.code]
  return (
    <article className="eb-inbox" tabIndex={0} lang={market.language} aria-label={copy[template].subject}>
      <header className="eb-client">
        <div className="eb-inbox-name">
          <Icon name="mail" />{copy.inbox}
        </div>
        <h4>{copy[template].subject}</h4>
        <div className="eb-sender">
          <span aria-hidden="true" className="eb-avatar">O</span>
          <div className="eb-address">
            <strong>{copy.team}</strong>
            <span>mensagens@orla.example</span>
            <small>{copy.to} {sample.name} &lt;clara@example.com&gt;</small>
          </div>
          <time dateTime="09:41">09:41</time>
        </div>
      </header>
      <div className="eb-paper">
        <div className="eb-letterhead">
          <span className="eb-wordmark">Orla</span>
          <span className="eb-postmark" aria-hidden="true"><Icon name="leaf" /></span>
        </div>
        <div className="eb-body">
          {template === 'registration'
            ? <Registration copy={copy.registration} recipient={sample} />
            : <Otp copy={copy.otp} recipient={sample} />}
        </div>
        <footer className="eb-footer"><strong>{copy.help}</strong><span>{market.contact}</span></footer>
      </div>
    </article>
  )
}

function EmailBuilder() {
  const [market, setMarket] = useState<Market>(markets[0])
  const [template, setTemplate] = useState<Template>('registration')
  return (
    <section className="eb-studio" aria-label="Prévia de e-mails de cadastro e verificação">
      <div className="eb-controls">
        <div className="pf-switch" role="group" aria-label="Tipo de e-mail">
          <button type="button" aria-pressed={template === 'registration'} onClick={() => setTemplate('registration')}>Cadastro com sucesso</button>
          <button type="button" aria-pressed={template === 'otp'} onClick={() => setTemplate('otp')}>OTP</button>
        </div>
        <CountrySelector countries={markets} selected={market} onSelect={setMarket} />
      </div>
      <PhoneFrame><Inbox key={market.code + template} market={market} template={template} /></PhoneFrame>
    </section>
  )
}

export const mount: Mount = async host => {
  const root = createRoot(host)
  root.render(<EmailBuilder />)
  return () => root.unmount()
}
