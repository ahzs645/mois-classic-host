/** All source provenance joins canonical24806890. These numeric artifact
 * identities are attachment IDs, never article/page identifiers. */
export const KIDNEY_SOURCE_PAGE='24806890'
export const KIDNEY_SOURCE_ARTIFACTS=['24806905','24806906','24806910'] as const
export const KIDNEY_CHART='900229'
export const KIDNEY_PROVIDER='RENAL VC PRG'
export const KIDNEY_PROVIDERS=['RENAL KCC PRG','RENAL PD NRS 1 PRG','RENAL PD NRS 2 PRG','RENAL TX PRG','RENAL VA PRG','RENAL VC PRG'] as const
export const KIDNEY_PROVIDER_SNIPPETS={REN11:'RENAL KCC PRG',REN12:'RENAL PD NRS 1 PRG',REN13:'RENAL PD NRS 2 PRG',REN14:'RENAL TX PRG',REN15:'RENAL VA PRG',REN16:'RENAL VC PRG'} as const
export const KIDNEY_VISIT_SNIPPETS={REN1:'Nurse only',REN2:'Physician Only',REN3:'Dietitian Only',REN4:'SW Only',REN5:'Pharmacist Only',REN6:'Orientation',REN7:'Clinic Visit',REN8:'CAPD Training',REN9:'CCPD Training',REN10:'RENAL REF PRG'} as const
export const KIDNEY_DATE='2026.09.18'
export const KIDNEY_ORDER='kidney-provided-referral-1'
export const KIDNEY_FILE='KIDNEY-REFERRAL-TRAINING.pdf'
export const KIDNEY_EXTERNAL_PROVIDER='TRAINING EXTERNAL PROVIDER'
export const KIDNEY_REFERRAL_NOTE='Provided fictional referral to Kidney Care. Requested clinic and waitlist disposition were supplied by the responsible clinician; no clinical indication, severity or eligibility decision is inferred.'
export const KIDNEY_OFFICE_NOTE='Fictional administrative contact: message left requesting the provided appointment confirmation. No actual call was placed.'
export const KIDNEY_FIXTURES={'cih-kidney-source':'referral','cih-kidney-scheduler':'scheduler','cih-kidney-discharge':'discharge','cih-kidney-reports':'reports','cih-kidney-internal-source':'internal'} as const
export type KidneySourceKind=typeof KIDNEY_FIXTURES[keyof typeof KIDNEY_FIXTURES]
