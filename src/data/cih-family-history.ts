import {createStore} from './sessionStore'
import type {Patient} from './patients'
export interface CihFamilyRecord {id:string;chart:string;linkedChart:string;name:string;relationship:string;condition:string;archived:boolean;deletionReason:string}
export const cihFamilyStore=createStore<CihFamilyRecord[]>([])
export function saveCihFamilyRecord(record:CihFamilyRecord,roster:Patient[],allowUnnamed=false):boolean {
 if(!record.chart||!roster.some(p=>p.chart===record.chart)||(!record.name.trim()&&!(allowUnnamed&&!record.linkedChart&&record.relationship==='GRANDMOTHER'))||!record.relationship.trim()||record.chart===record.linkedChart)return false
 if(record.linkedChart&&!roster.some(p=>p.chart===record.linkedChart))return false
 const rows=cihFamilyStore.get();if(rows.some(r=>r.chart===record.chart&&!r.archived&&r.id!==record.id&&record.linkedChart&&r.linkedChart===record.linkedChart))return false
 cihFamilyStore.set([...rows.filter(r=>r.id!==record.id),{...record,archived:false,deletionReason:''}]);return true
}
export function archiveCihFamilyRecord(chart:string,id:string,reason:string):boolean {
 if(!reason.trim())return false
 const rows=cihFamilyStore.get();const row=rows.find(r=>r.id===id&&r.chart===chart&&!r.archived);if(!row)return false
 cihFamilyStore.set(rows.map(r=>r===row?{...r,archived:true,deletionReason:reason.trim()}:r));return true
}
export function cihFamilyOutcomes(chart:string):Record<string,boolean|number> {
 const all=cihFamilyStore.get(),own=all.filter(r=>r.chart===chart&&!r.archived),indexed=own.filter(r=>r.linkedChart),archived=all.filter(r=>r.archived)
 const removed = archived.filter(r=>r.chart===chart && !!r.deletionReason)
 return {
  cihFamilyRemovedChildLink:removed.some(r=>r.chart==='900001' && r.linkedChart==='87288' && r.relationship==='MOTHER'),
  cihFamilyRemovedParentLink:removed.some(r=>r.chart==='87288' && r.linkedChart==='900001' && r.relationship==='DAUGHTER'),
  cihFamilyManualParentSaved:own.some(r=>!r.linkedChart && r.relationship==='FATHER' && r.name==='TRAINING SECOND PARENT'),
  cihFamilyManualParentRemoved:removed.some(r=>!r.linkedChart && r.relationship==='FATHER' && r.name==='TRAINING SECOND PARENT'),
  cihFamilyCount:own.length,cihFamilyIndexed:indexed.length,cihFamilyManual:own.filter(r=>!r.linkedChart).length,cihFamilyReciprocal:indexed.some(r=>all.some(reverse=>!reverse.archived&&reverse.chart===r.linkedChart&&reverse.linkedChart===chart&&(({MOTHER:['DAUGHTER','SON','CHILD'],FATHER:['DAUGHTER','SON','CHILD'],DAUGHTER:['MOTHER','FATHER'],SON:['MOTHER','FATHER'],CHILD:['MOTHER','FATHER'],SIBLING:['SIBLING']} as Record<string,string[]>)[r.relationship]??[]).includes(reverse.relationship))),cihFamilyBothUnlinked:archived.some(r=>r.linkedChart&&archived.some(reverse=>reverse.chart===r.linkedChart&&reverse.linkedChart===r.chart )&&!all.some(active=>!active.archived&&((active.chart===r.chart&&active.linkedChart===r.linkedChart)||(active.chart===r.linkedChart&&active.linkedChart===r.chart)))),cihFamilyManualArchived:archived.some(r=>r.chart===chart&&!r.linkedChart&&!!r.deletionReason)}
}
