import {createStore} from './sessionStore'
import {cihRecallCanTrigger,cihRecallSuccessor,type CihRecallRow} from './cih-recalls'
import type {OpeningReminder} from './opening-reminders'
export interface CihRecallSession {draft:CihRecallRow[];saved:CihRecallRow[]}
export const EMPTY_CIH_RECALL_ROWS:CihRecallRow[]=[]
export const cihSavedRecallStore=createStore<Record<string,CihRecallSession>>({})
export function publishCihSavedRecalls(chart:string,rows:CihRecallRow[]):void {cihSavedRecallStore.set(all=>({...all,[chart]:{draft:rows,saved:rows}}))}
export function setCihRecallDraft(chart:string,rows:CihRecallRow[]):void {cihSavedRecallStore.set(all=>({...all,[chart]:{draft:rows,saved:all[chart]?.saved??EMPTY_CIH_RECALL_ROWS}}))}
export function dueCihSavedRecalls(chart:string,event:string,today:string):OpeningReminder[]{return (cihSavedRecallStore.get()[chart]?.saved??[]).filter(row=>cihRecallCanTrigger(row,event,today)).map(row=>({code:row.code!,reminder:row.note??'',level:'PATIENT',due:row.due!,note:row.detail??'',recallKey:row.key}))}
export function stopCihSavedRecall(chart:string,key:string,today:string,value=true):boolean {
 const session=cihSavedRecallStore.get()[chart];const record=session?.saved.find(row=>row.key===key);if(!session||!record)return false
 if((record.stop==='Y')===value)return true
 const rows=session.saved.map(row=>row===record?{...row,stop:value?'Y':'',saved:'saved'}:row);const stopped=rows.find(row=>row.key===key)!
 if(value){const next=cihRecallSuccessor(stopped,today);if(next){stopped.recurred='Y';rows.push({...next,key:`${key}-successor-${rows.length+1}`,successor:'Y'})}}
 publishCihSavedRecalls(chart,rows);return true
}
