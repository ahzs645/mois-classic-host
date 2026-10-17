export const PROGRAMME251_FOLLOWUP_FIXTURES={
 'cih-programme-witset-received-result-source':'witset-result',
 'cih-programme-valemount-team-connection-source':'valemount-connection',
 'cih-programme-valemount-confirmed-no-primary-source':'valemount-connection',
 'cih-programme-ystar-team-connection-source':'ystar-connection',
} as const
export type Programme251FollowupKind=typeof PROGRAMME251_FOLLOWUP_FIXTURES[keyof typeof PROGRAMME251_FOLLOWUP_FIXTURES]
export const PROGRAMME251_RESULT_ID='programme251-witset-received-result'
export const PROGRAMME251_RESULT_TEXT='SUPPLIED ADMINISTRATIVE LABORATORY REPORT. No observation values, diagnosis, completed assessment or clinical result interpretation is supplied.'
export const PROGRAMME251_FOLLOWUP_PATHS=['programme251ValemountNoPrimarySaved','programme251ResultOriginalRetained','programme251ResultReassigned','programme251ResultAcknowledgedComplete','programme251ResultTaskSaved','programme251ValemountTeamSaved','programme251ValemountTeamEnded','programme251YstarTeamSaved'] as const
