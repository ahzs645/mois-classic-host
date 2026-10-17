/** Pure source83264918v13 / retained 2023 screenshots. Never a production-code crosswalk. */
export const MHA2023_FIXTURE='cih-mha2023-captured-metadata'
export const MHA2023_CONTROL_FIXTURE='cih-mha2023-captured-control'
export const MHA2023_CHART='900340'
export const MHA2023_CONTROL_CHART='900341'
export const MHA2023_START='2023.11.03'
export const MHA2023_SAME_DAY='2023.11.10'
/** Independently supplied fictional documentary fact, not an inferred legal expiry. */
export const MHA2023_REVOKED_END='2023.11.10'
export const MHA2023_REVOKED_DETAIL='Supplied fictional completed-document packet: Section 37 status REVOKED effective 2023.11.10. See attached plan. No legal decision is made in this exercise.'
/** Internal source-local keys only; source supplies captions, not numeric vendor identifiers. */
export const MHA2023_TERMS=[
 {code:'SOURCE83264918-2023-FORM13',description:'MHA - FORM 13 - NOTIFICATION TO INVOLUNTARY PATIENT OF RIGHTS',form:'13',start:MHA2023_START,end:'',detail:'See attached form',show:true},
 {code:'SOURCE83264918-2023-FORM16',description:'MHA - FORM 16 - NOTIFICATION NEAR RELATIVE OF ADMISSION',form:'16',start:MHA2023_SAME_DAY,end:MHA2023_SAME_DAY,detail:'See attached form',show:true},
 {code:'SOURCE83264918-2023-FORM20',description:'MHA - FORM 20 - LEAVE AUTHORIZATION',form:'20',start:MHA2023_START,end:'',detail:'See attached form',show:true},
 {code:'SOURCE83264918-2023-SECTION37',description:'MHA - SECTION 37 - CARE PLAN',form:'section-37',start:MHA2023_START,end:'',detail:'See attached plan',show:false},
] as const
export const MHA2023_PATHS=['mha2023Form13Saved','mha2023Form16Saved','mha2023Form20Saved','mha2023Section37InitialSaved','mha2023Section37RevokedSaved','mha2023Section37SameIdRetained','mha2023Section37InitialHistoryRetained','mha2023ExternalSent','mha2023LegalDecisionMade'] as const
