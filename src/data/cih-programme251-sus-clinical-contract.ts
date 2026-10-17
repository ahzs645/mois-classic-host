/** Literal dated source MSHU07 spelling; not normalized into the current MHSU07 master. */
export const SUS251_CLINICAL_FIXTURES={'cih-programme-sus-initial-connections-source':'initial','cih-programme-sus-discharge-retained-source':'discharge'} as const
export const SUS251_CLINICAL_ISSUE='SUPPLIED SUS HEALTH CONCERN'
export const SUS251_CLINICAL_PRIOR_IDS=['500010','500011','500012'] as const
export const SUS251_CLINICAL_DATES=['2026.04.18','2026.06.18','2026.08.18'] as const
export const SUS251_PRIOR_EPISODE='sus251-provided-original-episode'
export const SUS251_PRIOR_EVENT='sus251-provided-original-initial'
export const SUS251_TEAM_CONNECTION='sus251-provided-team-connection'
export const SUS251_ROLE_CONNECTION='sus251-provided-role-connection'
export const SUS251_CLINICAL_NOTES={initial:'Supplied fictional September18 contact: the responsible clinician confirms the documented case-management contact and explicitly supplies Initial MSHU07/ACT05, SUS NOW 1 NURSE 1 TER and the uncoded supplied health concern. Clinical findings and approved narrative body are unprovided; this neutral documentation remains incomplete.',discharge:'SUSD — DISCHARGE. The responsible fictional clinician explicitly supplies that Stabilization Services are complete September18 and requests the same service episode and both Connections to end, with the original referral Complete. No treatment response, eligibility or clinical discharge decision is inferred; clinical narrative remains unprovided.'} as const
export const SUS251_CLINICAL_PATHS=['programme251SusContactTimingSaved','programme251SusInitialServiceSaved','programme251SusCaseManagementConnectionsSaved','programme251SusDischargeServiceSaved','programme251SusEndedRecordsRetained'] as const
