/** Exact quick-sheet labels, independently dated from the current service master. */
export const TOPS_CHART='900239'
export const TOPS_FIXTURES={'cih-tops-lifecycle-source':'lifecycle','cih-tops-refusal-source':'refusal','cih-tops-transfer-source':'transfer','cih-tops-avoided-source':'avoided','cih-tops-capture-source':'capture','cih-tops-referral-source':'referral','cih-tops-reports-source':'reports'} as const
export type TopsKind=typeof TOPS_FIXTURES[keyof typeof TOPS_FIXTURES]
export const TOPS_ROLE='TOPS PRG'
export const TOPS_NOTE='SUPPLIED FICTIONAL TOPS CONTACT: completed administrative documentation only; no clinical assessment or eligibility decision.'
export const TOPS_REASON='SUPPLIED TOPS CONTACT'
export const TOPS_REFERRAL='SUPPLIED TOPS COMMUNITY REFERRAL'
export const TOPS_RECIPIENT='PCIPT 1 PRG'
