import type { MoisChartExport, MoisRecord } from './charts'
import { createStore } from './sessionStore'
/** Global chart Conditions only. Service-event indications are deliberately
 * held by the separate service-event records, as documented in70471976. */
const healthIssues=createStore<Record<string,MoisRecord[]>>({})
export const useCihHealthIssueState=healthIssues.use
export function cihHealthIssueRecords(data:MoisChartExport|null,chart:string,state=healthIssues.get()):MoisRecord[]{
 const local=state[chart]??[]
 return [...local,...(data?.health_issue??[]).filter(r=>!local.some(x=>x.id_health_issue===r.id_health_issue))]
}
export function saveCihHealthIssue(chart:string,record:MoisRecord){healthIssues.set(s=>({...s,[chart]:[record,...(s[chart]??[]).filter(r=>r.id_health_issue!==record.id_health_issue)]}))}
export const resetCihHealthIssues=healthIssues.reset

/** Source summary hyperlinks remember only an actual saved condition in this chart. */
const selection=createStore<Record<string,string>>({})
export const cihSelectedHealthCondition=(chart:string)=>selection.get()[chart]??''
export function selectCihHealthCondition(chart:string,id:string){if((healthIssues.get()[chart]??[]).some(r=>r.id_health_issue===id))selection.set(s=>({...s,[chart]:id}))}

/** Source-only chart merge transaction replaces the actual local rows; the
 * transaction retains originals and refuses rollback over later saved edits. */
export function replaceCihHealthIssues(chart:string,records:MoisRecord[]){healthIssues.set(state=>({...state,[chart]:structuredClone(records)}))}
