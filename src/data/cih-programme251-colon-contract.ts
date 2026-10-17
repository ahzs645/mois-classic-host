/** Source186027001 is IN PROCESS. All clinical completion/reason facts must be supplied. */
export const COLON251_FIXTURES={'cih-programme-colon-completion-source':'colon','cih-programme-colon-service-source':'colon'} as const
export const COLON251_SOURCE='186027001'
export const COLON251_ORDER='programme251-colon-order'
export const COLON251_PROVIDER='CSP 1 NURSE 1 NI'
export const COLON251_ORGANIZATION='CSP 1 NHA'
export const COLON251_ORDERS=[{code:'PC09',description:'COLON SCREENING PROGRAM'},{code:'PC10',description:'PRE-COLONOSCOPY ASSESSMENT'},{code:'PC11',description:'POST-COLONOSCOPY FOLLOW UP'},{code:'PC12',description:'REPEAT COLONOSCOPY'}]
export const COLON251_EVENTS=[{code:'ACT63',description:'FOCUSED ASSESSMENT'},{code:'ACT01',description:'FULL ASSESSMENT'},{code:'ACT60',description:'HISTORY DOCUMENTATION'},{code:'ACT04',description:'CLIENT EDUCATION'},{code:'ACT113',description:'TREATMENT PLAN'}]
export const COLON251_REASONS=[{code:'0009',description:'Client Not Eligible'},{code:'0010',description:'Unable to Contact / Communicate With Client'},{code:'0023',description:'Unable to Schedule Client'},{code:'0022',description:'Client Declined Service'},{code:'0013',description:'Refer to Other Health Service'},{code:'0002',description:'Transfer to Other Service'}]
export const COLON251_PATHS=['programme251ColonLetterTaskOpen','programme251ColonResponseTaskClosed','programme251ColonCompletedReasonSaved','programme251ColonReasonHistorySaved','programme251ColonServiceSaved'] as const

export const COLON251_TASK='programme251-colon-pcp-alert-task'
export const COLON251_SENT='COLON SCREENING PCP ALERT NOTIFICATION LETTER SENT CDX TO PCP FOR REPLY'
export const COLON251_REPLY='COLON SCREENING PCP ALERT NOTIFICATION LETTER RESPONSE RECEIVED, MESSAGE SENT TO CSP 1 NURSE 1 NI'
export const COLON251_TASK_FIXTURE='cih-programme-colon-task-response-source'
