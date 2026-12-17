import { useEffect, useId, useRef, useState } from 'react'
import { Brand, Icon } from '@portfolio/ui-react'

const links = [
  ['inicio', 'Início'],
  ['sobre', 'Sobre'],
  ['experiencia', 'Experiência'],
  ['projetos', 'Projetos'],
] as const

export function Navigation({ preview = false }: { preview?: boolean }) {
  const [active, setActive] = useState('inicio')
  const [open, setOpen] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const navId = useId()
  useEffect(() => {
    if (open) nav.current?.querySelector('a')?.focus()
  }, [open])
  useEffect(() => {
    if (preview) return
    const sections = [...links.map(([id]) => id), 'contato']
      .map((id) => document.getElementById(id))
      .filter((el) => el !== null)
    function update() {
      const line = window.innerHeight * 0.32
      const section = sections
        .filter((el) => el.getBoundingClientRect().top <= line)
        .at(-1)
      setActive(section?.id ?? 'inicio')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [preview])
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <div className="nav-wrap wrap">
        <Brand href="#inicio" />
        <nav
          ref={nav}
          id={navId}
          className={open ? 'site-nav open' : 'site-nav'}
          aria-label="Principal"
        >
          {links.map(([id, label]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {active === id && <Icon name="dot" />}
              {label}
            </a>
          ))}
        </nav>
        <a
          className="pf-action nav-contact"
          href="#contato"
          onClick={() => setOpen(false)}
        >
          Vamos conversar <Icon name="arrow" />
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls={navId}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}
