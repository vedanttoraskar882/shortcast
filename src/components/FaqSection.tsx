import { useState } from 'react'
import { FAQ_ITEMS } from '../data/faq'
import { useReveal } from '../hooks/useReveal'

export function FaqSection() {
  const { ref, isVisible } = useReveal<HTMLElement>()
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({})

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section
      id="faq"
      ref={ref}
      className={`section section-alt reveal-section${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container faq-layout">
        <div className="section-header faq-intro">
          <p className="eyebrow">FAQ</p>
          <h2>Frequently asked questions</h2>
          <p className="section-intro">
            Clear answers on how ShortCast works alongside your PMR and wholesalers, how bands are
            calculated and what the West London pilot includes.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => {
            const isOpen = Boolean(openIds[item.id])
            const panelId = `faq-panel-${item.id}`
            const buttonId = `faq-trigger-${item.id}`

            return (
              <div key={item.id} className="faq-item">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span>{item.question}</span>
                    <span className="toggle-indicator" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={`collapse-wrap${isOpen ? ' is-open' : ''}`}
                >
                  <div className="collapse-inner">
                    <div className="faq-panel">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
