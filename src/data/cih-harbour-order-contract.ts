import {HARBOUR_ORDER_STATUSES} from './cih-harbour-contract'
export const HARBOUR_ORDER_ID='provided-harbour-referral-260'
export const HARBOUR_ORDER_DESCRIPTION='PROVIDED HARBOUR CLINIC ADMINISTRATIVE REFERRAL'
export const HARBOUR_ORDER_DATE='2026.09.15'
export const HARBOUR_ORDER_UPDATE_DATE='2026.09.18'
export const HARBOUR_ORDER_LOCAL_QUEUE='TRAINING HARBOUR INTAKE'
export const HARBOUR_ORDER_COPY='TRAINING HARBOUR COPY PHYSICIAN'
export const HARBOUR_ORDER_FILE='HARBOUR-PROVIDED-NEUTRAL-REFERRAL-TRAINING.pdf'
export const HARBOUR_ORDER_CONTACT_NOTE='2026.09.18 — provided PCA contact attempt: no client reached; voicemail only. No assessment, treatment or clinical Encounter occurred.'
export const HARBOUR_ORDER_PRIOR_NOTE='2026.09.16 — provided neutral referral received for administrative review. Clinical eligibility and service content are not supplied.'
/** The Workspace paragraph additionally says Service in Place; it is absent
 * from the eight-row Order table. Keep a distinct literal supplied case, not
 * a silent Completed/ServicesInPlace code alias or approved policy. */
export const HARBOUR_ORDER_LITERAL_CHOICES=[...HARBOUR_ORDER_STATUSES,'Service in Place'] as const
export const HARBOUR_ORDER_FIXTURES:Record<string,string>=Object.fromEntries(HARBOUR_ORDER_LITERAL_CHOICES.map(status=>['cih-harbour-order-'+status.toLowerCase().replaceAll(' ','-'),status]))
export const HARBOUR_ORDER_PATHS=['harbourOrderOriginalRetained','harbourOrderStatusSaved','harbourOrderPriorityRoutine','harbourOrderStatusHistory','harbourOrderContactNotes','harbourOrderPdfBound','harbourOrderPdfReviewed','harbourOrderCopySelected','harbourOrderReportRetained','harbourOrderCsvRetained','harbourOrderPeersRetained','harbourOrderComplete']
export const HARBOUR_ORDER_PAPER_TEXT=['FICTIONAL PROVIDED HARBOUR REFERRAL','Chart900260 HARBOUR SOURCE TRAINING','Original referral date2026.09.15','Administrative request for Harbour Clinic intake review.','No diagnostic findings, treatment, clinical service code or recipient privileges are supplied.','The source workspace caption HC (NEED 3) 1 RUP is unresolved. TRAINING HARBOUR INTAKE is an expressly fictional local queue alias; no production acronym is allocated.','This neutral paper has not been faxed or submitted externally.'].join('\n')
