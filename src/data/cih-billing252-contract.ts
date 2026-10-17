/** Exact RN/NP source editions; all values below are fictional supplied exercise facts. */
export const BILLING252_CHART = '900252'
export const BILLING252_ENCOUNTER = '500001'
export const BILLING252_DATE = '2026.09.18'
export const BILLING252_FIXTURES = {
  'cih-billing252-rn-education': 'rn-education',
  'cih-billing252-rn-no-msp': 'rn-no-msp',
  'cih-billing252-np-contract': 'np-contract',
  'cih-billing252-np-attachment': 'np-attachment',
} as const
export type Billing252Kind = typeof BILLING252_FIXTURES[keyof typeof BILLING252_FIXTURES]
export const BILLING252_CASES: Record<Billing252Kind, {
  issue: string; fee: string; units: string; reason: string; room: string; payor: string;
  seen: string; discharge: string; duration: string; sources: string[];
}> = {
  'rn-education': { issue: '250', fee: '38144', units: '1.00', reason: 'SUPPLIED COMPLETED INDIVIDUAL EDUCATION', room: '', payor: 'MSP', seen: '09:00', discharge: '09:25', duration: '25', sources: ['239403514'] },
  'rn-no-msp': { issue: '250', fee: '38144', units: '1.00', reason: 'SUPPLIED COMPLETED INDIVIDUAL EDUCATION — NO MSP', room: 'NO MSP', payor: 'Patient', seen: '09:00', discharge: '09:25', duration: '25', sources: ['239403514'] },
  'np-contract': { issue: '780', fee: '97572', units: '4.00', reason: 'SUPPLIED COMPLETED CONTRACT CONTACT', room: '', payor: 'MSP', seen: '09:00', discharge: '09:20', duration: '20', sources: ['239404745'] },
  'np-attachment': { issue: 'L23', fee: '98990', units: '1.00', reason: 'SUPPLIED ONE-TIME PATIENT ATTACHMENT AUTHORIZATION', room: '', payor: 'MSP', seen: '09:00', discharge: '09:15', duration: '15', sources: ['239404745'] },
}
export const BILLING252_NOTE = 'Supplied completed fictional clinician documentation. Only the supplied administrative times, Health Issue, service and units are entered. No assessment, eligibility, current fee rate or external submission is performed.'

export const BILLING252_PATHS=["billing252NpSelfReferralSaved","billing252NpTitleOnlyDraftSaved","billing252NarrativeSaved","billing252MetadataSaved", "billing252LocalClaimRetained", "billing252SourceClaimCount", "billing252NoMspDocumentedWithoutClaim", "billing252AttachmentOnce", "billing252RateUnprovided", "billing252ExternalTransmission", "billing252Error"] as const

export const BILLING252_PROVIDED_NARRATIVE='SUPPLIED COMPLETED DOCUMENTATION — billing training only; no clinical assessment is performed by this exercise.'
