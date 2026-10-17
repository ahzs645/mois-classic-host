export const TB2017_CHART='900249'
export const TB2017_FIXTURES=['cih-tb2017-letter-1','cih-tb2017-letter-2','cih-tb2017-no-active-captured'] as const
export const TB2017_DUE_LETTERS=['Client TST #1 Due','Client TST #2 Due','No Active TB'] as const
export const TB2017_NO_ACTIVE_HEADER='CLIENT NOTIFICATION: NO EVIDENCE ACTIVE TB'
export const TB2017_NO_ACTIVE_TEXT="The above named person was screened for tuberculosis on {DATE} and there is no evidence of active TB. There are no restrictions regarding this individual's involvement in community activities including work or school."
export type Tb2017DueTitle=typeof TB2017_DUE_LETTERS[number]
export const TB2017_ELIGIBILITY=[
 'Supplied fictional clinician documentation: named contact to a confirmed TB case; first phone contact attempted; clinician directs the second contact attempt using Client TST #1 Due.',
 'Supplied fictional clinician documentation: named contact to a TB case, initial TST documented negative, did not return for the second follow-up test; clinician directs Client TST #2 Due.',
 'Supplied fictional qualified clinician has completed review and expressly documents no evidence of active TB with no restrictions on community activities, work or school; screening date2026.09.17. The clinician directs the historical captured letter, not a new assessment.'
] as const
