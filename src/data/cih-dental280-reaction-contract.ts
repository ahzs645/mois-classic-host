import type{Patient}from'./patients'
export const DENTAL280_FIXTURE='cih-dental280-source-reaction'
export const DENTAL280_CHART='900317'
export const DENTAL280_PATIENT:Patient={chart:DENTAL280_CHART,status:'A',first:'DENTAL DOCUMENTARY',middle:'',last:'TRAINING',dob:'2017.01.01',gender:'F',reminders:[]}
export const DENTAL280_AGENT={code:'80029621',term:'SODIUM FLUORIDE 5 % (W/V)'}
export const DENTAL280_REACTION={code:'238575004',term:'ALLERGIC CONTACT DERMATITIS'}
/** This is the pictured clipped prefix, NOT an inferred full caption or numeric severity code. */
export const DENTAL280_SEVERITY='MILD TO MODERAT…'
export const DENTAL280_COMMENT='REACTION OCCURED SHORTLY AFTER FV APPLICATION - MOM PHONED TO DESCRIBE SYMPTOMS. RECOMMENDED SEEING PHYSICIAN. MOM WENT TO EMERGENCY ROOM - DR CONFIRMED AS AN ALLERGIC REACTION. CANCEL FUTURE FV RECALL APPTS!'
export const DENTAL280_PATHS=['dental280RiskSaved','dental280ActualSelectedRisk','dental280PeerRetained','dental280ExternalDelivered','dental280RecallAppointmentsCancelled','dental280FullSeverityCaptionVerified','dental280ProductDictionaryVerified']as const
