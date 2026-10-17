import type {Patient} from './patients'
/** Historical source17536522 only. All names and papers are explicitly fictional. */
export const CLERICAL_CHAIN_CHART='900248'
export const CLERICAL_ATTACH_FIXTURE='cih-clerical-attach-source'
export const CLERICAL_PAP_FIXTURE='cih-clerical-pap-source'
export const CLERICAL_ATTACH_DATE='2026.10.11'
export const CLERICAL_ATTACH_USERS=['TRAINING, CLERICAL','TRAINING, CO-WORKER'] as const
export const CLERICAL_ATTACH_FILES=['CLERICAL-CONSULT-TRAINING.pdf','CLERICAL-ECG-TRAINING.pdf'] as const
export const CLERICAL_ATTACH_GIVEN={consult:{description:'SUPPLIED ADMINISTRATIVE CONSULT',by:'TRAINING CLINICIAN',report:'Supplied fictional completed administrative consult. No clinical findings or diagnosis inferred.'},measure:{description:'ECG',by:'TRAINING CLINICIAN',report:'Supplied fictional completed ECG paper. Numeric results, interpretation and vendor code are not provided.'}}
export const CLERICAL_PAP_CHARTS=['824801','824802','824803','824804','824805'] as const

export const CLERICAL_PAP_PATIENTS:Patient[]=CLERICAL_PAP_CHARTS.map((chart,i)=>({chart,status:'A',first:'PAP REVIEW '+(i+1),middle:'',last:'TRAINING',dob:'1988.03.14',gender:'F',lastContact:'2025.10.01',reminders:[]}))
