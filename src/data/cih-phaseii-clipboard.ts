import {createStore} from './sessionStore'
import {isPhaseIICompositions,PHASEII_GOAL,PHASEII_ACTION} from './cih-phaseii-compositions'
import {carePlanSnapshotText,type CarePlanRow} from './carePlanRows'
import type {ChartPatient} from './patient-context'
import type {EncounterSession} from '../host/encounterArea'
export const phaseIIClipboard=createStore(()=>({chart:'',text:'',sourcePage:'',copiedAt:'',sessions:{} as Record<string,EncounterSession>}))
/** Local training clipboard contains only the actual rendered same-chart summary.
 * Copy is explicit; a later change to the plan does not silently rewrite it. */
export function copyPhaseIICarePlan(patient:ChartPatient,rows:CarePlanRow[],letterhead:string[]){if(!isPhaseIICompositions(patient.chart))return false;const text=carePlanSnapshotText(rows,patient,'2026.09.18',letterhead);phaseIIClipboard.set(s=>({...s,chart:patient.chart,text,sourcePage:'17538410',copiedAt:'2026.09.18'}));return true}
export function phaseIICarePlanClipboard(chart:string){const s=phaseIIClipboard.get();return isPhaseIICompositions(chart)&&s.chart===chart&&s.sourcePage==='17538410'?s.text:''}
export function publishPhaseIINoteSession(chart:string,session:EncounterSession){if(!isPhaseIICompositions(chart))return;const previous=phaseIIClipboard.get().sessions[chart];if(previous&&JSON.stringify(previous)===JSON.stringify(session))return;phaseIIClipboard.set(s=>({...s,sessions:{...s.sessions,[chart]:session}}))}
export function phaseIICopyOutcomes(chart:string):Record<string,boolean>{if(!isPhaseIICompositions(chart))return{};const s=phaseIIClipboard.get(),text=phaseIICarePlanClipboard(chart),sourcePlan=!!text&&text.includes('CONGESTIVE HEART FAILURE')&&text.includes(PHASEII_GOAL)&&text.includes(PHASEII_ACTION),savedNotes=s.sessions[chart]?.notes??{};return{cihPhaseIICarePlanCopied:sourcePlan,cihPhaseIICarePlanPastedSavedNote:sourcePlan&&Object.entries(savedNotes).some(([id,notes])=>s.sessions[chart]?.saved.some(e=>e.id===id)&&notes.some(n=>!!n.key&&!!n.created&&!n.complete&&n.text.includes(text))),cihPhaseIICarePlanClipboardExternal:false}}
