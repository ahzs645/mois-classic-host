export const COVID2020_OLDER_FIXTURES={'cih-covid2020-may-quebec':'may-quebec','cih-covid2020-may-no-phn':'may-no-phn','cih-covid2020-aug-screening':'aug-screening','cih-covid2020-aug-no-primary-lab':'aug-no-primary-lab'} as const
export type Covid2020OlderKind=typeof COVID2020_OLDER_FIXTURES[keyof typeof COVID2020_OLDER_FIXTURES]
export const COVID2020_OLDER_CHART='900272'
export const COVID2020_OLDER_PROVIDER='URGENT VIRTUAL CLINIC 1 NURSE 1 NHA'
export const COVID2020_OLDER_TEMPLATE='Urgent Virtual Clinic Consult Note'
export const COVID2020_OLDER_SUBSTANCE_SET='Urgent Virtual Substance Use Clinic'
export const COVID2020_OLDER_SUBSTANCE_ROLE='Urgent Virtual Substance Use Clinic 1 NHA'
export const COVID2020_OLDER_NOTE='SUPPLIED FICTIONAL HISTORICAL ADMINISTRATIVE TRANSCRIPTION: source-specific documentation and local routing only. Clinical screening, assessment, symptoms, consent discussion, housing eligibility, testing and triage remain unperformed. All entered service coding and local routing are separately supplied clinician premises.'
export const COVID2020_OLDER_TASK_DETAIL='SUPPLIED FICTIONAL local substance-use routing request only; no assessment, safe-supply treatment, contact or external service is performed.'
export const COVID2020_OLDER_CASES={
 'may-quebec':{attachment:'70461922',edition:'For use until26May2020; May15 Tier1/2 papers',reason:'COVID + SUBSTANCE USE ASSESSMENT',issue:'702547000',issueName:'Exposure to Coronavirus Inf',comment:'Print & Send',recipient:'TRAINING PROVIDED FAMILY PCP',f4:['VC NURSE ASSESSMENT','VC NURSE SUBSTANCE USE ASSESS'],substance:true,er:false,insurance:'QC HCN DEMO-QUEBEC-272',general:'Quebec PHN'},
 'may-no-phn':{attachment:'70461922',edition:'For use until26May2020; May15 Tier1/2 papers',reason:'COVID ASSESSMENT',issue:'840544004',issueName:'Suspected COVID-19',comment:'Sent to TRAINING ER, send consult',recipient:'TRAINING PROVIDED FAMILY PCP',f4:['VC NURSE ASSESSMENT'],substance:false,er:true,insurance:'',general:'No PHN given or available. Please follow up'},
 'aug-screening':{attachment:'70469672',edition:'August11/2020 non-clinic Nursing Care Path',reason:'COVID ASSESSMENT',issue:'410410006',issueName:'Screening Surveillance',comment:'Send Consult',recipient:'TRAINING PROVIDED FAMILY PCP',f4:['VC NURSE ASSESSMENT'],substance:false,er:false,insurance:'',general:'No PHN - out of country'},
 'aug-no-primary-lab':{attachment:'70469672',edition:'August11/2020 non-clinic Nursing Care Path; exact NoPrimary/LabReq clause',reason:'COVID ASSESSMENT',issue:'410410006',issueName:'Screening Surveillance',comment:'Send Consult and Lab Req',recipient:'No Primary Care Provider',f4:['VC NURSE ASSESSMENT'],substance:false,er:false,insurance:'',general:'No PHN - out of country'},
} as const
