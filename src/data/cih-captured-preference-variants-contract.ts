/** Pure retained source editions; no clinical assessment/permission or production dictionary equivalence. */
export const CAPTURED_PREF_CHART='900342'
export const CAPTURED_PREF_CONTROL_CHART='900343'
export const CAPTURED_PREF_FIXTURES={'cih-captured-safety2023':'safety','cih-captured-rcd02000':'rcd'} as const
export type CapturedPreferenceKind=typeof CAPTURED_PREF_FIXTURES[keyof typeof CAPTURED_PREF_FIXTURES]
export const CAPTURED_PREF_CONTROL_FIXTURE='cih-captured-preference-control'
/** SAFETY PLAN is the existing local caption key; no unprovided vendor numeric identifier is invented. */
export const CAPTURED_SAFETY2023={type:'Directive',subject:'OTHER',identifiedBy:'Code',code:'SAFETY PLAN',concept:'SAFETY PLAN',instruction:'SEE DETAIL',instructionDetail:'Cookie Monster to call Alyssa when there are new dogs in the house',start:'2023.01.05',end:'',showOnDemo:false,form:'PAPER',by:'CLIENT'} as const
/** Numeric02000 is visibly supplied by original106922909/110297607; ordinary PNET is distinct. */
export const CAPTURED_RCD02000={type:'Disclosure',subject:'OTHER',identifiedBy:'Code',code:'02000',concept:'PHARMANET ACCESS',instruction:'NOT ALLOW',instructionDetail:'REGIONAL CD HUB',start:'2022.11.05',end:'',showOnDemo:true,form:'PHONE',by:'CLIENT'} as const
export const CAPTURED_PREF_PATHS=['capturedSafety2023Saved','capturedRcd02000RefusalSaved','capturedRcd02000AllowSaved','capturedPreferenceSameIdRetained','capturedPreferenceOriginalSnapshotRetained','capturedPreferenceExternalSent','capturedPreferenceClinicalPermissionDetermined'] as const
