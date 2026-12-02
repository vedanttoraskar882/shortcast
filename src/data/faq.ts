import { PRICING_DATA, formatGbp } from './pricing'

export interface FaqItem {
  id: string
  question: string
  answer: string
}

const essential = PRICING_DATA.pharmacyPlans[0]
const band1 = PRICING_DATA.pharmacyPlans[1]
const band2 = PRICING_DATA.pharmacyPlans[2]
const band3 = PRICING_DATA.pharmacyPlans[3]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who-is-it-for',
    question: 'Who is ShortCast designed for?',
    answer:
      'The initial focus is independent community pharmacies and small pharmacy groups in England. The plan also serves larger groups, buying groups, Integrated Care Boards (ICBs), wholesalers, manufacturers and PMR vendors through distinct licences. GP practices, patients and care homes participate in relevant workflows without paying a subscription.',
  },
  {
    id: 'pmr-and-wholesalers',
    question: 'How does it work alongside our existing PMR and wholesaler accounts?',
    answer:
      'Overnight, the planned service reads upcoming dispensing work through existing PMR reporting or exports, with a lightweight connector where needed, and combines this with shortage notices, concession history and product-level wholesaler order signals. It is designed to sit alongside your existing PMR and ordering workflow rather than replacing them.',
  },
  {
    id: 'demand-view-vs-lookahead',
    question: 'What is the difference between the 28–56-day demand view and the free four-week look-ahead?',
    answer:
      'Forward Demand Twin is an ongoing module inside a ShortCast subscription that maintains a rolling 28–56-day view of expected supplies. Outside the 90-day West London pilot, prospective customers can request one free four-week shortage look-ahead with no obligation to subscribe.',
  },
  {
    id: 'who-approves',
    question: 'Who approves proposed switches and patient messages?',
    answer:
      'The pharmacist reviews and approves every clinical and operational step. Proposed switches are prepared for professional review and GP practice response via Switch Inbox, and Patient Continuity Messenger and ShortCast Assist leave all decisions and sending to the pharmacist.',
  },
  {
    id: 'sentinel-network-data',
    question: 'What information is shared with the Sentinel Network?',
    answer:
      'Sentinel Network 2.0 uses consenting pharmacies’ product-level wholesaler order failures and quota signals. Network events contain only product, pack, wholesaler, region and time. Patient-identifiable information stays within the pharmacy’s own tenancy, and regional reporting requires a minimum number of contributors.',
  },
  {
    id: 'pricing-band-calculation',
    question: 'How is my Professional pricing band calculated?',
    answer: `Your Professional band is set from your average monthly dispensing volume over the preceding twelve months and reviewed on your subscription anniversary: ${band1.volumeLabel} items (${formatGbp(band1.monthlyGbp)}/month or ${formatGbp(band1.annualGbp)}/year), ${band2.volumeLabel} items (${formatGbp(band2.monthlyGbp)}/month or ${formatGbp(band2.annualGbp)}/year), or ${band3.volumeLabel} items (${formatGbp(band3.monthlyGbp)}/month or ${formatGbp(band3.annualGbp)}/year), all excluding ${PRICING_DATA.vatRatePercent}% VAT. Essential is ${formatGbp(essential.monthlyGbp)}/month (${formatGbp(essential.annualGbp)}/year) at any volume.`,
  },
  {
    id: 'west-london-pilot',
    question: 'What does the 90-day West London pilot include, and what happens afterwards?',
    answer: `The planned pilot cohort is ${PRICING_DATA.pilot.cohort}. It runs for ${PRICING_DATA.pilot.durationDays} days at Professional level, subscription free with the ${formatGbp(PRICING_DATA.onboarding.standardGbp)} onboarding fee waived. After the pilot, founding members can continue at ${formatGbp(PRICING_DATA.pilot.foundingEssentialMonthlyGbp)}/month for Essential or ${formatGbp(PRICING_DATA.pilot.foundingProfessionalMonthlyGbp)}/month for Professional in any volume band (excluding VAT), held for ${PRICING_DATA.pilot.foundingHoldMonths} months from pilot end before list prices apply the following month.`,
  },
  {
    id: 'gp-patients-care-homes',
    question: 'Do GP practices, patients or care homes pay?',
    answer:
      'No. Patients, GP practices and care homes pay nothing. GP use of Switch Inbox, patient messages and network participation carry no separate usage charge.',
  },
]
