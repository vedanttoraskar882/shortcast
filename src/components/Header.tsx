import { useEffect, useRef, useState } from 'react'

interface HeaderProps {
  onOpenPilot: (trigger: HTMLButtonElement | null) => void
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#platform', label: 'Platform' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#pricing', label: 'Market & Pricing' },
  { href: '#faq', label: 'FAQ' },
]

export function Header({ onOpenPilot }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#home" className="brand-wordmark" aria-label="ShortCast home">
          ShortCast
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={(e) => onOpenPilot(e.currentTarget)}
          >
            Request a Pilot
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            className={`mobile-menu-toggle${mobileOpen ? ' is-open' : ''}`}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close ShortCast navigation menu' : 'Open ShortCast navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="hamburger-line" aria-hidden="true" />
            <span className="hamburger-line" aria-hidden="true" />
            <span className="hamburger-line" aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav${mobileOpen ? ' is-open' : ''}`}
        aria-label="ShortCast mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-nav-collapse">
          <div className="container mobile-nav-inner">
            <p className="mobile-nav-brand">ShortCast</p>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="btn btn-primary mobile-nav-cta"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={(e) => {
                setMobileOpen(false)
                onOpenPilot(e.currentTarget)
              }}
            >
              Request a Pilot
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}
