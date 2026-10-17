import {copyCihMultiReportPaper} from './cih-multi-report-papers'
import type { MoisRecord } from './charts'
import { createStore } from './sessionStore'
import { cihDocuments } from './cih-document-session'
export type SavedReportFolder = { records: Record<string, MoisRecord>; removed: string[]; reasons: Record<string, string> }
export const reportIdentity = (record: MoisRecord) => String(record.id_document ?? record.id_order ?? record.id_social_hx ?? record.id_intervention ?? '')
export const reportScope = (chart: string, node: string) => `${chart}:${node}`
export const cihReportMove = createStore(() => ({ sequence: 0, folders: {} as Record<string, SavedReportFolder>, printed: {} as Record<string, { file: string; source: MoisRecord }> }))
export function emptyReportFolder(): SavedReportFolder { return { records: {}, removed: [], reasons: {} } }
export function newLocalReport(chart: string, node: string): MoisRecord {
  let sequence = 0
  cihReportMove.set(state => { sequence = state.sequence + 1; return { ...state, sequence } })
  return { [node === 'documents' ? 'id_document' : node === 'socialhx' ? 'id_social_hx' : node === 'interventions' ? 'id_intervention' : 'id_order']: `local-report-${sequence}`, id_chart: chart, ...(node === 'consults' ? { str_order_type: 'CONSULTATION' } : node === 'socialhx' ? {str_description:'Supplied MRR history review'} : {}), str_source: 'LOCAL', num_attachments: '0' }
}
export function printReportToLocalPdf(chart: string, node: string, source: MoisRecord, file: string) {
  if (!file.trim()) return
  const name = file.toLowerCase().endsWith('.pdf') ? file : `${file}.pdf`
  if(chart==='900145'&&!copyCihMultiReportPaper(chart,source.cih_print_source_file??'',name))return
  const key = `${reportScope(chart, node)}:${reportIdentity(source)}${chart==='900145'?':'+source.cih_print_source_file:''}`
  cihReportMove.set(state => ({ ...state, printed: { ...state.printed, [key]: { file: name, source: { ...source } } } }))
  cihDocuments.set(state => ({ ...state, files: [{ name, folder: 'OneDrive', pages: 1, owner: 'TRAINING', rotation: 0, attached: false }, ...state.files.filter(entry => entry.name !== name)] }))
}
