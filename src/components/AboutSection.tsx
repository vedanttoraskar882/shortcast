import { useReveal } from '../hooks/useReveal'

export function AboutSection() {
  const { ref, isVisible } = useReveal<HTMLElement>()

  return (
    <section
      id="about"
      ref={ref}
      className={`section section-alt reveal-section${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">About ShortCast</p>
          <h2>Connecting shortage signals to the patients due next</h2>
        </div>

        <div className="about-grid">
          <div className="about-narrative">
            <div className="about-card-problem reveal-item" style={{ '--stagger': 0 } as React.CSSProperties}>
              <h3>The daily pharmacy problem</h3>
              <p>
                A shortage notice identifies a product under pressure. The patient medication record
                (PMR) shows whose next repeat is due. A wholesaler response shows what the pharmacy
                could actually order. Teams must bring those facts together, often while a patient is
                already waiting.
              </p>
              <p className="about-highlight">
                ShortCast is designed to connect those signals early enough for a pharmacist to
                review the evidence and prepare the next step before the patient arrives at the
                counter.
              </p>
            </div>

            <div className="about-card-audience reveal-item" style={{ '--stagger': 1 } as React.CSSProperties}>
              <h3>Who ShortCast is built for</h3>
              <p>
                The initial focus is independent community pharmacies and small pharmacy groups in
                England. The plan also serves larger groups, buying groups, Integrated Care Boards
                (ICBs), wholesalers, manufacturers and PMR vendors through distinct licences.
              </p>
              <p className="about-zero-fee">
                GP practices, patients and care homes participate in relevant workflows without
                paying a subscription.
              </p>
            </div>
          </div>

          <aside
            className="founder-card reveal-item"
            style={{ '--stagger': 2 } as React.CSSProperties}
            aria-labelledby="founder-heading"
          >
            <p className="eyebrow">Leadership</p>
            <h3 id="founder-heading">Sravani Kolla, Founder</h3>
            <dl className="founder-credentials">
              <div>
                <dt>Education</dt>
                <dd>
                  Bachelor of Pharmacy, G Pulla Reddy College of Pharmacy, Hyderabad · MBA in
                  International Business, University of East London
                </dd>
              </div>
              <div>
                <dt>Experience</dt>
                <dd>
                  Nearly nine years as an Advanced Data Researcher at Lead Genius, followed by market
                  research and contract-value estimation at GlobalData plc and digital marketing and
                  lead generation at Million IT Solutions in London.
                </dd>
              </div>
            </dl>
            <p className="founder-summary">
              Her pharmacy education gives her grounding in dispensing workflows and medicine
              supply, while her years of structured data validation inform how ShortCast filters
              noisy wholesaler signals and connects fragmented supply records into a clear worklist.
            </p>
            <p className="founder-governance">
              The ShortCast plan provides for a UK-registered pharmacist as clinical safety officer
              and adviser.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
