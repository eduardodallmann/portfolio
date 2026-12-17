import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Profile } from '@portfolio/contracts'
import { Icon } from '@portfolio/ui-react'
import { Hero } from './Hero'
import { Navigation } from './Navigation'
import './opening.css'

const sceneQuery = '(width > 670px) and (prefers-reduced-motion: no-preference)'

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
    <div className="phone-status">
      <time dateTime={time}>{time}</time>
      <i className="phone-camera" />
      <svg className="phone-indicators" viewBox="0 0 64 16" aria-hidden="true">
        <path d="M0 11h4v5H0z M7 8h4v8H7z M14 4h4v12h-4z M21 0h4v16h-4z" />
        <rect x="34" y="1" width="26" height="14" rx="3" />
        <rect x="54" y="4" width="3" height="8" rx="1" fill="var(--ink)" />
        <rect x="61" y="5" width="3" height="6" rx="1" />
      </svg>
    </div>
  )
}

export function Opening() {
  const [profile, setProfile] = useState<Profile>()
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      const response = await fetch('/api/profile', {
        signal: controller.signal,
      })
      if (!response.ok) throw new Error('Perfil indisponível')
      setProfile(await response.json())
    }
    load().catch(() => {
      if (!controller.signal.aborted) setFailed(true)
    })
    return () => controller.abort()
  }, [])
  const [framed, setFramed] = useState(() => matchMedia(sceneQuery).matches)
  const opening = useRef<HTMLDivElement>(null)
  const desktop = useRef<HTMLDivElement>(null)
  const phone = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const query = matchMedia(sceneQuery)
    const change = () => setFramed(query.matches)
    change()
    query.addEventListener('change', change)
    return () => query.removeEventListener('change', change)
  }, [])

  useLayoutEffect(() => {
    if (!framed) return
    const story = opening.current!
    const screen = desktop.current!
    const handset = phone.current!

    function measureDevices() {
      const width = screen.offsetWidth
      const height = window.innerHeight
      const screenHeight = screen.offsetHeight
      const scale = Math.min(0.75, (height * 0.72) / (screenHeight + 48))
      const left = width * 0.455 - (width * scale) / 2
      const top = (height - screenHeight * scale) / 2
      const phoneScale = Math.min(
        (width * 0.18) / handset.offsetWidth,
        (height * 0.60) / handset.offsetHeight,
      )
      handset.style.setProperty('--phone-scale', String(phoneScale))
      const phoneLeft = left + width * scale - handset.offsetWidth * phoneScale * 0.44
      const phoneBottom = Math.min(height * 0.89, top + screenHeight * scale + height * 0.055)

      return {
        distance: Math.max(1, story.offsetHeight - screenHeight),
        scale, left, top, phoneScale, phoneLeft,
        phoneTop: phoneBottom - handset.offsetHeight * phoneScale,
        phoneTravel: width - phoneLeft + 32,
      }
    }

    let layout = measureDevices()
    let frame = 0
    let previous = -1

    function paint() {
      frame = 0
      const progress = Math.min(1, Math.max(0, window.scrollY / layout.distance))
      if (progress === previous) return
      previous = progress
      const eased = progress * progress * (3 - 2 * progress)
      const remaining = 1 - eased
      const scale = layout.scale + (1 - layout.scale) * eased
      const phoneX = layout.phoneLeft + layout.phoneTravel * eased
      const phoneY = layout.phoneTop + 90 * eased

      screen.style.transform = progress === 1
        ? ''
        : `translate(${layout.left * remaining}px, ${layout.top * remaining}px) scale(${scale})`
      handset.style.transform = `translate(${phoneX}px, ${phoneY}px) scale(${layout.phoneScale})`
      story.style.setProperty('--surround', String(Math.min(1, remaining * 4)))
      story.dataset.entered = String(progress === 1)
      story.dataset.prompt = String(progress < 0.12)
    }

    function resize() {
      layout = measureDevices()
      previous = -1
      cancelAnimationFrame(frame)
      paint()
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    paint()
    const observer = new ResizeObserver(resize)
    observer.observe(screen)
    observer.observe(handset)
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
      screen.style.transform = ''
      story.style.removeProperty('--surround')
      delete story.dataset.entered
      delete story.dataset.prompt
    }
  }, [framed])

  function enter() {
    if (opening.current && desktop.current) {
      const top = opening.current.offsetHeight - desktop.current.offsetHeight
      window.scrollTo({ top, behavior: 'smooth' })
      desktop.current
        .querySelector<HTMLElement>('.hero')
        ?.focus({ preventScroll: true })
    }
  }

  return (
    <div className="opening" id="inicio" ref={opening} data-framed={framed}>
      <div className="opening-stage">
        {framed && <div className="scene-backdrop" aria-hidden="true" />}
        <div className="desktop-device" ref={desktop}>
          {framed && (
            <div className="browser-bar" aria-hidden="true">
              <span className="window-lights"><i /><i /><i /></span>
              <span className="address">dallmann.vercel.app</span>
            </div>
          )}
          <div className="device-content">
            <Navigation />
            <Hero id="conteudo" profile={profile} failed={failed} />
          </div>
        </div>
        {framed && (
          <>
            <div className="phone-device" ref={phone} inert aria-hidden="true">
              <div className="phone-glass">
                <PhoneStatus />
                <Navigation preview />
                <Hero profile={profile} failed={failed} />
                <div className="home-indicator" />
              </div>
            </div>
            <button type="button" className="enter-site" onClick={enter}>
              <Icon name="down" /> Entrar no site
            </button>
          </>
        )}
      </div>
    </div>
  )
}
