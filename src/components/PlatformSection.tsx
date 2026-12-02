import { useState } from 'react'
import { PLATFORM_STAGES } from '../data/platform'
import { useReveal } from '../hooks/useReveal'

export function PlatformSection() {
  const { ref, isVisible } = useReveal<HTMLElement>()
  const [openStageIds, setOpenStageIds] = useState<Record<string, boolean>>({
    sense: true,
  })

  const toggleStage = (id: string) => {
    setOpenStageIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  return (
    <section
      id="platform"
      ref={ref}
      className={`section reveal-section${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Platform</p>
          <h2>Five stages from early signal to continuity evidence</h2>
          <p className="section-intro">
            ShortCast organises its planned capabilities into five operational stages. Expand any
            stage below to inspect the modules it includes.
          </p>
        </div>

        <div className="stage-list">
          {PLATFORM_STAGES.map((stage, index) => {
            const isOpen = Boolean(openStageIds[stage.id])
            const panelId = `platform-panel-${stage.id}`
            const buttonId = `platform-trigger-${stage.id}`

            return (
              <article
                key={stage.id}
                className={`stage-card reveal-item${isOpen ? ' is-open' : ''}`}
                style={{ '--stagger': index } as React.CSSProperties}
              >
                <div className="stage-header">
                  <div className="stage-title-group">
                    <span className="stage-number" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="stage-name">
                        {stage.stage} — <span className="stage-question">{stage.question}</span>
                      </h3>
                      <p className="stage-summary">{stage.summary}</p>
                    </div>
                  </div>
                  <button
                    id={buttonId}
                    type="button"
                    className="accordion-toggle"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleStage(stage.id)}
                  >
                    <span>{isOpen ? 'Hide modules' : `View ${stage.modules.length} modules`}</span>
                    <span className="toggle-indicator" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </div>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={`collapse-wrap${isOpen ? ' is-open' : ''}`}
                >
                  <div className="collapse-inner">
                    <div className="stage-panel">
                      <div className="module-grid">
                        {stage.modules.map((mod) => (
                          <div key={mod.name} className="module-item">
                            <h4>{mod.name}</h4>
                            <p>{mod.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
