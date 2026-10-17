import type {Patient} from './patients'
import type {MoisRecord} from './charts'
export const PAPER2023_FIXTURE='cih-paper-recovery2023-documentary-release',PAPER2023_FOREIGN_FIXTURE='cih-paper-recovery2023-foreign',PAPER2023_CHART='900344',PAPER2023_FOREIGN='900345'
export const PAPER2023_ORIGINAL='paper2023-original',PAPER2023_BACKUP='paper2023-readonly-backup',PAPER2023_PEER='paper2023-untouched-peer'
export const PAPER2023_NOTE='Administrative training review recorded under the separately supplied reviewer release instruction. No clinical values were changed by this exercise.'
export const PAPER2023_REASON='This read only form has been reviewed and missing data added to the existing form.'
export const PAPER2023_RELEASE='Independent qualified reviewer supplies completed review and release of this fictional backup.'
export const PAPER2023_PATIENT:Patient={chart:PAPER2023_CHART,status:'A',first:'PAPER RECOVERY',middle:'',last:'TRAINING',dob:'1980.01.01',gender:'U',reminders:[]}
export const PAPER2023_FOREIGN_PATIENT:Patient={...PAPER2023_PATIENT,chart:PAPER2023_FOREIGN,first:'FOREIGN PAPER'}
export const PAPER2023_PATHS=['paper2023OriginalSelected','paper2023BackupViewerReadonly','paper2023OriginalNoteSaved','paper2023BackupDeleted','paper2023SameOriginalRetained','paper2023PeersRetained','paper2023ClinicalPayloadUnchanged','paper2023DocumentaryReleaseReady']as const
export function paper2023SeedRows(chart:string):MoisRecord[]{return [
 {id_document:PAPER2023_PEER,id_chart:chart,dtm_date:'2023.06.14',str_doc_type:'PAPER FORM',str_note:'Unrelated training paper',str_link:'paper2023-peer.pdf',num_attachments:'1',str_comment:'Unrelated peer comment; retain.',cih_paper2023_payload:'Untouched peer administrative stand-in. No clinical questionnaire supplied.'},
 {id_document:PAPER2023_ORIGINAL,id_chart:chart,dtm_date:'2023.06.15',str_doc_type:'PAPER FORM',str_note:'Existing original — administrative training stand-in',str_link:'paper2023-original.pdf',num_attachments:'1',str_comment:'',cih_paper2023_payload:'Original clinical payload is outside this administrative exercise and remains unchanged.'},
 {id_document:PAPER2023_BACKUP,id_chart:chart,dtm_date:'2023.06.16',str_doc_type:'PAPER FORM',str_note:'(READ ONLY RESTORED) administrative training stand-in',str_link:'paper2023-readonly-backup.pdf',num_attachments:'1',str_comment:'Backup reference only. Independent qualified reviewer release is separately supplied; this exercise does not recover clinical data.',stp_user_create:'NH_IT_DATA_LOSS_RECVY',cih_paper2023_readonly:'Y',cih_paper2023_payload:'Readonly backup administrative stand-in; no antenatal or home-risk clinical values supplied.'}
]}
