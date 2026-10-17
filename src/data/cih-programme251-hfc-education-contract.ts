/** Source212273901: curriculum completion is an expressly supplied clinician fact; no eligibility is calculated. */
export const HFC251_EDUCATION_FIXTURES={'cih-programme-hfc-hf-education-discharge-source':'HF','cih-programme-hfc-cr-education-discharge-source':'CR'} as const
export const hfc251EducationSubject=(kind:'HF'|'CR')=>kind+' education discharge'
export const hfc251EducationDetail=(kind:'HF'|'CR')=>'The responsible fictional clinician expressly supplies that all '+kind+' education curriculum is complete and requests the source administrative discharge task. No curriculum coverage, assessment, clinical discharge, letter body or external delivery is inferred.'
export const HFC251_EDUCATION_PATHS=['programme251HfcEducationDischargeTaskSaved','programme251HfcEducationClinicalRecordsRetained'] as const
