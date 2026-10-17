import type {Patient} from './patients'
export const REC563_FIXTURE='cih-downtime563-recovery',REC563_PEER_FIXTURE='cih-downtime563-recovery-peer',REC563_CHART='900326',REC563_PEER='900327',REC563_ENC='500001',REC563_OTHER_ENC='500002',REC563_DATE='2019.10.16'
export const REC563_NOTE='See scanned attachment'
export const REC563_PATIENT:Patient={chart:REC563_CHART,status:'A',first:'DOWNTIME RECOVERY',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'F',address:'1 TRAINING WAY',city:'PRINCE GEORGE',province:'BC',country:'Canada',home:'2505550326',provider:'TECHNICAL SUPPORT',reminders:[]}
export const REC563_PEER_PATIENT:Patient={...REC563_PATIENT,chart:REC563_PEER,first:'UNRELATED RECOVERY',home:'2505550327'}
export const REC563_FILE='900326_DowntimeProgressNote_2019-10-16.pdf',REC563_PEER_FILE='900327_UnrelatedProgressNote_2019-10-16.pdf'
export const REC563_ORIGINAL='Supplied pre-existing administrative note. Preserve this original while adding the separate source-required attachment reference.'
export const REC563_OTHER_ORIGINAL='Unrelated same-chart Encounter original note. Retain this peer parent and all its fields unchanged.'
export const REC563_PATHS=['rec563CopyGiven','rec563ReferenceDraftLiteral','rec563ReferenceDraftIncomplete','rec563OriginalsRetained','rec563ReferenceNoteSaved','rec563ActualFileBytes','rec563SameEncounterFileBound','rec563SavedReopened','rec563ActualPaperOpened','rec563RecoveryReady','rec563PhysicalScanPerformed','rec563ClinicalFactsCreated']as const
