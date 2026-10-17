/** Pure archived2016 golden-AEFI interaction; clinical body remains unprovided. */
export const PHASEI175_AEFI_CHART='900298'
export const PHASEI175_AEFI_FIXTURES={'cih-phasei175-aefi-inspect-message':'inspect','cih-phasei175-aefi-never-again':'risk','cih-phasei175-aefi-monitor-longer':'precaution'} as const
export type PhaseI175AefiKind=typeof PHASEI175_AEFI_FIXTURES[keyof typeof PHASEI175_AEFI_FIXTURES]
export const PHASEI175_AEFI_UNKNOWN='Historical golden AEFI exists in source17531563, but its actual clinical body, agent/MAR selection and clinical findings are unprovided. This separately labelled incomplete local draft preserves those unknowns; do not fill or sign it.'
export const PHASEI175_AEFI_IMM={code:'PHASEI175-IMMUNIZATION',term:'TRAINING IMMUNIZATION'}
export const PHASEI175_AEFI_NEVER='Supplied fictional MHO recommendation: The client should never have TRAINING IMMUNIZATION again. A separate fictional qualified reviewer supplies Allergy classification for documentation rehearsal. Reaction symptoms, severity and causal assessment are unprovided.'
export const PHASEI175_AEFI_MONITOR='Supplied fictional MHO recommendation: Monitor longer after TRAINING IMMUNIZATION. No duration, clinical findings or new administration is supplied.'
export const PHASEI175_AEFI_MESSAGE='Please review this actual linked local incomplete source draft. The original golden clinical body is unprovided; no assessment, signature, MHO review, external delivery or provincial report is completed.'
export const PHASEI175_AEFI_PATHS=['phaseI175GoldenAefiRetained','phaseI175GoldenAefiClinicalFieldsBlank','phaseI175GoldenAefiUnsigned','phaseI175AefiSelfMessageSaved','phaseI175AefiNeverAgainRiskSaved','phaseI175AefiMonitorLongerPreferenceSaved','phaseI175AefiReportCount','phaseI175AefiExternalSent'] as const
