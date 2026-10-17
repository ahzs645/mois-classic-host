/** Source273057318 IN PROCESS supplies administrative advice/discussion and
 * renewal methods only. Every medication/decision below is an independent
 * fictional qualified-clinician documentary fact, not clinical policy. */
export type HarbourRefillKind='ordinary-advice'|'triplicate-discussion'|'authorized-renewal'
export const HARBOUR_REFILL_FIXTURES:Record<string,HarbourRefillKind>=Object.fromEntries(['ordinary-advice','triplicate-discussion','authorized-renewal'].map(kind=>['cih-harbour-refill-'+kind+'-source',kind as HarbourRefillKind]))
export const HARBOUR_REFILL_DATE='2026.09.18'
export const HARBOUR_REFILL_PROVIDER='SHEWCHUK, LEAH'
export const HARBOUR_REFILL_LTM='provided-harbour-ordinary-ltm'
export const HARBOUR_REFILL_PEER='provided-harbour-ended-ltm'
export const HARBOUR_REFILL_PRIOR_RX='provided-harbour-prior-rx'
/** Independently present in existing native drugRows. Not a Harbour code. */
export const HARBOUR_REFILL_DRUG={cdic:'02247162',generic:'ROSUVASTATIN (ROSUVASTATIN CALCIUM) 10MG TABLET',atc:'C10AA07'}
export const HARBOUR_REFILL_DOSE='1 TAB ORAL DAILY'
export const HARBOUR_REFILL_AMOUNT='30 TABLETS'
export const HARBOUR_REFILL_TASK='Triplicate prescription — physician discussion required'
export const HARBOUR_REFILL_TASK_DETAIL='Supplied fictional administrative request: discuss the client’s triplicate-prescription appointment/refill request with SHEWCHUK, LEAH before any decision. Same chart900260/Encounter500001. Medication identity, dose, clinical decision, triplicate paper and renewal authority for that request are NOT supplied. This local Task records the request only; no call, prescription, fax, dispensing or approval is performed.'
export const harbourRefillReason=(kind:HarbourRefillKind)=>'PROVIDED HARBOUR '+kind.toUpperCase()+' CONTACT'
export const harbourRefillNote=(kind:HarbourRefillKind)=>kind==='ordinary-advice'?'Supplied fictional client-contact fact: the client was advised that they can connect with their pharmacy about a refill until the next appointment. No pharmacy contact, interim prescription, clinical eligibility or actual medication supply is inferred. This neutral note records only the explicitly given administrative conversation.':kind==='triplicate-discussion'?'Supplied fictional request concerns a prescription requiring triplicate. A local Task asks the named physician to discuss the request. Medication identity, treatment, dose and renewal approval for this request are unprovided; all existing medication records remain unchanged. No actual call or controlled prescription is made.':'The explicitly authorized fictional physician review is already supplied for the existing ordinary ROSUVASTATIN10MG documentary LTM. The clinician gives unchanged1 TAB ORAL DAILY and30 TABLETS for this local renewal. This neutral note records the supplied review, not a new clinical decision or a prescription to be dispensed. No triplicate/controlled authority, medical assessment or external pharmacy delivery is inferred.'
export const HARBOUR_REFILL_PATHS=['harbourRefillSameEncounter','harbourRefillActualNoteSaved','harbourRefillPhysicianDiscussionTask','harbourRefillActualRenewalSaved','harbourRefillOriginalMedsRetained','harbourRefillOriginalTasksRetained','harbourRefillNoExternalOutput','harbourRefillNoClaimCreated','harbourRefillComplete']
