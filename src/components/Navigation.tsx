import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../content/portfolio'

const links = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 48rem)')
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  useEffect(() => {
    const sections = links.flatMap(([, href]) => {
      const element = document.getElementById(href.slice(1))
      return element ? [{ href, element }] : []
    }).reverse()
    const root = document.documentElement
    let frame = 0

    const updateActive = () => {
      frame = 0
      const offset = Number.parseFloat(getComputedStyle(root).scrollPaddingTop) + 2
      const current = sections.find(({ element }) => element.getBoundingClientRect().top <= offset)
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2
      setActive(atBottom ? '#contact' : current?.href ?? '')
    }
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActive)
    }
    const observer = new ResizeObserver(scheduleUpdate)
    observer.observe(root)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    scheduleUpdate()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header className="site-header" onBlur={(event) => {
      if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }} onKeyDown={(event) => {
      if (open && event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        toggle.current?.focus()
      }
    }}>
      <div className="shell header-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span className="monogram" aria-hidden="true">{profile.initials}</span>
          <span>{profile.name}</span>
        </a>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span>Menu</span>
        </button>
        <nav id="site-navigation" className="site-nav" data-open={open} aria-label="Main navigation">
          <ul role="list">
            {links.map(([label, href]) => (
              <li key={href}><a href={href} aria-current={active === href ? 'location' : undefined} onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
                setOpen(false)
                document.getElementById(href.slice(1))?.focus({ preventScroll: true })
              }}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
