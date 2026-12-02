export interface PharmacyPlanRow {
  id: 'essential' | 'professional-band-1' | 'professional-band-2' | 'professional-band-3'
  plan: string
  tier: 'Essential' | 'Professional'
  volumeLabel: string
  minItems: number | null
  maxItems: number | null
  monthlyGbp: number
  annualGbp: number
}

export const PRICING_DATA = {
  vatRatePercent: 20,
  vatNote: 'All prices in GBP excluding VAT (20% VAT applies).',
  annualPrepaymentNote: 'Annual prepayment gives twelve months for the price of ten.',
  premisesCoverageNote:
    'Each pharmacy subscription covers one premises and its whole team, with no per-user, per-patient or per-switch-pack charge.',
  pharmacyPlans: [
    {
      id: 'essential',
      plan: 'Essential',
      tier: 'Essential',
      volumeLabel: 'Any volume',
      minItems: null,
      maxItems: null,
      monthlyGbp: 79,
      annualGbp: 790,
    },
    {
      id: 'professional-band-1',
      plan: 'Professional Band 1',
      tier: 'Professional',
      volumeLabel: 'Up to 6,000',
      minItems: 0,
      maxItems: 6000,
      monthlyGbp: 129,
      annualGbp: 1290,
    },
    {
      id: 'professional-band-2',
      plan: 'Professional Band 2',
      tier: 'Professional',
      volumeLabel: '6,001–12,000',
      minItems: 6001,
      maxItems: 12000,
      monthlyGbp: 139,
      annualGbp: 1390,
    },
    {
      id: 'professional-band-3',
      plan: 'Professional Band 3',
      tier: 'Professional',
      volumeLabel: 'Above 12,000',
      minItems: 12001,
      maxItems: null,
      monthlyGbp: 149,
      annualGbp: 1490,
    },
  ] satisfies PharmacyPlanRow[],
  tierInclusions: {
    essential: [
      'Forward Demand Twin',
      'Shortage Exposure Signal',
      'Sentinel Network membership',
      'Harm-Weighted Continuity Queue',
      'Lawful Route Engine',
      'Prescriber switch packs',
      'Impact and Evidence Dashboard',
    ],
    professionalAdditional: [
      'Recovery Horizon Forecaster',
      'Bridge-or-Switch Engine with named-patient buffer orders',
      'Dose-Equivalence Composer with Do-Not-Substitute Guard',
      'Switch Inbox',
      'Continuity Mesh',
      'Patient Continuity Messenger',
      'Care Home and MDS Shield',
      'Concession and Margin Shield',
      'ShortCast Assist',
    ],
    sharedSupport:
      'Both tiers include UK hosting, product updates, maintenance of lawful-route and do-not-substitute rules, and email and telephone support during pharmacy opening hours.',
  },
  onboarding: {
    standardGbp: 150,
    groupBranchGbp: 100,
    groupThresholdBranches: 5,
    summary:
      '£150 once per pharmacy, charged with the first invoice. Covers PMR export and wholesaler connector setup, a data-quality check, video-call training and the first four-week shortage look-ahead. Groups with five or more branches pay £100 per branch. Changing tier does not trigger another onboarding fee.',
  },
  pilot: {
    cohort: '10–15 independent pharmacies in one West London Local Pharmaceutical Committee area',
    durationDays: 90,
    durationNote: '90 days at Professional level, subscription free and onboarding waived.',
    foundingEssentialMonthlyGbp: 59,
    foundingProfessionalMonthlyGbp: 99,
    foundingHoldMonths: 12,
    foundingSummary:
      'After the pilot: £59/month for Essential or £99/month for Professional in any volume band. Founding member prices are held for 12 months from pilot end. List prices apply the following month.',
    outsidePilot:
      'Outside the pilot: prospective customers receive one free four-week shortage look-ahead, with no obligation to subscribe. This is distinct from the 90-day Professional pilot.',
  },
  groupLicences: [
    {
      branches: '5–9 branches',
      discountPercent: 10,
      band2ExampleAnnualGbp: 1251,
      band2ExampleFormatted: '£1,251',
    },
    {
      branches: '10–24 branches',
      discountPercent: 15,
      band2ExampleAnnualGbp: 1181.5,
      band2ExampleFormatted: '£1,181.50',
    },
    {
      branches: '25+ branches',
      discountPercent: 20,
      band2ExampleAnnualGbp: 1112,
      band2ExampleFormatted: '£1,112',
    },
  ],
  buyingGroupNote:
    'Members of a buying group with a ShortCast member pricing agreement receive 10% off list prices on monthly or annual billing. Where both discounts apply, use the larger one. Do not stack discounts.',
  icbRadar: [
    {
      pharmacies: 'Up to 150',
      annualGbp: 15000,
      deliverables: 'Live dashboard and quarterly briefing',
    },
    {
      pharmacies: '151–300',
      annualGbp: 25000,
      deliverables: 'Live dashboard and quarterly briefing',
    },
    {
      pharmacies: 'Above 300',
      annualGbp: 40000,
      deliverables: 'Live dashboard and monthly briefing',
    },
  ],
  icbThresholdNote:
    'Availability depends on sufficient contributors for every published aggregate. Reports contain no patient data or information identifying an individual pharmacy.',
  dataAndIntegration: [
    {
      licence: 'Regional Patient-Anchored Demand Index',
      price: '£20,000 per subscriber/year',
      scope: 'One NHS region',
    },
    {
      licence: 'England Patient-Anchored Demand Index',
      price: '£60,000 per subscriber/year',
      scope: 'All regions with coverage',
    },
    {
      licence: 'PMR integration licence',
      price: '£15 per active pharmacy/month',
      scope:
        'Paid by the PMR vendor under an annual contract. A pharmacy receiving features through that licence does not also pay a direct subscription for those same features.',
    },
  ],
  zeroChargeNote:
    'Patients, GP practices and care homes pay nothing. GP use of Switch Inbox, patient messages and network participation carry no separate usage charge.',
  billingDetails: {
    terms: [
      'Monthly subscriptions are collected by Direct Debit in advance, with no minimum term and 30 days’ written notice to end.',
      'Annual subscriptions and group licences are prepaid for twelve months and renew on the anniversary unless notice is given 30 days beforehand.',
      'ICB subscriptions and data licences are invoiced annually in advance, payable within 30 days.',
      'The agreed sign-up price is fixed for twelve months, with at least 60 days’ notice of a change.',
      'Data export and account closure carry no charge.',
    ],
    practicalExample:
      'A pharmacy averaging 9,000 items a month falls into Professional Band 2. Its first year costs £1,818 on monthly billing or £1,540 with annual prepayment, including the standard £150 onboarding fee and excluding VAT.',
  },
} as const

export function getProfessionalBand(monthlyItems: number): PharmacyPlanRow {
  if (monthlyItems <= 6000) {
    return PRICING_DATA.pharmacyPlans[1]
  }
  if (monthlyItems <= 12000) {
    return PRICING_DATA.pharmacyPlans[2]
  }
  return PRICING_DATA.pharmacyPlans[3]
}

export function formatGbp(amount: number): string {
  return Number.isInteger(amount)
    ? `£${amount.toLocaleString('en-GB')}`
    : `£${amount.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}
