import { useEffect, useState, type ComponentProps } from 'react'
import { Icon } from '@portfolio/ui-react'
import './phone.css'

function localTime(now: Date) {
  return now.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  })
}

function PhoneStatus() {
  const [time, setTime] = useState(() => localTime(new Date()))

  useEffect(() => {
    let timer: number
    function sync() {
      window.clearTimeout(timer)
      if (document.hidden) return
      const now = new Date()
      setTime(localTime(now))
      timer = window.setTimeout(sync, 60_000 - (now.getTime() % 60_000))
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return (
    <div className="phone-status" aria-hidden="true">
      <time dateTime={time}>{time}</time>
      <i className="phone-camera" />
      <span className="phone-indicators">
        <Icon name="signal" />
        <Icon name="battery" />
      </span>
    </div>
  )
}

export function PhoneFrame({ children, className = '', ...props }: ComponentProps<'div'>) {
  return (
    <div {...props} className={`phone-device ${className}`}>
      <div className="phone-glass">
        <PhoneStatus />
        {children}
        <div className="home-indicator" aria-hidden="true" />
      </div>
    </div>
  )
}
