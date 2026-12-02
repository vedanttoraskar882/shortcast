import { useState } from 'react'
import { PRICING_DATA, formatGbp } from '../data/pricing'
import { useReveal } from '../hooks/useReveal'

interface PricingSectionProps {
  onOpenPilot: (trigger: HTMLButtonElement | null) => void
}

export function PricingSection({ onOpenPilot }: PricingSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>()
  const [openPanels, setOpenPanels] = useState<Record<string, boolean>>({})

  const togglePanel = (key: string) => {
    setOpenPanels((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <section
      id="pricing"
      ref={ref}
      className={`section reveal-section${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Market &amp; Pricing</p>
          <h2>What would ShortCast cost for my premises?</h2>
          <p className="section-intro">
            {PRICING_DATA.premisesCoverageNote} {PRICING_DATA.annualPrepaymentNote}
          </p>
          <p className="vat-banner" role="note">
            {PRICING_DATA.vatNote}
          </p>
        </div>

        {/* 1. Pharmacy Subscriptions */}
        <div className="pricing-block reveal-item" style={{ '--stagger': 0 } as React.CSSProperties}>
          <h3 className="subsection-heading">Pharmacy subscriptions (per premises, excl. VAT)</h3>

          <div className="table-scroll">
            <table className="pricing-table">
              <thead>
                <tr>
                  <th scope="col">Plan</th>
                  <th scope="col">Average monthly items</th>
                  <th scope="col">Monthly (excl. VAT)</th>
                  <th scope="col">Annual prepaid (excl. VAT)</th>
                </tr>
              </thead>
              <tbody>
                {PRICING_DATA.pharmacyPlans.map((row) => (
                  <tr key={row.id}>
                    <th scope="row">{row.plan}</th>
                    <td>{row.volumeLabel}</td>
                    <td className="num">{formatGbp(row.monthlyGbp)}</td>
                    <td className="num">{formatGbp(row.annualGbp)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="pricing-footnote">
            The three Professional bands are volume prices for the same Professional feature set. The
            band is set from average monthly dispensing over the preceding twelve months and
            reviewed on the subscription anniversary. An Essential customer can upgrade at any time,
            with the difference charged pro rata.
          </p>

          <div className="tier-inclusions-grid">
            <div className="tier-card">
              <div className="tier-card-head">
                <h4>Essential</h4>
                <p className="tier-price">
                  {formatGbp(PRICING_DATA.pharmacyPlans[0].monthlyGbp)}/month{' '}
                  <span className="vat-tag">excl. VAT</span>
                </p>
              </div>
              <p className="tier-sub">
                {formatGbp(PRICING_DATA.pharmacyPlans[0].annualGbp)}/year prepaid · Any volume
              </p>
              <ul className="inclusion-list">
                {PRICING_DATA.tierInclusions.essential.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="tier-card tier-card-featured">
              <div className="tier-card-head">
                <h4>Professional (Bands 1–3)</h4>
                <p className="tier-price">
                  From {formatGbp(PRICING_DATA.pharmacyPlans[1].monthlyGbp)}/month{' '}
                  <span className="vat-tag">excl. VAT</span>
                </p>
              </div>
              <p className="tier-sub">Includes everything in Essential, plus:</p>
              <ul className="inclusion-list">
                {PRICING_DATA.tierInclusions.professionalAdditional.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="shared-support-note">{PRICING_DATA.tierInclusions.sharedSupport}</p>

          <div className="onboarding-card">
            <h4>
              Onboarding — {formatGbp(PRICING_DATA.onboarding.standardGbp)} once per pharmacy (excl.
              VAT)
            </h4>
            <p>{PRICING_DATA.onboarding.summary}</p>
          </div>
        </div>

        {/* 2. Pilot and Founding Member Offer */}
        <div
          className="pilot-offer-card reveal-item"
          style={{ '--stagger': 1 } as React.CSSProperties}
          aria-labelledby="pilot-offer-heading"
        >
          <div className="pilot-offer-content">
            <p className="eyebrow pilot-eyebrow">Pilot &amp; Founding Member Offer</p>
            <h3 id="pilot-offer-heading">90-day West London pilot</h3>
            <ul className="pilot-list">
              <li>
                <strong>Planned cohort:</strong> {PRICING_DATA.pilot.cohort}.
              </li>
              <li>
                <strong>Duration:</strong> {PRICING_DATA.pilot.durationNote}
              </li>
              <li>
                <strong>After the pilot:</strong> {PRICING_DATA.pilot.foundingSummary} (All prices
                excl. 20% VAT.)
              </li>
              <li>
                <strong>Outside the pilot:</strong> {PRICING_DATA.pilot.outsidePilot}
              </li>
            </ul>
          </div>
          <div className="pilot-offer-cta">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={(e) => onOpenPilot(e.currentTarget)}
            >
              Request a Pilot
            </button>
          </div>
        </div>

        {/* 3. Institutional Pricing (Expandable Tables) */}
        <div
          className="institutional-block reveal-item"
          style={{ '--stagger': 2 } as React.CSSProperties}
        >
          <h3 className="subsection-heading">Institutional, group and integration licences</h3>

          <div className="expandable-stack">
            {/* Group and Buying Group Licences */}
            <div className="expandable-panel">
              <button
                id="btn-group-licences"
                type="button"
                className="expandable-trigger"
                aria-expanded={Boolean(openPanels.groups)}
                aria-controls="panel-group-licences"
                onClick={() => togglePanel('groups')}
              >
                <span>Group and buying group licences</span>
                <span className="toggle-indicator" aria-hidden="true">
                  {openPanels.groups ? '−' : '+'}
                </span>
              </button>
              <div
                id="panel-group-licences"
                role="region"
                aria-labelledby="btn-group-licences"
                aria-hidden={!openPanels.groups}
                className={`collapse-wrap${openPanels.groups ? ' is-open' : ''}`}
              >
                <div className="collapse-inner">
                  <div className="expandable-content">
                    <p>
                      Annual group pricing starts from each branch’s annual prepaid tier and volume
                      band. The central cross-branch view is included. All prices exclude 20% VAT.
                    </p>
                    <div className="table-scroll">
                      <table className="pricing-table">
                        <thead>
                          <tr>
                            <th scope="col">Group size</th>
                            <th scope="col">Discount</th>
                            <th scope="col">
                              Professional Band 2 example (per branch/year, excl. VAT)
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {PRICING_DATA.groupLicences.map((row) => (
                            <tr key={row.branches}>
                              <th scope="row">{row.branches}</th>
                              <td className="num">{row.discountPercent}%</td>
                              <td className="num">{row.band2ExampleFormatted}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="pricing-footnote">{PRICING_DATA.buyingGroupNote}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ICB Supply Pressure Radar */}
            <div className="expandable-panel">
              <button
                id="btn-icb-radar"
                type="button"
                className="expandable-trigger"
                aria-expanded={Boolean(openPanels.icb)}
                aria-controls="panel-icb-radar"
                onClick={() => togglePanel('icb')}
              >
                <span>ICB Supply Pressure Radar</span>
                <span className="toggle-indicator" aria-hidden="true">
                  {openPanels.icb ? '−' : '+'}
                </span>
              </button>
              <div
                id="panel-icb-radar"
                role="region"
                aria-labelledby="btn-icb-radar"
                aria-hidden={!openPanels.icb}
                className={`collapse-wrap${openPanels.icb ? ' is-open' : ''}`}
              >
                <div className="collapse-inner">
                  <div className="expandable-content">
                    <p>
                      Priced by the number of community pharmacies in the Integrated Care Board area
                      (excl. 20% VAT).
                    </p>
                    <div className="table-scroll">
                      <table className="pricing-table">
                        <thead>
                          <tr>
                            <th scope="col">Community pharmacies in ICB</th>
                            <th scope="col">Annual fee (excl. VAT)</th>
                            <th scope="col">Included</th>
                          </tr>
                        </thead>
                        <tbody>
                          {PRICING_DATA.icbRadar.map((row) => (
                            <tr key={row.pharmacies}>
                              <th scope="row">{row.pharmacies}</th>
                              <td className="num">{formatGbp(row.annualGbp)}/year</td>
                              <td>{row.deliverables}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="pricing-footnote">{PRICING_DATA.icbThresholdNote}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Data and Integration Licences */}
            <div className="expandable-panel">
              <button
                id="btn-data-licences"
                type="button"
                className="expandable-trigger"
                aria-expanded={Boolean(openPanels.data)}
                aria-controls="panel-data-licences"
                onClick={() => togglePanel('data')}
              >
                <span>Data and integration licences</span>
                <span className="toggle-indicator" aria-hidden="true">
                  {openPanels.data ? '−' : '+'}
                </span>
              </button>
              <div
                id="panel-data-licences"
                role="region"
                aria-labelledby="btn-data-licences"
                aria-hidden={!openPanels.data}
                className={`collapse-wrap${openPanels.data ? ' is-open' : ''}`}
              >
                <div className="collapse-inner">
                  <div className="expandable-content">
                    <div className="table-scroll">
                      <table className="pricing-table">
                        <thead>
                          <tr>
                            <th scope="col">Licence</th>
                            <th scope="col">Fee (excl. VAT)</th>
                            <th scope="col">Scope</th>
                          </tr>
                        </thead>
                        <tbody>
                          {PRICING_DATA.dataAndIntegration.map((row) => (
                            <tr key={row.licence}>
                              <th scope="row">{row.licence}</th>
                              <td className="num">{row.price}</td>
                              <td>{row.scope}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="pricing-footnote">{PRICING_DATA.zeroChargeNote}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Billing Details */}
            <div className="expandable-panel">
              <button
                id="btn-billing-details"
                type="button"
                className="expandable-trigger"
                aria-expanded={Boolean(openPanels.billing)}
                aria-controls="panel-billing-details"
                onClick={() => togglePanel('billing')}
              >
                <span>Billing details and first-year example</span>
                <span className="toggle-indicator" aria-hidden="true">
                  {openPanels.billing ? '−' : '+'}
                </span>
              </button>
              <div
                id="panel-billing-details"
                role="region"
                aria-labelledby="btn-billing-details"
                aria-hidden={!openPanels.billing}
                className={`collapse-wrap${openPanels.billing ? ' is-open' : ''}`}
              >
                <div className="collapse-inner">
                  <div className="expandable-content">
                    <ul className="billing-terms-list">
                      {PRICING_DATA.billingDetails.terms.map((term) => (
                        <li key={term}>{term}</li>
                      ))}
                    </ul>
                    <p className="billing-example">
                      <strong>Practical example:</strong>{' '}
                      {PRICING_DATA.billingDetails.practicalExample}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
