import type {Patient} from './patients'
export const IMAGING262_SOURCE='17531810'
export const IMAGING262_CHART='900262'
export const IMAGING262_DATE='2026.09.18'
export const IMAGING262_BATCH='TRAINING-CIX-IMAGING-262'
export const IMAGING262_FIXTURES:Record<string,'primary'|'community'>={'cih-imaging262-primary':'primary','cih-imaging262-community':'community'}
export const IMAGING262_PATIENT:Patient={chart:IMAGING262_CHART,status:'A',first:'IMAGING SOURCE',middle:'',last:'ZZIMAGING',dob:'1990.03.14',gender:'U',insuranceBy:'PP',insurance:'TRAINING-IMAGING-262',reminders:[]}
export const IMAGING262_ORDERING='PROVIDED TRAINING ORDERING CLINICIAN'
export const IMAGING262_RECIPIENT='PROVIDED TRAINING RECEIVING CLINIC'
export const IMAGING262_RECORDS=['imaging262-matched','imaging262-unmatched'] as const
export const IMAGING262_STAGES=['Downloading message block','Splitting block into messages','Sending Acknowledgements','Parsing and saving messages'] as const
export const IMAGING262_REQUEST={subject:'Request CMOIS imaging download',detail:'Supplied fictional request: ask Regional Data Entry through the ITS service desk to download the authorized CIX imaging result for training chart900262. Community MOIS user has no download access. This is an unsent local request draft; no real client details or external ticket submission.'}
export const IMAGING262_PATHS=['imaging262NhaOnly','imaging262Received','imaging262Loading','imaging262StageCount','imaging262FiledCount','imaging262UnmatchedRemaining','imaging262PatientConfirmed','imaging262OriginalReportsRetained','imaging262PriorRetained','imaging262QualityErrors','imaging262QualityWarnings','imaging262MissingCodesRetained','imaging262QualityReviewed','imaging262UnmatchedReviewed','imaging262ReviewComplete','imaging262ReceiptPrinted','imaging262WorkspaceCount','imaging262CommunityCannotDownload','imaging262ItsDraftSaved','imaging262Error'] as const
