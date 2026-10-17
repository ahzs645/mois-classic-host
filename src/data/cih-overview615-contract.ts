export const OVERVIEW615_FIXTURES={'cih-overview615-cmois':'cmois','cih-overview615-other':'other','cih-overview615-self':'self'} as const
export type Overview615Kind=typeof OVERVIEW615_FIXTURES[keyof typeof OVERVIEW615_FIXTURES]
export const OVERVIEW615_CHART='900282',OVERVIEW615_ENCOUNTER='500001',OVERVIEW615_ORIGINAL='overview615-original-request'
export const OVERVIEW615_NHVC='NORTHERN HEALTH VIRTUAL CLINIC 1 NHA',OVERVIEW615_TEAM='PCIPT 1 DAW',OVERVIEW615_ACTOR='TRAINING CLINICIAN'
export const OVERVIEW615_DESCRIPTION='PROVIDED ADMINISTRATIVE CONTINUITY REQUEST — NO CLINICAL FINDINGS'
export const OVERVIEW615_OUTGOING='PROVIDED COMMUNITY CONTINUITY SERVICE — UNCODED'
export const OVERVIEW615_NOTE='Supplied fictional qualified-clinician administrative contact. Assessment findings and clinical documentation are unprovided. Prepare only a local incomplete continuity draft; no referral indication, treatment, urgency, clinical approval or transport is inferred.'
export const OVERVIEW615_NOTE_KEY='overview615-provided-administrative-note'
export const OVERVIEW615_TEMPLATE={cmois:'OVERVIEW FLOW CONSULT — INCOMPLETE LOCAL TRAINING DRAFT',other:'OVERVIEW FLOW REFERRAL — INCOMPLETE LOCAL TRAINING DRAFT',self:'OVERVIEW FLOW REFERRAL — INCOMPLETE LOCAL TRAINING DRAFT'} as const
export const OVERVIEW615_SCOPE='Source111707615 actual diagram; local documentary draft only. The approved clinical consultation/referral body is unprovided. No FAX/CDX/Internal transmission, receipt, signature or completed assessment is asserted.'
export const OVERVIEW615_PATHS=['overview615OriginalRequestSaved','overview615OutgoingRequestSaved','overview615LocalDocumentSaved','overview615OriginalContextRetained','overview615NoDuplicateOriginal','overview615NativeHistorySaved','overview615FlowComplete','overview615ExternalDelivered','overview615ClinicalAssessmentCompleted'] as const
