import {createStore} from './sessionStore'
import {cihRegistrationStore} from './cih-registration-session'
import {MERGE_PRACTICE_ENCOUNTERS} from './cih-merge-practice-contract'
import type {MergePracticePair} from './cih-merge-practice-model'
export const mergePracticeSource=createStore<{enabled:boolean;adopted:boolean;clinicianReconciled:boolean;before:MergePracticePair|null;after:MergePracticePair|null;phase:'preparing'|'merged'|'rolled-back';logViewed:boolean;error:string}>(()=>({enabled:false,adopted:false,clinicianReconciled:true,before:null,after:null,phase:'preparing',logViewed:false,error:''}))
/** Prerequisites are explicitly supplied fictional authorization/reconciliation
 * facts. No local UI purports to approve a real merge or clinical reconciliation. */
export function enableMergePractice(){mergePracticeSource.set(s=>({...s,enabled:true}))}
export function mergePracticeCharts(){return mergePracticeSource.get().enabled?cihRegistrationStore.get().slice(0,2).map(patient=>patient.chart):[]}
export function mergePracticeEncounterId(chart:string,savedCount:number){const index=mergePracticeCharts().indexOf(chart);return index<0?undefined:String(Number(MERGE_PRACTICE_ENCOUNTERS[index]!)+savedCount)}
export function mergePracticeFormId(chart:string,id:string){return mergePracticeCharts().includes(chart)?`${chart}:${id}`:id}
export function markMergePracticeLogViewed(){const state=mergePracticeSource.get();if(state.enabled&&state.phase==='merged'&&!state.logViewed)mergePracticeSource.set({...state,logViewed:true})}
