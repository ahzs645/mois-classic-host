import type {Patient} from './patients'
export const LEADERSHIP_NOTIFICATION_FIXTURE='cih-leadership-notifications-source'
export const LEADERSHIP_NOTIFICATION_CHART='900248'
export const LEADERSHIP_NOTIFICATION_PATIENT:Patient={chart:LEADERSHIP_NOTIFICATION_CHART,status:'A',first:'CLERICAL CHAIN',middle:'',last:'TRAINING',dob:'1988.03.14',gender:'U',reminders:[]}
export const LEADERSHIP_CALL_NOTE='Fictional client explicitly opted in to automated reminder calls by PHONE on2026.09.18. No call is placed.'
export const LEADERSHIP_REMINDER='VIOLENCE RISK - HIGH'
export const LEADERSHIP_REMINDER_NOTE='Already assessed fictional clinician-supplied HIGH. Contact the designated training team before the agreed visit. No new risk assessment or clinical decision is made.'
export const LEADERSHIP_OWN_RECALL='PROVIDED IPT TEAM FOLLOW-UP — supplied completion authorized2026.09.18'
export const LEADERSHIP_PEER_RECALL='PROVIDED OTHER PROGRAM FOLLOW-UP — do not stop'
export const LEADERSHIP_NOTIFICATION_PATHS=['leadershipCallingDefaultNotAllow','leadershipCallingOptInSaved','leadershipCallingOriginalIdRetained','leadershipCallingPeerRetained','leadershipReminderSaved','leadershipReminderPopup','leadershipReminderReportPreview','leadershipReminderReportRetained','leadershipOwnRecallSaved','leadershipOwnRecallStopped','leadershipOtherProgramRecallRetained','leadershipNotificationIdentityRetained']
