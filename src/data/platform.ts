export interface PlatformModule {
  name: string
  description: string
}

export interface PlatformStage {
  id: string
  stage: 'Sense' | 'Predict' | 'Decide' | 'Act' | 'Prove'
  question: string
  summary: string
  modules: PlatformModule[]
}

export const PLATFORM_STAGES: PlatformStage[] = [
  {
    id: 'sense',
    stage: 'Sense',
    question: 'Which supplies are coming due?',
    summary:
      'Brings together upcoming patient supply dates and anonymised product-level wholesaler order signals before shortages hit the counter.',
    modules: [
      {
        name: 'Forward Demand Twin',
        description:
          'Builds a rolling 28–56-day view of expected supplies using repeat dispensing dates, managed repeat cycles, nominated electronic prescriptions, monitored dosage system (MDS) cycles and care-home rounds. It estimates remaining supply using dates, quantities and dose information.',
      },
      {
        name: 'Sentinel Network 2.0',
        description:
          'Uses consenting pharmacies’ product-level wholesaler order failures and quota signals. Its filter distinguishes patterns of unavailability from duplicate orders and quota noise. Network events contain product, pack, wholesaler, region and time. Patient-identifiable information stays within the pharmacy’s own tenancy. Regional reporting requires a minimum number of contributors.',
      },
    ],
  },
  {
    id: 'predict',
    stage: 'Predict',
    question: 'Which product shortages could affect those supplies?',
    summary:
      'Evaluates which lines are under sustained pressure and provides an estimated recovery window with supporting evidence.',
    modules: [
      {
        name: 'Shortage Exposure Signal',
        description:
          'Combines the age of shortage notices, concession history, recent network order failures and the availability of alternative strengths or formulations. The pharmacist can inspect the evidence behind the score.',
      },
      {
        name: 'Recovery Horizon Forecaster',
        description:
          'Estimates a recovery window and indicates confidence. This is presented as an estimate to support planning.',
      },
    ],
  },
  {
    id: 'decide',
    stage: 'Decide',
    question: 'Which cases need attention first?',
    summary:
      'Prioritises exposed cases by clinical urgency and prepares lawful, evidence-linked options for professional review.',
    modules: [
      {
        name: 'Harm-Weighted Continuity Queue',
        description:
          'Prioritises cases using medicine criticality, patient vulnerability and urgency. The pharmacist can inspect and adjust the weighting.',
      },
      {
        name: 'Bridge-or-Switch Decision Engine',
        description:
          'Compares remaining supply with the estimated recovery window. It prepares a possible bridge for a named patient or a proposed switch for professional review.',
      },
      {
        name: 'Dose-Equivalence Composer & Do-Not-Substitute Guard',
        description:
          'Prepares evidence-linked options using obtainable strengths, formulations or quantities. The Do-Not-Substitute Guard blocks unsuitable proposals and directs restricted cases towards same-product sourcing or prescriber review.',
      },
      {
        name: 'Lawful Route Engine',
        description:
          'Identifies routes applicable to the case under the rules in force as a maintained product capability. It does not publish treatment instructions or present proposed legal changes as permissions already in force.',
      },
    ],
  },
  {
    id: 'act',
    stage: 'Act',
    question: 'What can the team prepare?',
    summary:
      'Turns reviewed decisions into structured prescriber packs, named-patient orders, local collection coordination and patient updates.',
    modules: [
      {
        name: 'Prescriber Switch Packs & Switch Inbox',
        description:
          'Prescriber Switch Packs group prepared requests by GP practice. The Switch Inbox lets the practice accept, amend or decline a request and records its reply.',
      },
      {
        name: 'Named-Patient Buffer Orders',
        description:
          'Limited to the next supply of exposed patients, within wholesaler quotas and a hard cap.',
      },
      {
        name: 'Continuity Mesh',
        description:
          'Lets opt-in pharmacies indicate that they can supply a line that week. With the patient’s agreement, the pharmacist can coordinate collection elsewhere. Stock quantities are private and no stock transfer between pharmacies is implied.',
      },
      {
        name: 'Patient Continuity Messenger',
        description:
          'Prepares consent-based, plain-language messages for pharmacist approval, including community-language versions where appropriate.',
      },
      {
        name: 'Care Home and MDS Shield',
        description:
          'Checks exposure 14 days before tray assembly and identifies residents whose cycles may be affected.',
      },
      {
        name: 'ShortCast Assist',
        description:
          'Drafts switch-pack narratives, patient letters and guidance summaries from approved sources. It cites its sources and leaves decisions and sending to the pharmacist.',
      },
    ],
  },
  {
    id: 'prove',
    stage: 'Prove',
    question: 'What happened and what was the financial impact?',
    summary:
      'Tracks planned cases, margin exposure and anonymised local demand patterns as measures for evaluation.',
    modules: [
      {
        name: 'Concession and Margin Shield',
        description:
          'Estimates reimbursement exposure, assembles invoice evidence for the pharmacy to submit and tracks concession outcomes.',
      },
      {
        name: 'Impact and Evidence Dashboard',
        description:
          'Designed to track patients planned for in advance, owings avoided (where an owing is an item still owed to a patient), sourcing time and lines recovered. These outcomes are structured as measures for evaluation.',
      },
      {
        name: 'ICB Supply Pressure Radar & Patient-Anchored Demand Index',
        description:
          'ICB Supply Pressure Radar provides anonymised local supply-pressure reporting once contributor thresholds are met. The Patient-Anchored Demand Index provides aggregate, product-level forward demand to licensed wholesalers and manufacturers.',
      },
    ],
  },
]
