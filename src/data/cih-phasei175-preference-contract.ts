/** Pure archived2016 exact preference/reminder chapter contracts. */
export const PHASEI175_PREFERENCE_CHART='900295'
export const PHASEI175_PREFERENCE_FIXTURES={'cih-phasei175-varicella-preference':'varicella','cih-phasei175-violence-preference-reminder':'violence','cih-phasei175-smoking-refusal':'smoking','cih-phasei175-risk-reminder-stop':'reminder'} as const
export type PhaseI175PreferenceKind=typeof PHASEI175_PREFERENCE_FIXTURES[keyof typeof PHASEI175_PREFERENCE_FIXTURES]
/** Source gives concept caption only. This key is opaque/local, never a production equivalence. */
export const PHASEI175_VARICELLA={code:'PHASEI175-VARICELLA',description:'VARICELLA'}
export const PHASEI175_VIOLENCE_REMINDER='High Violence risk assessment'
export const PHASEI175_VIOLENCE_DETAIL='history of verbal abuse'
export const PHASEI175_MANUAL_REMINDER='RISK OF VIOLENCE'
export const PHASEI175_MANUAL_DETAIL='Client may become verbally aggressive'
export const PHASEI175_STANDARD_TRIGGERS=['Patient Arrival','Booking Appointment','Open Chart'] as const
export const PHASEI175_PREFERENCE_PATHS=['phaseI175VaricellaPreferenceSaved','phaseI175ViolencePreferenceSaved','phaseI175ViolenceReminderSaved','phaseI175SmokingRefusalSaved','phaseI175ManualRiskReminderSaved','phaseI175ManualRiskReminderStoppedRetained','phaseI175PreferenceCount','phaseI175PreferenceClinicalAssessmentPerformed','phaseI175PreferenceExternalSent'] as const
