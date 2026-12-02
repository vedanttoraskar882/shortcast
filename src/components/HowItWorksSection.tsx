import { useReveal } from '../hooks/useReveal'

const WORKFLOW_STEPS = [
  {
    number: '1',
    text: 'Overnight, the planned service reads upcoming dispensing work through existing PMR reporting or exports, with a lightweight connector where needed.',
  },
  {
    number: '2',
    text: 'It matches expected patient supply dates with shortage notices, concessions and product-level order signals.',
  },
  {
    number: '3',
    text: 'In the morning, the pharmacist sees a prioritised worklist showing the affected line, when supply is due, the evidence and the estimated recovery window.',
  },
  {
    number: '4',
    text: 'The pharmacist reviews the proposed next step. Depending on the case, this may involve preparing a named-patient buffer order, contacting a prescriber or coordinating collection at another member pharmacy.',
  },
  {
    number: '5',
    text: 'The team records the response and follows the case through to its outcome. The pharmacy can then review unresolved items, time spent and margin exposure.',
  },
]

export function HowItWorksSection() {
  const { ref, isVisible } = useReveal<HTMLElement>()

  return (
    <section
      id="how-it-works"
      ref={ref}
      className={`section section-alt reveal-section${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">How It Works</p>
          <h2>From overnight analysis to the morning worklist</h2>
        </div>

        <div className="workflow-layout">
          <ol className="workflow-timeline">
            {WORKFLOW_STEPS.map((step, index) => (
              <li
                key={step.number}
                className="workflow-step reveal-item"
                style={{ '--stagger': index } as React.CSSProperties}
              >
                <span className="step-badge" aria-hidden="true">
                  {step.number}
                </span>
                <div className="step-body">
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <aside
            className="scenario-box reveal-item"
            style={{ '--stagger': 5 } as React.CSSProperties}
            aria-labelledby="scenario-heading"
          >
            <p id="scenario-heading" className="scenario-label">
              Illustrative scenario
            </p>
            <p className="scenario-text">
              A care-home tray is due for assembly in 14 days. An expected item is showing repeated
              supply failures. ShortCast flags the cycle, shows the evidence and prepares a
              practice-level request for the pharmacist to review before the tray is assembled.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
