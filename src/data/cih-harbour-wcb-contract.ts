/** Source273057318 IN PROCESS names Form8 first and Form11 followup; it
 * supplies no clinical questionnaire payload or official form template. */
export type HarbourWcbKind='first-known'|'first-unknown'|'followup'
export const HARBOUR_WCB_FIXTURES:Record<string,HarbourWcbKind>={'cih-harbour-wcb-first-known-source':'first-known','cih-harbour-wcb-first-unknown-source':'first-unknown','cih-harbour-wcb-followup-source':'followup'}
export const HARBOUR_WCB_DATE='2026.09.18'
export const HARBOUR_WCB_DOI='2026.09.01'
export const HARBOUR_WCB_PROVIDER='BEARDWOOD, WALTER'
export const HARBOUR_WCB_NUMBER='TRAINING-WCB-260-NOT-VALID'
export const HARBOUR_WCB_COMPANY='PROVIDED TRAINING EMPLOYER'
export const HARBOUR_WCB_ADDRESS='1 TRAINING WAY'
export const HARBOUR_WCB_CITY='TRAINING CITY'
export const HARBOUR_WCB_POSTAL='TRAINING-POSTAL'
export const HARBOUR_WCB_PHONE='250-555-0101'
export const HARBOUR_WCB_PATHS=['harbourWcbActualClaimSaved','harbourWcbAssignedDoctorSaved','harbourWcbCorrectFormSaved','harbourWcbSameClaimHeader','harbourWcbUnknownClinicalFieldsBlank','harbourWcbPriorRecordsRetained','harbourWcbComplete']
