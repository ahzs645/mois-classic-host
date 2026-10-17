import {validHistoricalWaitProcedures,historicalWaitProcedureMatch,type HistoricalWaitProcedure} from './cih-waitlist-procedure-contract'
import { createStore } from './sessionStore'
import type { HostPatient } from '../host/types'
export type HistoricalWait = { id:string; mode:'provider'|'resource'; chart:string; first:string; last:string; added:string; list:string; reason:string; contact:string; unavailable:string; correspondence:string; procedures?:HistoricalWaitProcedure[] }
export type HistoricalAlert = { id:string; chart:string; start:string; end:string; code:string; quick:string; comment:string }
export const historicalAdmin = createStore(()=>({ waits:[] as HistoricalWait[], alerts:[] as HistoricalAlert[] }))
export const HISTORICAL_WAIT_REASON='Fictional administrative appointment request received; no urgency or clinical priority inferred.'
export const HISTORICAL_WAIT_CONTACT='555-0106'
export const HISTORICAL_WAIT_UNAVAILABLE='2026.09.20–2026.09.22 — fictional client reports unavailable.'
export const HISTORICAL_WAIT_CORRESPONDENCE='2026.09.18 — fictional administrative contact recorded; no real outreach.'
export const HISTORICAL_ALERT_QUICK='Fictional source-authorized chart access.'
export const HISTORICAL_ALERT_COMMENT='Local training documentation only; supplied access-reason code retained.'
export function validHistoricalDate(value:string){const v=value.replaceAll('.','-');return /^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(Date.parse(v+'T00:00:00Z'))&&new Date(v+'T00:00:00Z').toISOString().slice(0,10)===v}
export function saveHistoricalWait(draft:HistoricalWait,patient:HostPatient){
 if(!validHistoricalWaitProcedures(draft.procedures)||!validHistoricalDate(draft.added)||!draft.first.trim()||!draft.last.trim()||!draft.reason.trim()||!draft.list||(draft.chart&&draft.chart!==patient.chart))return false
 historicalAdmin.set(s=>({...s,waits:[...s.waits.filter(r=>r.id!==draft.id),{...draft}]}));return true
}
export function saveHistoricalAlert(draft:HistoricalAlert,chart:string){
 if(draft.chart!==chart||!validHistoricalDate(draft.start)||!validHistoricalDate(draft.end)||draft.start>draft.end||!['AUDIT','COC','COLLATERAL','INVESTIGATION'].includes(draft.code))return false
 historicalAdmin.set(s=>({...s,alerts:[...s.alerts.filter(r=>r.id!==draft.id),{...draft}]}));return true
}
export function historicalWaitOutcomes(mode:HistoricalWait['mode'],patient:HostPatient){const rows=historicalAdmin.get().waits.filter(r=>r.mode===mode);return {cihHistoricalWaitProceduresSaved:rows.some(r=>r.chart===patient.chart&&historicalWaitProcedureMatch(r.procedures)),cihHistoricalWaitCount:rows.length,cihHistoricalWaitLinked:rows.some(r=>r.chart===patient.chart&&r.first===patient.first&&r.last===patient.last&&r.added==='2026.09.17'&&r.list==='NURSING SERVICES'&&r.reason===HISTORICAL_WAIT_REASON),cihHistoricalWaitFreeText:rows.some(r=>!r.chart&&r.first==='WAITLIST'&&r.last==='TRAINING'&&r.contact===HISTORICAL_WAIT_CONTACT),cihHistoricalWaitDetails:rows.some(r=>r.chart===patient.chart&&r.unavailable===HISTORICAL_WAIT_UNAVAILABLE&&r.correspondence===HISTORICAL_WAIT_CORRESPONDENCE)}}
export function historicalAlertOutcomes(chart:string){const rows=historicalAdmin.get().alerts.filter(r=>r.chart===chart);return {cihHistoricalAlertCount:rows.length,...Object.fromEntries(['AUDIT','COC','COLLATERAL','INVESTIGATION'].map(code=>['cihHistoricalAlert'+code,rows.some(r=>r.code===code&&r.start==='2026.09.18'&&r.end==='2026.09.18'&&r.quick===HISTORICAL_ALERT_QUICK&&r.comment===HISTORICAL_ALERT_COMMENT)]))}}
