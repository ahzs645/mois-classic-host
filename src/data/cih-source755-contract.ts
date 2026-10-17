import type{Patient}from'./patients'
/** Archived March2015/revisedJanuary2016 document70452755, isolated from current vaccine policy. */
export const SOURCE755_CASES={
 'cih-source755-prior-consent':{chart:'900312',kind:'prior-consent'},
 'cih-source755-invalid-same':{chart:'900313',kind:'invalid-same'},
 'cih-source755-invalid-later':{chart:'900314',kind:'invalid-later'},
 'cih-source755-risk-end':{chart:'900315',kind:'risk-end'},
}as const
export type Source755Kind=typeof SOURCE755_CASES[keyof typeof SOURCE755_CASES]['kind']
export const SOURCE755_PATIENTS=Object.fromEntries(Object.entries(SOURCE755_CASES).map(([fixture,c])=>[fixture,{chart:c.chart,status:'A',first:c.kind==='prior-consent'?'ARCHIVED CONSENT':'ARCHIVED DOCUMENTARY',middle:'',last:'TRAINING',dob:c.kind==='prior-consent'?'2013.01.01':c.kind==='risk-end'?'1988.03.14':'2012.01.12',gender:'F',reminders:[]}]))as Record<string,Patient>
export const SOURCE755_PROVENANCE='DOCX70452755 March2015/revisedJanuary2016; captured agent literal, canonical product/code system unverified; local documentary lookup only'
export const SOURCE755_PRIOR_NOTE='Consent given by TRAINING MOTHER, mother, via telephone for the Men C, Pneumo C13, VZ, MMR and Seasonal Influenza series. Supplied appointment Friday February7,2014. This is an independently supplied transcription of an already completed prior-consent record; no new consent decision.'
export const SOURCE755_CONSENT_NOTE='Consent for series previously obtained, see progress notes.'
export const SOURCE755_INVALID_NOTE='Needle came apart from syringe only fractional dose give. Invalid dose vaccine repeated.'
export const SOURCE755_REPEAT_NOTE='Independently supplied completed full-repeat documentary record. Clinician supplies this product, date/time and Series1; no validity, dose, timing or repeat decision is made here.'
/** Body supplies RF prefix but no RF tuple. This opaque local key is never a vendor/code-system equivalence. */
export const SOURCE755_RISK={code:'RF-TRAINING-755',term:'HOUSEHOLD CONTACT OF HEP B',system:'',start:'2016.01.04',end:'2016.01.05',note:'Independently supplied historical documentary risk and closure. RF-TRAINING-755 is an opaque local training lookup key; original RF code system/code-label tuple unprovided. Not numeric1018,7653 or newer190905008.'}
export const SOURCE755_PATHS=['source755PriorNoteSaved','source755MarSaved','source755PriorCompositionSaved','source755InvalidSaved','source755RepeatSaved','source755InvalidCompositionSaved','source755OriginalEncounterRetained','source755FutureEncounterRetained','source755RiskSaved','source755RiskEnded','source755RiskSummaryAbsent','source755RiskPeerRetained','source755ExternalDelivered','source755CanonicalProductVerified']as const
