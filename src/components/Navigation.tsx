import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../content/portfolio'

const links = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Beyond Coding', '#beyond-coding'],
  ['Contact', '#contact'],
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 48rem)')
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (open && event.key === 'Escape') {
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
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="site-navigation" className="site-nav" data-open={open} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a href={href} key={href} onClick={() => {
              if (open) {
                setOpen(false)
                document.getElementById(href.slice(1))?.focus({ preventScroll: true })
              }
            }}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
