import {nhvc119CanAcknowledge} from './cih-nhvc119-source'
import type {AttachedLetter} from './letterDocs'
import {cheat265NurseWorkRequested} from './cih-cheatsites265-nurse-source'
import {canAckCheat265UrgentRecord} from './cih-cheatsites265-urgent-contract'
import {COLON251_REASONS} from './cih-programme251-colon-contract'
import type { MoisRecord } from './charts'
import { cihOrders } from './cih-order-records'
import { CIH_CLINICAL_PATIENTS } from './cih-clinical-patients'
import type { BasketRow } from './basket'
import { CURRENT_USER } from './tasks'
import { workspaceStore } from './workspaceStore'
import { createStore } from './sessionStore'
import { stageStamp } from './clock'
import { ageOf } from './patients'
export const CIH_ORDER_WORKFLOW_AUTHOR = 'TRAINING USER'

/** CIH70475002/222200419/18284890. Source-defined local workflow labels are
 * literal strings, never invented HL7 codes. The existing order remains the
 * durable parent; these retained children belong to its actual chart/id. */
export type CihOrderOfficeNote = { id: string; date: string; author: string; note: string }
export type CihOrderWorkflowHistory = { when: string; by: string; field: string; from: string; to: string; reason: string }
export type CihOrderWorkflowAcknowledgement = { when:string; by:string; initials:string; recordId:string }
export type CihOrderWorkflowChildren = { notes: CihOrderOfficeNote[]; history: CihOrderWorkflowHistory[]; acknowledgements:CihOrderWorkflowAcknowledgement[] }
const children = createStore<Record<string, Record<string, CihOrderWorkflowChildren>>>({})
export const cihOrderWorkflowProfile = createStore(false)
export const useCihOrderWorkflowChildren = children.use
export const cihOrderWorkflowChildren = (chart: string, id: string): CihOrderWorkflowChildren =>
  children.get()[chart]?.[id] ?? { notes: [], history: [], acknowledgements:[] }
export function saveCihOrderWorkflowChildren(chart: string, record: MoisRecord, previous: MoisRecord | undefined, notes: CihOrderOfficeNote[]) {
  if (!record.id_order) return
  const old = cihOrderWorkflowChildren(chart, record.id_order)
  const history = [...old.history]
  const colonReason=record.cih_source_page==='186027001'?COLON251_REASONS.find(row=>row.code===record.cih_colon_reason_code):undefined
  for (const [key, field] of [['str_status', 'Status'], ['str_assignedto', 'Assigned to']] as const) {
    if (record[key] && record[key] !== previous?.[key]) {
      history.unshift({ when: stageStamp(), by: CIH_ORDER_WORKFLOW_AUTHOR, field, from: previous?.[key] ?? '', to: record[key]!, reason: colonReason&&field==='Status'&&record[key]==='COMPLETED'?colonReason.code+' — '+colonReason.description:'Supplied fictional service-request workflow update' })
    }
  }
  if(record.cih_source_leadership_order==='Y')for(const [key,field] of [['cih_workflow_booked_date','Appointment Booking Date'],['cih_workflow_booked_time','Appointment Booking Time']] as const){if(record[key]&&record[key]!==previous?.[key])history.unshift({when:stageStamp(),by:CIH_ORDER_WORKFLOW_AUTHOR,field,from:previous?.[key]??'',to:record[key]!,reason:'Supplied original IPT/Leadership initial-booking metadata'})}
  children.set(state => ({ ...state, [chart]: { ...state[chart], [record.id_order!]: { notes: notes.map(note => ({ ...note })), history, acknowledgements:[...old.acknowledgements] } } }))
}
export function cihOrderWorkflowOutcomes(chart: string, record?: MoisRecord) {
  const saved = record?.id_order ? cihOrderWorkflowChildren(chart, record.id_order) : { notes: [], history: [], acknowledgements:[] }
  return {
    cihOrderWorkflowSaved: cihOrderWorkflowProfile.get() && !!record?.id_order,
    cihOrderWorkflowStatus: record?.str_status ?? '',
    cihOrderWorkflowDescriptionUncoded: !!record?.id_order && !record.str_code && record.cih_workflow_description_modified==='Y',
    cihOrderWorkflowDescriptionPromptSuppressed: record?.cih_workflow_description_prompt_suppressed==='Y' && !!record.str_code,
    cihOrderWorkflowDescriptionCoded: !!record?.str_code && record?.cih_workflow_description_modified === 'Y',
    cihOrderWorkflowNoteCount: saved.notes.length,
    cihOrderWorkflowAcknowledgementCount:saved.acknowledgements.length,
    cihOrderWorkflowHistoryCount: saved.history.length,
    cihOrderWorkflowAssigned: record?.str_assignedto ?? '',
    cihOrderWorkflowBookingSaved: !!record?.cih_workflow_booked_date && !!record?.cih_workflow_booked_time,
    cihOrderWorkflowFinishedSaved: !!record?.dtm_finish_date && !!record?.dtm_finish_time,
    cihOrderWorkflowBookingTaskSaved: workspaceStore.get().tasks.some(task=>task.chart===chart && task.linkedTo===`Order - record id: ${record?.id_order ?? ''}` && task.user==='BEARDWOOD, WENDY' && task.task==='PLEASE BOOK INITIAL HOME CARE NURSING ASSESSMENT' && !!task.detail),
    cihOrderWorkflowContactMessageSaved: workspaceStore.get().messages.some(message=>message.chart===chart && message.sentTo==='(MD) STRANGE, STEVEN' && message.subject==='THREE UNSUCCESSFUL CONTACT ATTEMPTS — FICTIONAL SERVICE REQUEST' && !!message.detail),
    cihOrderWorkflowNoEncounter: !record?.id_encounter || record.id_encounter === '0',
  }
}

/** Actual saved source orders, independent of the chart currently displayed. */
export function cihOrderWorkflowRows() {
  return Object.keys(children.get()).flatMap(chart => cihOrders(null, chart)
    .filter(record => record.cih_workflow_profile === 'Y')
    .map(record => ({ chart, record, ...cihOrderWorkflowChildren(chart, record.id_order ?? '') })))
}
export const cihOrderWorkflowPatient = (chart: string) => Object.values(CIH_CLINICAL_PATIENTS).find(patient => patient.chart === chart)
export const cihOrderWorkflowBasketRow = (row: BasketRow) => String(row.recordId ?? '').startsWith('cih-workflow-order-')
export function cihOrderWorkflowBasketRows(node: string): BasketRow[] {
  if (node !== 'ws-orders') return []
  return cihOrderWorkflowRows().filter(({ chart,record }) => !!record.str_assignedto&&cheat265NurseWorkRequested(chart,record)).map(({ chart, record }) => {
    const patient = cihOrderWorkflowPatient(chart)
    return { ra: '0', t: 'A', chart, patient: patient ? `${patient.last}, ${patient.first}` : 'FICTIONAL TRAINING', age: patient?ageOf(patient.dob):'', status: record.str_status ?? '', ordDate: (record.dtm_ord_date ?? '').replaceAll('/','.').slice(2), orderedBy: record.str_order_by ?? '', orderType: record.str_order_type ?? '', src: 'INT', description: record.str_description ?? '', referredTo: record.str_performed_by ?? '', recordId: `cih-workflow-order-${record.id_order}`, sourceOrderId: record.id_order ?? '', report: record.str_note ?? '', ir: '', assignee: record.str_assignedto ?? '', owners: `${CURRENT_USER.name};${record.str_assignedto}${record.cih_archive119==='original'&&record.cih_source_page==='119538116'?';'+record.str_performed_by:''}`, clip: ((chart==='900222'&&record.cih_source_page==='110298211')||(chart==='900260'&&record.cih_harbour_order==='Y'&&record.cih_source_page==='273057318'))&&record.str_link?String(record.num_attachments??'1'):'-' } as BasketRow
  })
}

/** Source fixture acknowledgement of an actual saved local parent only.
 * Known local actor/date are retained; no routing recipient or SYSTEM event
 * is inferred. Repeated Refresh never creates another acknowledgement. */
export function acknowledgeCihOrderWorkflow(chart:string, id:string,letters:AttachedLetter[]=[]):boolean {
  const source=cihOrders(null,chart).some(record=>record.id_order===id&&(nhvc119CanAcknowledge(chart,record,letters)||canAckCheat265UrgentRecord(chart,record)))||(chart==='900222'&&cihOrders(null,chart).some(record=>record.id_order===id&&record.cih_source_page==='110298211'))||['900167','900168','900171'].includes(chart)&&cihOrders(null,chart).some(record=>record.id_order===id&&['153356708','156795490','70471875'].includes(record.cih_source_page??''))
  if ((!source&&(!cihOrderWorkflowProfile.get()||chart!=='900129')) || !cihOrders(null,chart).some(record=>record.id_order===id && record.cih_workflow_profile==='Y')) return false
  const old=cihOrderWorkflowChildren(chart,id)
  if(old.acknowledgements.some(entry=>entry.by===CURRENT_USER.name))return false
  children.set(state=>({...state,[chart]:{...state[chart],[id]:{...old,acknowledgements:[...old.acknowledgements,{when:stageStamp(),by:CURRENT_USER.name,initials:CURRENT_USER.login,recordId:id}]}}}))
  return true
}
