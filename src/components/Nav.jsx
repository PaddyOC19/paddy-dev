import { useEffect, useState } from 'react'
import { MenuIcon, CloseIcon } from './Icons'
import { profile } from '../data'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Capabilities' },
  { href: '#projects', label: 'Selected Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-colors ${
        scrolled ? 'bg-paper/95 backdrop-blur border-ink/15' : 'border-transparent'
      }`}
    >
      <nav className="mx-auto max-w-4xl px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-serif text-lg italic tracking-tight">
          {profile.name}
        </a>

        <ul className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-wide">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="underline-link pb-0.5">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center border border-ink px-4 py-1.5 font-mono text-xs uppercase tracking-wide hover:bg-ink hover:text-paper transition-colors"
        >
          Get in touch
        </a>

        <button className="md:hidden text-ink" aria-label="Toggle menu" onClick={() => setOpen((v) => !v)}>
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-ink/15 bg-paper">
          <ul className="flex flex-col px-6 py-4 gap-4 font-mono text-sm uppercase tracking-wide">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-1">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" onClick={() => setOpen(false)} className="text-rust">
                Get in touch
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
