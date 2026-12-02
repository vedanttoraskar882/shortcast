interface HeroSectionProps {
  onOpenPilot: (trigger: HTMLButtonElement | null) => void
}

const WORKLIST_ROWS = [
  {
    id: 'repeat-supply',
    status: 'Attention',
    statusTone: 'amber',
    title: 'Upcoming repeat supply — review the recovery window.',
    meta: 'Expected repeat supply · Evidence & estimated recovery window ready',
  },
  {
    id: 'care-home-tray',
    status: 'Check',
    statusTone: 'teal',
    title: 'Care-home tray cycle — check exposure before assembly.',
    meta: 'MDS & care-home cycle · 14-day pre-assembly check',
  },
  {
    id: 'prescriber-request',
    status: 'Prepared',
    statusTone: 'navy',
    title: 'Prescriber request — review the draft switch pack.',
    meta: 'Practice-level switch pack · Awaiting pharmacist approval',
  },
] as const

export function HeroSection({ onOpenPilot }: HeroSectionProps) {
  return (
    <section id="home" className="hero-section">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow-pill hero-anim hero-anim-1">
            Medicines Continuity for Community Pharmacy
          </p>
          <h1 className="hero-anim hero-anim-2">
            See which patients could be affected by a medicine shortage before their next supply is due.
          </h1>
          <p className="hero-supporting hero-anim hero-anim-3">
            ShortCast is designed to bring shortage notices, wholesaler order failures and upcoming
            prescription repeats into one morning worklist. Pharmacy teams can see who is due next,
            review the evidence and prepare the next step before the patient arrives.
          </p>
          <div className="hero-actions hero-anim hero-anim-4">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={(e) => onOpenPilot(e.currentTarget)}
            >
              Request a Pilot
            </button>
            <a href="#how-it-works" className="btn-link">
              See how it works
              <span className="btn-link-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>

        <div className="hero-visual hero-anim hero-anim-4">
          <div className="worklist-glow" aria-hidden="true" />
          <aside className="worklist-card" aria-labelledby="worklist-heading">
            <div className="worklist-header">
              <div>
                <h2 id="worklist-heading" className="worklist-title">
                  Illustrative morning worklist
                </h2>
                <p className="worklist-subtitle">Prioritised for pharmacist review</p>
              </div>
              <span className="worklist-badge-preview">Preview</span>
            </div>
            <ul className="worklist-rows">
              {WORKLIST_ROWS.map((row) => (
                <li key={row.id} className="worklist-row">
                  <div className="worklist-row-top">
                    <span className={`status-badge status-${row.statusTone}`}>
                      <span className="status-dot" aria-hidden="true" />
                      {row.status}
                    </span>
                  </div>
                  <p className="worklist-row-title">{row.title}</p>
                  <p className="worklist-row-meta">{row.meta}</p>
                </li>
              ))}
            </ul>
            <div className="worklist-footer">
              <span>PMR repeat dates</span>
              <span aria-hidden="true">·</span>
              <span>Wholesaler order signals</span>
              <span aria-hidden="true">·</span>
              <span>Shortage notices</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
