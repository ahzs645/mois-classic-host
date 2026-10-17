import type {Patient} from './patients'
export const SLIDE182_FIXTURE='cih-scheduler182-patient-slide',SLIDE182_CHART='900316',SLIDE182_PROVIDER='TECHNICAL SUPPORT',SLIDE182_OFFSET=0
export const SLIDE182_ORIGINAL='1 TRAINING WAY',SLIDE182_CORRECTION='2 TRAINING WAY',SLIDE182_EXPIRY='2026.10.15'
export const SLIDE182_PATIENT:Patient={chart:SLIDE182_CHART,status:'A',first:'SCHEDULER SLIDE',middle:'',last:'TRAINING',dob:'1980.08.14',gender:'F',address:SLIDE182_ORIGINAL,city:'PRINCE GEORGE',province:'BC',country:'Canada',emailHome:'scheduler-slide@example.invalid',reminders:[]}
export const SLIDE182_PREFERENCES=[{start:'2021.09.09',end:'2021.09.09',instruction:'NOT ALLOW',instructionDetail:'Patient has deregistered via myhealthkey'},{start:'2021.09.09',end:'',instruction:'ALLOW',instructionDetail:'Patient has completed registration with myhealthkey'},{start:'2021.02.02',end:'2021.09.09',instruction:'ALLOW',instructionDetail:'Patient completed registration via myhealthkey'}] as const
export const SLIDE182_PATHS=['slide182ReadOnly','slide182Editable','slide182Hidden','slide182CorrectedSaved','slide182ParentRetained','slide182ActualPreferences','slide182WrongOwnerRejected'] as const
