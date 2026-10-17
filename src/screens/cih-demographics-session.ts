import {cheat265ResidualValidConnection} from '../data/cih-cheatsites265-residual-contract'
import { createStore } from '../data/sessionStore'
import type { MoisRecord } from '../data/charts'

/** Local training edits only. A fresh host session clears drafts and saved rows. */
export type CihGroup = 'connection' | 'chart_service' | 'service_event'
type Entry = { draft: MoisRecord[]; saved: MoisRecord[] }
type Chart = Partial<Record<CihGroup, Entry>>
const charts = createStore<Record<string, Chart>>({})
export function useCihRows(chart: string, group: CihGroup, exported: MoisRecord[]) {
  const all = charts.use()
  return all[chart]?.[group]?.draft ?? exported
}
export function cihRows(chart: string, group: CihGroup, exported: MoisRecord[] = [], saved = false) {
  const entry = charts.get()[chart]?.[group]
  return (saved ? entry?.saved : entry?.draft) ?? exported
}
export function writeCihRows(chart: string, group: CihGroup, rows: MoisRecord[], exported: MoisRecord[] = []) {
  charts.set(all => ({ ...all, [chart]: { ...all[chart], [group]: { draft: rows, saved: all[chart]?.[group]?.saved ?? exported } } }))
}
export function saveCihDemographics(chart: string) {
  charts.set(all => ({ ...all, [chart]: Object.fromEntries(Object.entries(all[chart] ?? {}).map(([key, entry]) => [key, { draft: entry.draft, saved: entry.draft }])) }))
}
export function undoCihDemographics(chart: string) {
  charts.set(all => ({ ...all, [chart]: Object.fromEntries(Object.entries(all[chart] ?? {}).map(([key, entry]) => [key, { draft: entry.saved, saved: entry.saved }])) }))
}
export function cihGroupSaved(chart: string, group: CihGroup) {
  const entry = charts.get()[chart]?.[group]
  return !entry || JSON.stringify(entry.draft) === JSON.stringify(entry.saved)
}
export function cihValidConnection(r: MoisRecord) {
  if(!r.dtm_start)return false
  if(r.cih_source_cheatsites265==='186024165')return cheat265ResidualValidConnection(r)
  if(r.cih_source_harbour_connection==='273057318'&&!r.str_connection_type&&r.str_provider_source==='CLINIC'&&r.str_provider==='HBC 1 RUP'&&r.cih_lookup_selected==='Y')return true
  if(r.cih_phaseii==='Y'&&r.cih_phaseii_chart==='900218'&&(!r.str_provider_source||r.str_connection_type==='ABLIA'&&r.str_provider_source==='Individual(EXT)')&&((r.str_connection_type==='ABLIA'&&r.str_provider==='JANE SMITH')||(r.str_connection_type==='IPT'&&r.str_provider==='IPT 1 MHAC 1 PRG'&&r.cih_lookup_selected==='Y')))return true
  if(r.cih_source_hfc==='212273901'&&r.str_connection_type==='HFC-PRG'&&r.str_provider_source==='Clinic'&&r.str_provider==='HEART FUNCTION CLINIC - PRINCE GEORGE'&&r.cih_lookup_selected==='Y')return true
  if(r.cih_maternity_source==='Y'&&r.cih_lookup_selected==='Y'&&((r.str_connection_type==='MATERNITY'&&['Organization (INT)','Org Role (INT)'].includes(r.str_provider_source??''))||(r.str_connection_type==='PG MAT'&&['Org Role (INT)','Provider (INT)'].includes(r.str_provider_source??''))))return !!r.str_provider
  if(r.str_connection_type==='SW')return !!r.str_provider&&!!r.str_note
  if(r.cih_lookup_selected!=='Y')return false
  if(r.cih_source_mhk==='Y'&&r.str_connection_type==='PRIMARY'&&r.str_provider_source==='Provider (INT)'&&r.str_provider==='DOCTOR, TEST')return true
  if(r.str_connection_type==='PRIMARY'&&r.str_provider_source==='Clinic'&&r.str_provider==='Palliative Primary Care Clinic')return true
  const resources:Record<string,string[]>= {'Kidney Care':['INDIVIDUAL (INT)'],'PHYSIO':['INDIVIDUAL (INT)'],MHSU:['Organization (INT)','Org Role (INT)','Organization Role'],NGC:['Organization (INT)'],PHARMACY:['Organization (EXT)'],PCIPT:['Organization (INT)','Organization Role','Org Role (INT)'],PRIMARY:['External Provider','Provider (EXT)'],DENTIST:['External Provider','Provider (EXT)'],PSYCH:['External Provider','Provider (EXT)'],OOJ:['External Provider','Provider (EXT)'],SELF:['External Provider','Provider (EXT)'],SCHOOL:['Organization (EXT)','Organization (INT)'],Audiology:['Clinic'],ABORG:['Organization (EXT)'],FNRESERVE:['Organization (EXT)'],UNIVERSITY:['Organization (EXT)'],COLLEGE:['Organization (EXT)'],'SECONDARY SCHOOL':['Organization (EXT)'],'ELEMENTARY SCHOOL':['Organization (EXT)']}
  return resources[r.str_connection_type??'']?.includes(r.str_provider_source??'')??false
}
export function cihEndedConnection(r: MoisRecord) {
  return !!r.dtm_end && !!r.str_stop_code_term && r.str_include_demo !== 'Y' && r.str_member_care_team !== 'Y'
}
export function cihStoppedService(r: MoisRecord) { return !!r.dtm_end && !!r.str_stop_code_term }
/** Explicit opt-in fixture; never fills a missing record on an arbitrary chart. */
export function seedCihDemographics(chart: string) {
  const connections = [
    { id_connection: 'cih-connection-1', str_connection_type: 'PCIPT', str_provider_source: 'Organization (INT)', str_provider: 'PCIPT 1 PRG', dtm_start: '2026.08.01', str_include_demo: 'Y', str_member_care_team: 'Y', cih_lookup_selected: 'N' },
    { id_connection: 'cih-connection-2', str_connection_type: 'HOME SUPPORT', str_provider_source: 'Organization (INT)', str_provider: 'TRAINING HOME SUPPORT', dtm_start: '2026.08.01', str_include_demo: 'Y', str_member_care_team: 'Y', cih_lookup_selected: 'Y' },
  ]
  const services = [
    { id_chart_service: 'cih-service-1', str_service_code_term: 'HOME CARE NURSING', str_service_mrp: 'TRAINING NURSE', dtm_start: '2026.08.01', str_include_demo: 'Y', cih_source: 'NH.Service List' },
    { id_chart_service: 'cih-service-2', str_service_code_term: 'HOME CARE NURSING', str_service_mrp: 'TRAINING NURSE', dtm_start: '2026.08.05', str_include_demo: 'Y', cih_source: 'NH.Service List' },
  ]
  const events = [
    { id_service_event: 'cih-event-1', id_chart_service: 'cih-service-1', id_encounter: 'cih-encounter-1', dtm_start: '2026.08.01', str_service_code_term: 'CLIENT ASSESSMENT', str_phase: 'Initial', cih_source: 'NH.Service List' },
    { id_service_event: 'cih-event-2', id_chart_service: 'cih-service-2', id_encounter: 'cih-encounter-2', dtm_start: '2026.08.05', str_service_code_term: 'CLIENT EDUCATION', str_phase: 'Initial', cih_source: 'NH.Service List' },
  ]
  charts.set(all => ({ ...all, [chart]: { connection: { draft: connections, saved: connections }, chart_service: { draft: services, saved: services }, service_event: { draft: events, saved: events } } }))
}
export const resetCihDemographics = charts.reset
