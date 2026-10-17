/** Archived119538088 source labels. Unknown clinical findings and vendor identifiers stay blank. */
export const WELLNESS_CHART='900226'
export const WELLNESS_SOURCE='119538088'
export const WELLNESS_TEAM='NORTHERN HEALTH VIRTUAL CLINIC 1 NHA'
export const WELLNESS_PROVIDER='NHVC 1 NURSE CAS NHA'
export const WELLNESS_RESOURCE='VC1NHA'
export const WELLNESS_LOCATIONS=['URGENT VIRUTAL CLINIC NHA','URGENT VIRTUAL SUBSTANCE USE CLINIC NHA'] as const
export const WELLNESS_EPISODE={code:'MHSU01',description:'INTAKE/SCREENING/WALK-IN AND/OR BRIEF INTERVENTION'} as const
export const WELLNESS_EVENT={code:'ACT148',description:'WELLNESS CHECK'} as const
export const WELLNESS_ISSUE={code:'410424005',term:'WELLNESS SURVEILLANCE'} as const
export const WELLNESS_ORDER='wellness-source-referral-1'
export const WELLNESS_NOTE='Supplied completed fictional wellness administrative contact on2026.09.18. The responsible qualified clinician provided the contact outcome, service phase and coding facts. No alcohol-use answer, withdrawal score, suicide-risk finding, clinical judgment or care recommendation is supplied or inferred in this training record.'
export const WELLNESS_COMPLETION_REASON='SERVICE NO LONGER REQUIRED'
export const WELLNESS_COMPLETION_COMMENT='Provided fictional qualified clinician confirms this administrative service episode is complete and no further follow-up is required. No clinical decision is made by the learner.'
export const WELLNESS_FIXTURES={'cih-wellness-paper-bindings':'followup','cih-wellness-source':'order','cih-wellness-initial':'initial','cih-wellness-one-time':'one-time','cih-wellness-followup':'followup','cih-wellness-discharge':'discharge','cih-wellness-booking':'booking'} as const
export type WellnessCase=typeof WELLNESS_FIXTURES[keyof typeof WELLNESS_FIXTURES]
