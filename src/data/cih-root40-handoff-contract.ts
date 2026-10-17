/**Dated source contracts; these are local prototype identifiers, never issued
 * external accounts, provincial investigation numbers or current care advice. */
export const ROOT40_TB_CHART='900238'
export const ROOT40_CCM_CHART='900243'
export const ROOT40_TB_FIXTURE='cih-tb2016-returned-identifiers'
export type Root40TbParentKind='followup'|'index-contact'
export const ROOT40_TB_PARENT_FIXTURES:Record<string,Root40TbParentKind>={'cih-tb2016-followup-parent-review':'followup','cih-tb2016-index-contact-parent-review':'index-contact'}
export const ROOT40_TB_REQUEST='root40-tb-original-request'
export const ROOT40_TB_REQUESTOR='TRAINING PRIMARY CARE NURSE'
export const ROOT40_TB_INV='TRAINING-TB-INV-238'
export const ROOT40_PAN_ID='TRAINING-PAN-ID-238'
/**Exact18286767 (2016) caption/code pairs, independently viewed at original
 * resolution. Only the fictional returned values are supplied-case tokens. */
export const ROOT40_TB_ALIAS_CODES=[{code:'INVST ID',desc:'Panorama Investigation ID'},{code:'PAN ID',desc:'PANORAMA ID NUMBER'}]
export const ROOT40_TB_NOTE='TB INVESTIGATION'
export const ROOT40_TB_RETURN_SUBJECT='INVESTIGATION ENTERED'
export const ROOT40_TB_RETURN_DETAIL='Information entered. Investigation ID: '+ROOT40_TB_INV+'\nPanorama ID: '+ROOT40_PAN_ID+'\nProvided external completion response only; no Panorama work is performed in this prototype.'
export const ROOT40_OLD_EPISODE={code:'PH13',description:'COVID SYMPTOM MONITORING'}
export const ROOT40_OLD_CAPTURE_EPISODE='COVID SYMPTOM DAILY MONITORING'
export const ROOT40_OLD_EVENTS=[{code:'ACT120',description:'ACTIVE HHM'},{code:'ACT121',description:'ACTIVE PHONE CALL'},{code:'ACT122',description:'PASSIVE SELF MONITORING'}]
export const ROOT40_OLD_ISSUES=[{code:'840539006',term:'COVID-19',certainty:'Confirmed'},{code:'840544004',term:'Suspected COVID-19',certainty:'Confirmed'},{code:'840544004',term:'Suspected COVID-19',certainty:'Impression'},{code:'840546002',term:'EXPOSURE TO SARS-COV-2',certainty:'Confirmed'}] as const
export const ROOT40_OLD_ROLES={case:'UCDR CASE POD',contact:'UCDR CONTACT POD',admin:'UCDR ADMIN',omt:'OUTBREAK MANAGEMENT TEAM'} as const
export const ROOT40_OLD_SNIPPETS={'`C1':'COVID-19: FOLLOW UP','`C2':'COVID-19: MONITORING','`C3':'COVID-19: HHM','`C4':'COVID-19: REF TO VIRTUAL CLINIC'} as const
export const ROOT40_OLD_STOP='SERVICE NO LONGER REQUIRED'
export const ROOT40_DOWNTIME_AUTHOR='TRAINING DOWNTIME NURSE'
export const ROOT40_DOWNTIME_DATE='2026.09.17'
export const ROOT40_DOWNTIME_TIME='14:15'
export const ROOT40_DOWNTIME_NOTE='Provided fictional completed phone contact: identity and callback information were verified from the received training document. The responsible fictional clinician supplies Asymptomatic Y only; all remaining symptoms, Temperature, examination findings, eligibility, diagnosis, risk classification and care plan are unprovided. The completed administrative paragraph and original author/date/time are copied without alteration.'
export const ROOT40_HHM_NOTE='Provided fictional completed phone contact and administrative actions have been documented by the responsible clinician. No alert severity, clinical finding, treatment, eligibility, compliance or discharge decision is inferred by this training transcription.'
/**Literal checkbox labels from the original Case/Contact Wordv5 templates.
 * Numeric/coded measurement identifiers are unprovided; keys below are internal
 * training record keys only and must never be displayed as vendor Test IDs. */
export const ROOT40_DOWNTIME_SYMPTOMS=['Asymptomatic','Acute Resp Distress (ARDS)','Arthralgia and/or Arthritis','Chills','Comatose','Confusion','Conjunctivitis','Cough','Diarrhea','Feverish symptoms','Fatigue','Encephalitis','Temperature','Headache','Hypotension','Irritability','Lack of appetite','Loss of sense of smell','Loss of sense of taste','Muscle Aches','Nasal Congestion','Nausea','Runny nose','Shortness of Breath','Seizure','Tachypnea (rapid breathing)','Vomiting','Weakness'] as const
export type Root40CcmKind='case-confirmed'|'case-probable'|'case-epilinked'|'contact-hhm'|'contact-phone'|'contact-passive'|'downtime-case'|'downtime-contact'|'hhm-enrollment'|'hhm-documented-call'|'contact-child'
export const ROOT40_CCM_FIXTURES:Record<string,Root40CcmKind>={
 'cih-ccm2020-case-confirmed':'case-confirmed','cih-ccm2020-case-probable':'case-probable','cih-ccm2020-case-epilinked':'case-epilinked','cih-ccm2020-contact-hhm':'contact-hhm','cih-ccm2020-contact-phone':'contact-phone','cih-ccm2020-contact-passive':'contact-passive','cih-ccm2020-downtime-case':'downtime-case','cih-ccm2020-downtime-contact':'downtime-contact','cih-ccm2020-hhm-enrollment':'hhm-enrollment','cih-ccm2020-hhm-documented-call':'hhm-documented-call','cih-ccm2020-contact-child':'contact-child'
}
export const root40CcmRole=(kind:Root40CcmKind)=>kind==='hhm-enrollment'?ROOT40_OLD_ROLES.admin:kind.includes('case')?ROOT40_OLD_ROLES.case:ROOT40_OLD_ROLES.contact
export const root40CcmEvent=(kind:Root40CcmKind)=>kind==='contact-passive'?'ACT122':kind==='contact-hhm'?'ACT120':'ACT121'
export const root40CcmIssue=(kind:Root40CcmKind)=>kind==='contact-passive'?null:kind==='case-confirmed'||kind==='downtime-case'?ROOT40_OLD_ISSUES[0]:kind==='case-probable'?ROOT40_OLD_ISSUES[1]:kind==='case-epilinked'?ROOT40_OLD_ISSUES[2]:ROOT40_OLD_ISSUES[3]
export const ROOT40_HANDOFF_SNAPSHOT_KEYS=['cihRoot40TbConditionParentRetained','cihRoot40TbConditionPaperBound','cihRoot40TbConditionPaperOpened','cihRoot40TbConditionClinicalAssessmentPerformed','cihRoot40TbConditionCurrentCanonicalCodeVerified','cihRoot40CapturedWorkflowSaved','cihRoot40VirtualReferralDraftSaved','cihRoot40TbAliasParentSelected','cihRoot40TbAliasLinkedTaskSaved','cihRoot40TbVendorAliasRecordIdKnown','cihRoot40TbSixGivenFactsRetained','cihRoot40TbProvincialIdentityVerified','cihRoot40ChildAssociatedParentSaved','cihRoot40ChildLegalAuthorityUnprovided','cihRoot40ChildSalineTaskSaved','cihRoot40DowntimeCompletionMessageSaved','cihRoot40RealHistoricalStaffNotified',"cihRoot40ClericalClosureTaskSaved", "cihRoot40ClericalCrfTaskSaved", "cihRoot40CurrentEncounterCount", "cihRoot40DowntimeGivenNoteAndPdfBound", "cihRoot40DowntimeGivenNoteSaved", "cihRoot40DowntimeOriginalAuthorDatePreserved", "cihRoot40DowntimeProvidedPaperOpened", "cihRoot40DowntimeSameEncounterPaperBound", "cihRoot40DowntimeSymptomSaved", "cihRoot40DowntimeUnprovidedSymptomsBlank", "cihRoot40EpiReviewRequestSaved", "cihRoot40ExactF4DraftSaved", "cihRoot40ExternalDeliveryPerformed", "cihRoot40FlowActualMeasureCount", "cihRoot40FlowActualSymptomVisible", "cihRoot40FlowUnprovidedBlank", "cihRoot40GivenIdentityMatched", "cihRoot40HhmGivenCompletionSaved", "cihRoot40HhmGivenEnrolledNoteSaved", "cihRoot40HhmGivenPhoneActionSaved", "cihRoot40HhmGivenPhoneTaskSaved", "cihRoot40HhmOfficeNoteSaved", "cihRoot40HhmPh14Saved", "cihRoot40HhmReferralSaved", "cihRoot40HhmReferralTitleDraft", "cihRoot40HhmWorkspaceDoneSaved", "cihRoot40OldClinicalAssessmentPerformed", "cihRoot40OldDischargeSameEpisode", "cihRoot40OldEvent", "cihRoot40OldFollowupSameEpisode", "cihRoot40OldInitialSaved", "cihRoot40OldOmtGivenRoleRetained", "cihRoot40OldPassiveEventOnly", "cihRoot40OojConnectionSaved", "cihRoot40OojReturnRetained", "cihRoot40OtherApplicationPerformed", "cihRoot40ProvidedPaperCount", "cihRoot40ProvincialEntryPerformed", "cihRoot40SymptomCodeDictionaryUnprovided", "cihRoot40TbAliasesSaved", "cihRoot40TbFourSourceRecordsOpened", "cihRoot40TbOriginalRequestRetained", "cihRoot40TbSameTaskCompleted", "cihRoot40TbSameTaskReplySaved", "cihRoot40VirtualAssessmentTaskSaved", "cihRoot40VirtualSwabTaskSaved"] as const
