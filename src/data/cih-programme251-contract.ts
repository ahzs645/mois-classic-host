import {SUS251_FIXTURES} from './cih-programme251-sus-contract'
import {SITE251_FIXTURES} from './cih-programme251-site-contract'
/** Independent exact source aliases; one fictional chart, fresh store per fixture. */
export const PROGRAMME251_CHART='900251'
export const PROGRAMME251_FIXTURES={
 ...SITE251_FIXTURES,
 ...SUS251_FIXTURES,
 'cih-programme-vanderhoof-lsw-followup-source':'vanderhoof',
 'cih-programme-vanderhoof-lsw-no-episode-source':'vanderhoof',
 'cih-programme-witset-given-incoming-and-connection-source':'witset',
 'cih-programme-witset-discharge-source':'witset',
 'cih-programme-witset-lab-copies-fax-source':'witset',
 'cih-programme-witset-given-automated-calls-booking-source':'witset',
 'cih-programme-witset-no-automated-calls-booking-source':'witset',
 'cih-programme-hfc-given-medication-status-source':'hfc',
 'cih-programme-hfc-given-family-condition-source':'hfc',
 'cih-programme-hfc-given-md-order-snapshot-source':'hfc',
 'cih-programme-hfc-md-telephone-encounter-source':'hfc',
 'cih-programme-hfc-no-new-orders-gp-letter-source':'hfc',
 'cih-programme-hfc-team-order-watch-source':'hfc',
 'cih-programme-hfc-service-source':'hfc',
 'cih-programme-colon-completion-source':'colon',
 'cih-programme-colon-service-source':'colon',
 'cih-programme-colon-task-response-source':'colon',
 'cih-programme-colon-given-assessment-request-source':'colon',
 'cih-programme-colon-given-postprocedure-stop-source':'colon',
 'cih-programme-hfc-booking-source':'hfc',
 'cih-programme-hfc-connection-source':'hfc',
 'cih-programme-hfc-weight-source':'hfc',
 'cih-programme-hfc-pnd-source':'hfc',
 'cih-programme-hfc-narrative-source':'hfc',
 'cih-programme-hfc-hf-education-discharge-source':'hfc',
 'cih-programme-hfc-cr-education-discharge-source':'hfc',
 'cih-programme-valemount-lsw-source':'valemount',
 'cih-programme-path-transition-source':'path',
 'cih-programme-path-risk-preference-paper-source':'path',
 'cih-programme-path-agreement-preference-paper-source':'path',
 'cih-programme-path-risk-reassessment-dot-source':'path',
 'cih-programme-path-service-end-recall-source':'path',
 'cih-programme-path-pca-task-reply-source':'path',
 'cih-programme-path-consult-letter-source':'path',
 'cih-programme-ystar-word-source':'ystar',
 'cih-programme-ystar-followup-service-source':'ystar',
 'cih-programme-ystar-soap-family-draft-source':'ystar',
} as const
export type Programme251Kind=typeof PROGRAMME251_FIXTURES[keyof typeof PROGRAMME251_FIXTURES]
export const PROGRAMME251_WORD='TRAINING-YSTAR-PROVIDED-PLAN.docx'
export const PROGRAMME251_NOTE='Supplied fictional administrative follow-up only. No clinical assessment or finding.'
export const PROGRAMME251_PATHS=['programme251TaskSaved','programme251OrderCompleted','programme251ConnectionEnded','programme251LswFollowupSaved','programme251PathReplacementSaved','programme251PathConnectionsSaved','programme251YstarActionSaved','programme251YstarWordBound','programme251ClinicalAssessmentCompleted'] as const

export const HFC251_ORDER='programme251-hfc-order'
export const HFC251_PROVIDER='HFC NURSE 1 PRG'
export const HFC251_CLINIC='HEART FUNCTION CLINIC - PRINCE GEORGE'
export const HFC251_PND_OPTIONS=['B','S','W'] as const
export const HFC251_PATHS=['programme251HfcNarrativeDraftSaved','programme251HfcBookApptTaskSaved','programme251HfcBookingSaved','programme251HfcServiceOrderSaved','programme251HfcHealthIssueSaved','programme251HfcWeightSaved','programme251HfcPndSaved','programme251HfcConnectionSaved','programme251HfcConnectionEnded'] as const

export const HFC251_RESOURCE='HFC PRG'
export const HFC251_LOCATION='PRINCE GEORGE HEART FUNCTION CLINIC'
/** Clerk tasks use the ORG per the source Workspace rule; HFC MOA body caption and HFC MOA PRG Accounts role are distinct. */
export const HFC251_MOA='HFC PRG'

/** Literal categorical source values; no unprovided external answer-code mappings or classification algorithm. */
export const HFC251_VALUE_OPTIONS:Readonly<Record<string,readonly {value:string;label:string}[]>>={"A12312":[{"value":"B","label":"BETTER (B)"},{"value":"S","label":"SAME (S)"},{"value":"W","label":"WORSE (W)"}],"1975":[{"value":"NYHA Class I","label":"NYHA Class I"},{"value":"NYHA Class II","label":"NYHA Class II"},{"value":"NYHA Class III","label":"NYHA Class III"},{"value":"NYHA Class IV","label":"NYHA Class IV"},{"value":"Unable to Assess","label":"Unable to Assess"}],"61830":[{"value":"A","label":"A"},{"value":"B","label":"B"},{"value":"C","label":"C"},{"value":"D","label":"D"},{"value":"Unable to Determine","label":"Unable to Determine"},{"value":"Unknown","label":"Unknown"}]}

/** Exact original222200006 name rows. No full clinical template bodies were captured. */
export const HFC251_NARRATIVE_TITLES=["HFC MEDICATION/SHARED APPT","HFC SESSION REFRESHER EDUCATION","HFC SNAP SHOT FOR CLIENT","HFC TELEPHONE TRIAGE","HFC CARDIAC REHAB REFRESHER","HFC CARDIAC REHAB SESSION","HFC HF EDUCATION","HFC MD REVIEW","HFC MEDICATION CHECK","HFC READINESS CALL","HFC REFERRAL REVIEW","HFC RN INTAKE SELF REFERRAL"] as const
/** Exact original239405589 rows; items/questions are not provided by this list. */
export const HFC251_OTHER_TEMPLATES=[{"name":"HFC DIURETRIC","description":"Heart function Diuretric Assessment","type":"TEMPLATE"},{"name":"HFC PHYSICAL EXAM","description":"Heart Function Clinic Physical Exam","type":"TEMPLATE"},{"name":"HFC SYMPTOM ASSESSMENT","description":"Heart Function Clinic","type":"TEMPLATE"}] as const
