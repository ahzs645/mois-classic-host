import type {EncounterSession} from '../host/encounterArea'
import {localMeasureRecords,measureReportRecord} from './cih-moved-measures'
import {documentAttachmentBinding} from './cih-document-attachments'
export const RCD_NON_NH_FAX='NON-NH-CT-TRAINING.pdf'
export const RCD_NON_NH_CODE='TRAIN-CT-NON-NH'
export const RCD_NON_NH_COMMENT='Supplied external fax completed to TRAINING HEALTH AUTHORITY on 2026.09.18 by TRAINING CLERK. Local metadata only; no live fax is sent.'
export function cihRcdAssistantFollowups(chart:string,session?:EncounterSession):Record<string,boolean|number|string>{const stored=localMeasureRecords(chart),records=[...stored,...(session?.measureRows??[]).filter(row=>row.chart===chart&&!stored.some(r=>r.id_measure===row.id)).map(row=>measureReportRecord(chart,row))];return {cihRcdNonNhFaxCommentSaved:records.some(record=>record.str_code===RCD_NON_NH_CODE&&record.str_description==='TRAINING CHLAMYDIA RESULT'&&record.str_order_by==='NON-NH TRAINING, PROVIDER'&&record.dtm_collect_date==='2026/09/17'&&record.str_value==='PROVIDED POSITIVE'&&record.str_result_status==='F'&&record.str_comment===RCD_NON_NH_COMMENT&&documentAttachmentBinding(chart,record,undefined,'measures').file===RCD_NON_NH_FAX)}}
