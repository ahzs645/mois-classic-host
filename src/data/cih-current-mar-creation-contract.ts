/**How-to32286290: all40 original exported image versions and full body reviewed.
 *Training labels, dates, product choices and completed administration facts are
 *independently supplied fictional documentary facts, never treatment advice. */
export const CURRENT_CREATION_CHART='900245'
export const CURRENT_CREATION_TELADOC_CHART='900256'
export const CURRENT_CREATION_TELADOC_FIXTURE='cih-teladoc256-onsite-mar'
export const CURRENT_CREATION_ENCOUNTER='500001'
export const CURRENT_CREATION_DATE='2026.09.18'
/**Given documentary clock/creation time, independent of the computer wall clock. */
export const CURRENT_CREATION_RECORD_TIME='2026.09.18 12:00'
export const CURRENT_CREATION_LOCATION='TRAINING DOCUMENTATION CLINIC'
export const CURRENT_CREATION_ORDERED_BY='TRAINING PRESCRIBER'
export const CURRENT_CREATION_GIVEN_BY='TRAINING DOCUMENTING NURSE'
export const CURRENT_CREATION_CONSENT_NOTE='The qualified fictional clinician supplies previously completed consent2026.09.17. This documentary record makes no consent or capacity decision.'
export const CURRENT_CREATION_PARENT_NOTE='First biological product documented for this supplied fictional case. Named legal guardian MORGAN TRAINING provided consent2026.09.17, as explicitly confirmed by the qualified clinician. No relationship, capacity or authority is inferred.'
export const CURRENT_CREATION_NOTE='Supplied fictional completed administration; no product, dose, eligibility, consent or care decision is made by this exercise.'
export const CURRENT_CREATION_PREP='Supplied preparation note: completed product/lot check documented by the fictional clinician.'
export const CURRENT_CREATION_PRIOR_NOTE='The qualified fictional clinician explicitly supplies that informed consent was obtained2026.09.17, before this encounter. Document the supplied fact only; this is not a consent assessment or authorization to administer.'
export const CURRENT_CREATION_ADACEL_GENERIC='TETANUS TOXOID 5LF DIPHTHERIA TOXOID 2LF INACTIVATED POLIOMYELITIS VACCINE (D.C.O.) TYPES 1, 2, 3'
export const CURRENT_CREATION_ADACEL_BRAND='ADACEL-POLIO'
export const CURRENT_CREATION_ADACEL_CODE='02352044'
export const CURRENT_CREATION_ADACEL_ATC='J07CA02'
export const CURRENT_CREATION_ORDINARY_GENERIC='ACETAMINOPHEN 500MG TABLET'
export const CURRENT_CREATION_ORDINARY_BRAND='TYLENOL EXTRA STRENGTH'
export const CURRENT_CREATION_ORDINARY_ATC='N02BE01'
export const CURRENT_CREATION_RISK_LITERAL='Liver disease — provided medical risk for biological administration'
export const CURRENT_CREATION_RISK_START='2026.09.17'
export const CURRENT_CREATION_RX_ID='TELADOC256-GIVEN-PRIOR-RX'
export const CURRENT_CREATION_RX_OFFICE='Supplied fictional prior prescription Office Note: TRAINING ON-SITE NURSE is instructed to document the already completed ADACEL-POLIO administration2026.09.18 at09:30,0.5ML intramuscular, left arm, given lot TRAINING-ADACEL-1. The original prior prescription and clinical plan are supplied completed facts; no new prescription or administration is performed here.'
export type CurrentCreationKind='administer'|'immunization'|'history'|'witness'|'self'
export type CurrentCreationScenario={key:string;kind:CurrentCreationKind;title:string;section:string;givenVisitCode:'I'|'O';route:'folder'|'encounter';lot?:string;highRisk?:boolean;guardian?:boolean;duplicate?:boolean;expired?:boolean;missingProduct?:boolean}
export const CURRENT_CREATION_CASES:CurrentCreationScenario[]=[
 {key:'administer',kind:'administer',title:'Create a linked medication record with actual coded selection',section:'How to Create',givenVisitCode:'O',route:'folder'},
 {key:'history',kind:'history',title:'Retain supplied medication history order/date/accuracy and unknown fields',section:'How to Create',givenVisitCode:'I',route:'folder'},
 {key:'witness',kind:'witness',title:'Retain witnessed defaults and locked action',section:'How to Create',givenVisitCode:'O',route:'folder'},
 {key:'self',kind:'self',title:'Retain self-administered Patient default',section:'How to Create',givenVisitCode:'O',route:'folder'},
 {key:'immunization',kind:'immunization',title:'Create from the actual provided inventory lot',section:'How to Create',givenVisitCode:'I',route:'folder',lot:'TRAINING-ADACEL-1'},
 {key:'cold-chain',kind:'immunization',title:'Select the supplied regular lot with appended cold-chain suffix',section:'How to Create',givenVisitCode:'I',route:'folder',lot:'TRAINING-ADACEL-1-CC07'},
 {key:'expired-history',kind:'immunization',title:'Search the provided expired lot for an already completed past administration',section:'How to Create',givenVisitCode:'I',route:'folder',lot:'TRAINING-ADACEL-OLD',expired:true},
 {key:'duplicate',kind:'administer',title:'Save two distinct entries and retain actual duplicate fields',section:'How to Create',givenVisitCode:'O',route:'folder',duplicate:true},
 {key:'encounter-medication',kind:'administer',title:'Use the actual Encounter Action for a linked medication record',section:'Creating in the Encounter Window',givenVisitCode:'O',route:'encounter'},
 {key:'encounter-immunization',kind:'immunization',title:'Use the actual Encounter Action and given inventory lot',section:'Creating in the Encounter Window',givenVisitCode:'I',route:'encounter',lot:'TRAINING-ADACEL-1'},
 {key:'risk-consent',kind:'immunization',title:'Retain supplied HighRisk, actual guide-specific risk and prior guardian consent note',section:'How to Create',givenVisitCode:'I',route:'folder',lot:'TRAINING-ADACEL-1',highRisk:true,guardian:true},
 {key:'missing-product',kind:'immunization',title:'Retain a local ITS draft when the supplied product is absent',section:'How to Create',givenVisitCode:'I',route:'folder',missingProduct:true}
]
export const currentCreationFixture=(scenario:CurrentCreationScenario)=>'cih-current-mar-create-'+scenario.key
/** The first five native New procedures form the separate initial pack; additional functional compositions use their own lessons. */
export const CURRENT_CREATION_READY_CASES=CURRENT_CREATION_CASES.slice(0,5)
export const CURRENT_CREATION_FIXTURES=CURRENT_CREATION_CASES.map(currentCreationFixture)
export const CURRENT_CREATION_PATHS=['cihCurrentMarCreationSaved','cihCurrentMarCreationCount','cihCurrentMarCreationLinked','cihCurrentMarCreationCodedSelection','cihCurrentMarCreationOrderFields','cihCurrentMarCreationDuplicateRetained','cihCurrentMarCreationRiskSaved','cihCurrentMarCreationPriorConsent','cihCurrentMarCreationMissingProductDraft','cihTeladoc256PriorRxReviewed','cihTeladoc256PriorRxRetained','cihTeladoc256OnsiteMarSaved'] as const

export const currentCreationPriorNote=(scenario:CurrentCreationScenario)=>scenario.expired?CURRENT_CREATION_PRIOR_NOTE.replaceAll('2026.09.17','2026.08.31'):CURRENT_CREATION_PRIOR_NOTE
export const currentCreationConsentNote=(scenario:CurrentCreationScenario)=>scenario.expired?CURRENT_CREATION_CONSENT_NOTE.replaceAll('2026.09.17','2026.08.31'):scenario.guardian?CURRENT_CREATION_PARENT_NOTE:CURRENT_CREATION_CONSENT_NOTE
