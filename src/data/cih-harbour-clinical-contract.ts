export const HARBOUR_CLINICAL_FIXTURE='cih-harbour-visit-vitals-source'
export const HARBOUR_CLINICAL_DATE='2026.09.18'
export const HARBOUR_CLINICAL_ENCOUNTER='500001'
export const HARBOUR_CLINICAL_PROVIDER='TRAINING HARBOUR PHYSICIAN'
export const HARBOUR_CLINICAL_REASON='PROVIDED HARBOUR CHECK-IN DOCUMENTATION'
export const HARBOUR_CLINICAL_ROOM='ROOM 2'
export const HARBOUR_CLINICAL_NOTE='Provided completed Harbour contact at09:00–09:10. The clinician supplies the recorded check-in observations separately. Clinical findings, assessment, diagnosis, treatment and followup not supplied remain unknown. Administrative training documentation only.'
/** The Harbour body names these observations, but gives no numeric codes or
 * findings. Codes/units are independently verified existing native dictionary
 * choices; every value/date/flag below is an explicit fictional clinician fact. */
export const HARBOUR_CLINICAL_VALUES=[
 {code:'1950',name:'BLOOD PRESSURE (SYSTOLIC/DIASTOLIC)',value:'120/80',units:'mm Hg'},
 {code:'1948',name:'HEIGHT',value:'170',units:'Cms'},
 {code:'22732',name:'WEIGHT',value:'65',units:'kg'},
 {code:'21881',name:'VISUAL ACUITY (LEFT EYE)',value:'20/20',units:''},
 {code:'21877',name:'VISUAL ACUITY (RIGHT EYE)',value:'20/20',units:''},
] as const
export const HARBOUR_CLINICAL_PATHS=['harbourVisitOriginalBookingRetained','harbourVisitASSequenceSaved','harbourVisitRoomSaved','harbourVisitTimesSaved','harbourVisitNoteSaved','harbourVisitVitalsSaved','harbourVisitPeersRetained','harbourVisitClinicalComplete']
