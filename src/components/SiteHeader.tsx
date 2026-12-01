import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'credentials', label: 'Credentials' },
]

export function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M6.5 8.3H3.2v12h3.3v-12ZM4.9 3a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.8 13.4c0-3.6-1.9-5.4-4.5-5.4-1.9 0-2.8 1-3.3 1.7V8.3H9.8v12h3.3v-6.7c0-1.7.8-2.5 2.2-2.5 1.3 0 2.2.9 2.2 2.5v6.7h3.3v-6.9Z" />
    </svg>
  )
}

export function Wordmark() {
  return (
    <a className="wordmark" href="/#home" aria-label="Maxi Milina, home">
      <span className="brand-mark" aria-hidden="true">
        &lt;/&gt;
      </span>
      <span>
        maxi<span className="brand-accent">.dev</span>
      </span>
    </a>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const sections = [...links.map(({ id }) => id), 'contact']
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
      .reverse()
    function syncSection() {
      const current = sections.find(
        (section) => section.getBoundingClientRect().top <= 125,
      )
      setActive(current?.id ?? '')
    }
    syncSection()
    window.addEventListener('scroll', syncSection, { passive: true })
    window.addEventListener('resize', syncSection)
    return () => {
      window.removeEventListener('scroll', syncSection)
      window.removeEventListener('resize', syncSection)
    }
  }, [])

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Wordmark />
        <button
          className="mobile-toggle icon-link"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav
          id="main-nav"
          className={open ? 'main-nav is-open' : 'main-nav'}
          aria-label="Main navigation"
          onKeyDown={(event) => {
            if (event.key === 'Escape' && open) {
              setOpen(false)
              document
                .querySelector<HTMLButtonElement>('.mobile-toggle')
                ?.focus()
            }
          }}
        >
          {links.map(({ id, label }) => (
            <a
              href={`/#${id}`}
              key={id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            className="mobile-contact"
            href="/#contact"
            onClick={() => setOpen(false)}
          >
            Contact <ArrowUpRight size={15} />
          </a>
        </nav>
        <a
          className="header-contact"
          href="/#contact"
          aria-current={active === 'contact' ? 'location' : undefined}
        >
          Let’s Talk <ArrowUpRight size={15} />
        </a>
      </div>
    </header>
  )
}
