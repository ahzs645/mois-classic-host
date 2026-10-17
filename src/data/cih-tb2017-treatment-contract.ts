export const TB2017_TREATMENT_FIXTURES=['cih-tb2017-treatment-start','cih-tb2017-treatment-end'] as const
export const TB2017_TREATMENT_MED_ID='tb2017-treatment-original'
export const TB2017_TREATMENT_MED_NAME='RIFAMPIN 150 MG CAPSULE'
export const TB2017_TREATMENT_NOTES=[
 'TB — Supplied fictional clinician documents treatment initiated2026.09.18 for latent TB, initiation location out-patient. The medication and plan are already prescribed; this note transcribes supplied facts and makes no diagnosis or treatment decision.',
 'TB — Supplied fictional clinician confirms treatment completed2026.09.18; last dose2026.09.18, reason treatment ended: adherent. The clinician supplies September1–18 adherence17days taken. Retain and end the original medication; no adherence rating is calculated.'
] as const
export const TB2017_TREATMENT_TASKS=['Enter treatment start date','Enter treatment end date'] as const
export const TB2017_TREATMENT_DETAILS=[
 'Enter treatment start date2026.09.18; reason for treatment: latent TB; treatment initiation location: out-patient. Transcribe the provided completed clinician note attached to actual Encounter500002. No treatment decision or external communication is requested.',
 'Enter treatment end date2026.09.18; reason treatment ended: adherent. The supplied clinician confirms last dose2026.09.18. Transcribe the actual retained medication and its saved adherence period2026.09.01–2026.09.18,17days taken. Actual Encounter500002 holds the supplied completion note; do not calculate adherence or infer a clinical outcome.'
] as const
export const TB2017_TREATMENT_PATHS=['cihTb2017TreatmentOriginalRetained','cihTb2017TreatmentNoteSaved','cihTb2017TreatmentAdherenceSaved','cihTb2017TreatmentTaskSaved','cihTb2017TreatmentNoPrescription','cihTb2017TreatmentAdherenceBound','cihTb2017TreatmentAdherenceTaskSaved'] as const

export const TB2017_TX_ADHERENCE_TASK='Enter Adherence Information'
export const TB2017_TX_ADHERENCE_DETAIL='Enter Adherence Information for: Date:2026.09.01–2026.09.18; Medication:RIFAMPIN150MG CAPSULE. Transcribe the actual saved same-medication adherence paper and the independently supplied count17days taken. No calculated count, percentage or clinical conclusion is requested.'
