/** Pure source17531563 literal administration contract, explicitly local training. */
export const PHASEI175_ADMIN_CHART='900299'
export const PHASEI175_ADMIN_FIXTURES={'cih-phasei175-admin-b12':'b12','cih-phasei175-admin-hb':'hb'} as const
export type PhaseI175AdminKind=typeof PHASEI175_ADMIN_FIXTURES[keyof typeof PHASEI175_ADMIN_FIXTURES]
export const PHASEI175_B12='B12 INJ 1MG'
export const PHASEI175_HB='HB'
export const PHASEI175_HB_LOT='L031432'
export const PHASEI175_ADMIN_PROVENANCE='CIH17531563 archived2016 literal product/lot label; opaque local training selection; DIN/CDIC/ATC/manufacturer/formulation/stock expiry/canonical identity unprovided'
export const PHASEI175_ADMIN_NOTE='Fictional clinician-provided completed administration for documentation rehearsal only; no medication or vaccine is administered.'
export const PHASEI175_ADMIN_CONSENT='Independent fictional clinician packet: informed consent YES, obtained IN PERSON from CLIENT. These consent answers are not supplied by the2016 page.'
export const PHASEI175_ADMIN_PATHS=['phaseI175B12Saved','phaseI175HbSaved','phaseI175AdminCount','phaseI175AdminUnknownOrderer','phaseI175AdminCanonicalProductVerified','phaseI175AdminClinicalAdministrationPerformed'] as const
