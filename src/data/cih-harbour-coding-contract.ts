/** Source273057318 gives conditional coding requirements, not a diagnosis or
 * service code. Known independent native codes below are explicit clinician
 * case givens; no clinical reasoning or fee/eligibility decision is made. */
export type HarbourCodingKind='multi-service'|'mhsu-initial'|'mhsu-discharge'
export const HARBOUR_CODING_FIXTURES:Record<string,HarbourCodingKind>={'cih-harbour-coding-multi-service-source':'multi-service','cih-harbour-coding-mhsu-initial-source':'mhsu-initial','cih-harbour-coding-mhsu-discharge-source':'mhsu-discharge'}
export const HARBOUR_CODING_DATE='2026.09.18'
export const HARBOUR_CODING_PROVIDER='BEARDWOOD, WALTER'
/** Existing independent native Billing CLAIM_FEE_ROWS, not a Harbour code assignment. */
export const HARBOUR_CODING_SERVICES=['00100','00120'] as const
/** Existing independent Universal Search ICD-9 row ADJUST REACT-WITHDRAWAL. */
export const HARBOUR_CODING_DIAGNOSIS='30983'
export const harbourCodingReason=(kind:HarbourCodingKind)=>'PROVIDED HARBOUR '+kind.toUpperCase()+' CODING CONTACT'
export const harbourCodingNote=(kind:HarbourCodingKind)=>'Explicit fictional clinician-supplied '+kind+' coding facts recorded on this Encounter only. This is administrative transcription, not a new clinical assessment, inferred diagnosis, treatment, service eligibility or claim. Unknown clinical narrative and questionnaire contents remain unprovided.'
export const HARBOUR_CODING_PATHS=['harbourCodingSameEncounter','harbourCodingExactServiceFields','harbourCodingExactDiagnosisField','harbourCodingCompletedNote','harbourCodingNoGlobalConditionAdded','harbourCodingOriginalPeersRetained','harbourCodingNoClaimCreated','harbourCodingComplete']
