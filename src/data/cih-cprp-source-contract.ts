/** Canonical page only.24806916 and24806903 are original attachment IDs. */
export const CPRP_SOURCE_PAGE='24806890'
export const CPRP_SOURCE_ARTIFACT='24806916'
export const CPRP_CHART='900233'
export const CPRP_PROVIDER='CPRP PHYSIO PRG'
export const CPRP_REFERRER='TRAINING EXTERNAL REFERRER'
export const CPRP_DATE='2026.09.18'
export const CPRP_ORDER_DATE='2026.09.17'
export const CPRP_FILE='CPRP-REFERRAL-TRAINING.pdf'
export const CPRP_DESCRIPTION='CARDIAC REHABILITATION'
export const CPRP_OFFICE_NOTE='Provided fictional administrative contact: responsible staff supplied the Cardiac Rehabilitation referral, WAITLISTED disposition and appointment request. No actual contact or clinical assessment is claimed.'
export const CPRP_NOTE='Provided fictional Cardiac Rehabilitation administrative documentation only. Clinical assessment, measured values and treatment instructions were not supplied.'
export const CPRP_FIXTURES={'cih-cprp-source':'referral','cih-cprp-active':'active','cih-cprp-discharge':'discharge','cih-cprp-reports':'reports'} as const
export type CprpSourceKind=typeof CPRP_FIXTURES[keyof typeof CPRP_FIXTURES]
