/** Exact20986916 Flow, independently supplied neutral administrative facts. */
export const MHSU266_CHART='900266',MHSU266_DATE='2026.09.18',MHSU266_PROVIDER='TECHNICAL SUPPORT',MHSU266_ENCOUNTER='500001',MHSU266_PRIOR='500000'
export const MHSU266_FIXTURES={'cih-mhsu-training-2017-accepted':'accepted','cih-mhsu-training-2017-not-accepted':'not-accepted','cih-mhsu-training-2017-refused':'refused'} as const
export type Mhsu266Kind=typeof MHSU266_FIXTURES[keyof typeof MHSU266_FIXTURES]
export const MHSU266_ORIGINAL='MHSU266-ORIGINAL',MHSU266_PEER='MHSU266-UNRELATED'
export const MHSU266_TEAM='TRAINING MHSU TEAM',MHSU266_MANAGER='TRAINING MHSU CASE MANAGER',MHSU266_OTHER='TRAINING OTHER MHSU PROGRAM'
export const MHSU266_ORIGINAL_DESCRIPTION='SUPPLIED MHSU INITIAL SERVICE REQUEST',MHSU266_OTHER_DESCRIPTION='SUPPLIED OTHER MHSU PROGRAM SERVICE REQUEST'
export const MHSU266_PRIOR_NOTE='Provided earlier administrative handoff: original referral awaits this separately supplied initial encounter. No prior symptoms or findings were supplied.'
export const MHSU266_NOTE='Supplied administrative transcription only: the qualified clinician already provides the separate intake outcome and agreed routing. Unprovided clinical assessment findings remain incomplete.'
export const MHSU266_RISK_DETAIL='Qualified clinician separately supplies a completed external risk assessment with HIGH result and asks that existing result be retained. No assessment, scoring or safety decision occurs in this transcription.'
export const MHSU266_GOAL='Attend the already agreed follow-up',MHSU266_GOAL_DETAIL='Supplied clinician/client administrative agreement only; no therapeutic outcome or new intervention is inferred.'
export const MHSU266_TASK='PLEASE REVIEW PROVIDED MHSU REFERRAL',MHSU266_TASK_DETAIL='The qualified clinician independently supplies a referral to TRAINING OTHER MHSU PROGRAM. The actual same-chart request is Waitlisted. Review this provided request; no care is delivered or referral accepted by this local Task.'
export const MHSU266_STATUS={accepted:'SERVICES IN PLACE','not-accepted':'CANCELLED',refused:'DISCONTINUED'} as const
export const MHSU266_PATHS=['cihMhsu266OriginalRetained','cihMhsu266OriginalStatusSaved','cihMhsu266PeerRetained','cihMhsu266PriorEncounterRetained','cihMhsu266EncounterMetadataSaved','cihMhsu266UpperDraftSaved','cihMhsu266GivenMeasureSaved','cihMhsu266OtherWaitlistSaved','cihMhsu266SameOrderTaskSaved','cihMhsu266TeamAndManagerSaved','cihMhsu266GivenRiskPreferencesSaved','cihMhsu266PlanSaved','cihMhsu266AcceptedFlowSaved','cihMhsu266NoUnprovidedEnrollment','cihMhsu266ClinicalAssessmentCompleted','cihMhsu266EncounterStillOpen','cihMhsu266EncounterBackgroundForOrders'] as const
