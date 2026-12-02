interface FooterProps {
  onOpenPilot: (trigger: HTMLButtonElement | null) => void
}

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#platform', label: 'Platform' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#pricing', label: 'Market & Pricing' },
  { href: '#faq', label: 'FAQ' },
]

export function Footer({ onOpenPilot }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#home" className="brand-wordmark footer-wordmark">
            ShortCast
          </a>
          <p className="footer-tagline">
            Medicines continuity planning for community pharmacy teams.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <ul>
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-cta">
          <button
            type="button"
            className="btn btn-primary"
            onClick={(e) => onOpenPilot(e.currentTarget)}
          >
            Request a Pilot
          </button>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 ShortCast. Founded by Sravani Kolla. All rights reserved.</p>
      </div>
    </footer>
  )
}
