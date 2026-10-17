import type {Patient} from './patients'
export const POSTCOVID261_SOURCE='111706507'
export const POSTCOVID261_FIXTURE='cih-postcovid261-reports'
export const POSTCOVID261_CHART='900261'
export const POSTCOVID261_PEER='9002612'
export const POSTCOVID261_DATE='2026.09.18'
export const POSTCOVID261_TEAM='POST COVID-19 CARE TEAM 1 NHA'
export const POSTCOVID261_ROLES=['POST COVID-19 CARE TEAM COORD 1 NHA','POST COVID-19 CARE TEAM COORD 2 NHA',POSTCOVID261_TEAM] as const
export const POSTCOVID261_TESTS=[{code:'84681',name:'Employment Status'},{code:'84682',name:'Employment Hours'},{code:'84686',name:'Current Educational Engagement'},{code:'84685',name:'Highest Level of Education'},{code:'43894',name:'PHQ-9'},{code:'40032',name:'GAD-7'}] as const
export const POSTCOVID261_PATIENTS:Patient[]=[{chart:POSTCOVID261_CHART,status:'A',first:'POST COVID REPORT',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',lastContact:POSTCOVID261_DATE,reminders:[]},{chart:POSTCOVID261_PEER,status:'A',first:'POST COVID REPORT PEER',middle:'',last:'TRAINING',dob:'1993.03.14',gender:'F',lastContact:POSTCOVID261_DATE,reminders:[]}]
export const POSTCOVID261_HEAD={
 'unresulted-orders':['CHART','PATIENT','AGE','SEX','REFERRAL DATE','REFERRAL SOURCE','ORDERED TO','ORDERED BY','DESCRIPTION','STATUS','ORDER ID'],
 'labcodes-dates':['FACILITY','SERVICE CENTRE','CHART','NAME','AGE','SEX','DATE OF BIRTH','DATE PERFORMED','LAB CODE','DESCRIPTION','LAB VALUE','ABNORMAL','ORDER BY','COMMENT'],
 'patient-connections':['CHART','PATIENT','AGE','SEX','CONNECTION ROLE','RESOURCE','CONNECTION','START DATE','END DATE','CONNECTION ID'],
} as const
export type PostCovid261Report=keyof typeof POSTCOVID261_HEAD
export const POSTCOVID261_PATHS=['postCovid261ReportId','postCovid261Rows','postCovid261OrdersExact','postCovid261LabCodesExact','postCovid261RoleFilterExact','postCovid261ConnectionsAnyExact','postCovid261ActualCsv','postCovid261OriginalsRetained','postCovid261AgeSexRetained','postCovid261NoExternalExcel'] as const
