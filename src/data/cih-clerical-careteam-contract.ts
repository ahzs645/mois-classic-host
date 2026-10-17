import type {Patient} from './patients'
export const CLERICAL_CARETEAM_FIXTURE='cih-clerical-careteam-history-source'
export const CLERICAL_CARETEAM_CHART='900248'
export const CLERICAL_CARETEAM_TEAM='PCIPT 1 PRG'
export const CLERICAL_CARETEAM_MEMBER='TRAINING TEAM MEMBER'
export const CLERICAL_CARETEAM_NOTE='PROVIDED ROOT3 ONGOING TEAM MEMBERSHIP — administrative facts only'
export const CLERICAL_CARETEAM_SECTION='CARE TEAM MEMBERS - CONNECTIONS'
export const CLERICAL_CARETEAM_PATIENT:Patient={chart:CLERICAL_CARETEAM_CHART,status:'A',first:'CLERICAL CHAIN',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]}
export const CLERICAL_CARETEAM_PATHS=['clericalCareTeamFirstTwo','clericalCareTeamOriginalsEnded','clericalCareTeamNewIdsRestarted','clericalCareTeamPeerRecordsRetained','clericalCareTeamCurrentTwo','clericalCareTeamReportDates','clericalCareTeamActualCsv','clericalCareTeamNavigator','clericalCareTeamHistoryComplete','clericalCareTeamSummaryCurrentTwo','clericalCareTeamSummaryOriginalsExcluded']
