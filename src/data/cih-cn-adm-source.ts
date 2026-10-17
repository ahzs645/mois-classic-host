import {createStore} from './sessionStore'
import {dayRows,schedulerStore,stampOf,type DayRow} from './schedulerStore'
import {CN_ADM_CHART,CN_ADM_PROVIDER,CN_ADM_REASON,CN_ADM_DATES,CN_ADM_FINAL_REASON} from './cih-cn-adm-contract'
/** A Save acknowledgement records the actual row values, not a synthetic
 * outcome. Later edits invalidate this acknowledgement until Save is used. */
export const cnAdmSavedRows=createStore<Record<string,string>>({})
export const cnAdmCopies=createStore<{sourceKey:string;targetKey:string;sourceDate:string;targetDate:string}[]>([])
const fingerprint=(row:DayRow)=>JSON.stringify([row.chart,row.code,row.mode,row.n,row.hr,row.mn,row.reason])
export function commitCnAdmDay(chart:string,provider:string,offset:number){
 if(chart!==CN_ADM_CHART)return
 const actual=dayRows(schedulerStore.get(),provider,offset).filter(row=>row.chart===chart)
 cnAdmSavedRows.set(previous=>({...previous,...Object.fromEntries(actual.map(row=>[row.key,fingerprint(row)]))}))
}
/** Called only by the native source-edition confirmation's Yes. The generic
 * Scheduler still owns the saved copied rows and preserves the source row. */
export function confirmCnAdmCopy(key:string,to:{provider:string;offset:number;hr:string;mn:string},move:boolean){
 const before=schedulerStore.get(),from=before.added.find(entry=>entry.key===key)
 if(!from||from.row.chart!==CN_ADM_CHART||before.removed.includes(key))return
 schedulerStore.copyMoveAppointment(key,to,move)
 const after=schedulerStore.get(),target=after.added.find(entry=>!before.added.some(old=>old.key===entry.key))
 if(!target)return
 if(!move)cnAdmCopies.set(rows=>[...rows,{sourceKey:key,targetKey:target.key,sourceDate:stampOf(from.offset),targetDate:stampOf(target.offset)}])
 commitCnAdmDay(CN_ADM_CHART,target.provider,target.offset)
 return target.key
}
export function cnAdmOutcomes(chart:string):Record<string,boolean|number>{
 if(chart!==CN_ADM_CHART)return{}
 const state=schedulerStore.get(),entries=state.added.filter(entry=>entry.row.chart===chart&&!state.removed.includes(entry.key))
 const matches=(date:string,reason:string)=>entries.filter(entry=>entry.provider===CN_ADM_PROVIDER&&stampOf(entry.offset)===date).filter(entry=>{
  const row=dayRows(state,entry.provider,entry.offset).find(row=>row.key===entry.key)
  return !!row&&row.hr==='00'&&row.mn==='00'&&row.code==='R'&&row.mode==='TL'&&row.n==='4'&&row.reason===reason&&cnAdmSavedRows.get()[row.key]===fingerprint(row)
 })
 const initial=matches(CN_ADM_DATES[0],CN_ADM_REASON),middle=matches(CN_ADM_DATES[1],CN_ADM_REASON),final=matches(CN_ADM_DATES[2],CN_ADM_FINAL_REASON)
 const linked=(from:string,to:string)=>cnAdmCopies.get().some(copy=>copy.sourceDate===from&&copy.targetDate===to&&entries.some(entry=>entry.key===copy.sourceKey)&&entries.some(entry=>entry.key===copy.targetKey))
 return {cihCnAdmInitialSaved:initial.length===1&&initial[0]?.kind==='booked',cihCnAdmNextCopySaved:middle.length===1&&linked(CN_ADM_DATES[0],CN_ADM_DATES[1])&&initial.length===1,cihCnAdmThreeDatesSaved:entries.length===3&&initial.length===1&&middle.length===1&&matches(CN_ADM_DATES[2],CN_ADM_REASON).length===1&&linked(CN_ADM_DATES[1],CN_ADM_DATES[2]),cihCnAdmFinalSaved:final.length===1&&middle.length===1&&initial.length===1&&linked(CN_ADM_DATES[0],CN_ADM_DATES[1])&&linked(CN_ADM_DATES[1],CN_ADM_DATES[2])&&entries.length===3,cihCnAdmActualAppointmentCount:entries.length}
}
