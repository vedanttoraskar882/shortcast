// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { PRICING_DATA, getProfessionalBand } from '../data/pricing'
import { PilotDialog } from '../components/PilotDialog'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('Pricing boundaries and rates', () => {
  it('assigns exact Professional volume bands at 6000, 6001, 12000 and 12001', () => {
    expect(getProfessionalBand(6000).id).toBe('professional-band-1')
    expect(getProfessionalBand(6001).id).toBe('professional-band-2')
    expect(getProfessionalBand(12000).id).toBe('professional-band-2')
    expect(getProfessionalBand(12001).id).toBe('professional-band-3')
  })

  it('matches annual prices, onboarding and pilot rates', () => {
    expect(PRICING_DATA.pharmacyPlans.map((p) => p.annualGbp)).toEqual([790, 1290, 1390, 1490])
    expect(PRICING_DATA.onboarding.standardGbp).toBe(150)
    expect(PRICING_DATA.onboarding.groupBranchGbp).toBe(100)
    expect(PRICING_DATA.pilot.foundingEssentialMonthlyGbp).toBe(59)
    expect(PRICING_DATA.pilot.foundingProfessionalMonthlyGbp).toBe(99)
  })
})

describe('PilotDialog localStorage behaviour', () => {
  let container: HTMLDivElement
  let root: Root

  beforeEach(() => {
    localStorage.clear()
    container = document.createElement('div')
    document.body.appendChild(container)
    root = createRoot(container)
  })

  afterEach(() => {
    act(() => {
      root.unmount()
    })
    container.remove()
    vi.restoreAllMocks()
  })

  function renderDialog() {
    const triggerRef = { current: null }
    act(() => {
      root.render(<PilotDialog isOpen={true} onClose={() => {}} triggerRef={triggerRef} />)
    })
  }

  function fillAndSubmit(values: {
    fullName: string
    phoneNumber: string
    emailAddress: string
    organisationName: string
  }) {
    const form = container.querySelector('form') as HTMLFormElement
    ;(form.elements.namedItem('fullName') as HTMLInputElement).value = values.fullName
    ;(form.elements.namedItem('phoneNumber') as HTMLInputElement).value = values.phoneNumber
    ;(form.elements.namedItem('emailAddress') as HTMLInputElement).value = values.emailAddress
    ;(form.elements.namedItem('organisationName') as HTMLInputElement).value =
      values.organisationName

    act(() => {
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    })
  }

  it('creates no record on invalid or whitespace-only input', () => {
    renderDialog()
    fillAndSubmit({
      fullName: '   ',
      phoneNumber: '   ',
      emailAddress: 'not-an-email',
      organisationName: '',
    })

    expect(localStorage.length).toBe(0)
    expect(container.textContent).toContain('Please enter your full name.')
  })

  it('saves two separate requests with all five fields and preserves leading zeroes', () => {
    renderDialog()

    fillAndSubmit({
      fullName: '  Amira Patel  ',
      phoneNumber: '  +44 20 7946 0192  ',
      emailAddress: '  amira@example.co.uk  ',
      organisationName: '  Ealing Pharmacy  ',
    })
    expect(container.textContent).toContain('Pilot request submitted.')

    fillAndSubmit({
      fullName: 'David Green',
      phoneNumber: '020 7946 0888',
      emailAddress: 'david@example.org',
      organisationName: 'Hounslow Chemists',
    })
    expect(container.textContent).toContain('Pilot request submitted.')

    const keys = Object.keys(localStorage).filter((k) => k.startsWith('shortcast.pilotRequests.'))
    expect(keys).toHaveLength(2)

    const records = keys.map((k) => JSON.parse(localStorage.getItem(k) as string))
    const david = records.find((r) => r.fullName === 'David Green')
    const amira = records.find((r) => r.fullName === 'Amira Patel')

    expect(amira).toMatchObject({
      fullName: 'Amira Patel',
      phoneNumber: '+44 20 7946 0192',
      emailAddress: 'amira@example.co.uk',
      organisationName: 'Ealing Pharmacy',
    })
    expect(typeof amira.submittedAt).toBe('string')

    expect(david).toMatchObject({
      fullName: 'David Green',
      phoneNumber: '020 7946 0888',
      emailAddress: 'david@example.org',
      organisationName: 'Hounslow Chemists',
    })
    expect(typeof david.submittedAt).toBe('string')
  })

  it('preserves entered values and shows an error when localStorage fails', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError')
    })

    renderDialog()
    fillAndSubmit({
      fullName: 'Priya Shah',
      phoneNumber: '020 7946 0999',
      emailAddress: 'priya@example.nhs.uk',
      organisationName: 'Brentford Pharmacy',
    })

    const form = container.querySelector('form') as HTMLFormElement
    expect((form.elements.namedItem('fullName') as HTMLInputElement).value).toBe('Priya Shah')
    expect((form.elements.namedItem('phoneNumber') as HTMLInputElement).value).toBe('020 7946 0999')
    expect((form.elements.namedItem('emailAddress') as HTMLInputElement).value).toBe(
      'priya@example.nhs.uk'
    )
    expect((form.elements.namedItem('organisationName') as HTMLInputElement).value).toBe(
      'Brentford Pharmacy'
    )
    expect(container.textContent).toContain(
      'Your request could not be submitted. Please check your browser settings and try again.'
    )
  })
})
