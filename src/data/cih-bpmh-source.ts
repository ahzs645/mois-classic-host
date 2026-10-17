import {cihOrders} from './cih-order-records'
import type {UniversalSearchRow} from './encounterPickers'
import type {MoisRecord} from './charts'
import {orderStatusWord} from './orderVocab'
export const CIH_BPMH_ORDER_CODES:UniversalSearchRow[]=[{term:'REVIEW OF MEDICATION',code:'182863005',system:'SNOMED-CT',category:'',alternates:[],sets:[]},{term:'BEST POSSIBLE MEDICATION HISTORY',code:'PC01',system:'NH.SERVICE',category:'',alternates:[],sets:[]}]
/** Source97911356 supplies the code alternatives; other clinical content
 * and vendor identifiers are not invented. Directory targets are fictional. */
export function cihBpmhOrderSnapshot(record:MoisRecord|undefined){const valid=!!record?.id_order&&record.str_order_type==='CONSULTATION'&&['182863005','PC01'].includes(record.str_code??'')&&record.str_order_by==='TRAINING CLINICIAN'&&record.str_performed_by==='TRAINING BPMH TEAM'&&record.str_assignedto==='TRAINING BPMH TEAM';return{cihBpmhOrderSaved:valid,cihBpmhSnomedOrderSaved:valid&&record?.str_code==='182863005',cihBpmhServiceOrderSaved:valid&&record?.str_code==='PC01',cihBpmhOrderCompleted:valid&&orderStatusWord(record?.str_status)==='COMPLETED'}}

/** Grade actual saved episode/event/order relationships, never entered notes. */
export function cihBpmhServiceSnapshot(chart:string,episodes:MoisRecord[],events:MoisRecord[]){
 const orders=cihOrders(null,chart)
 const valid=(episodeCode:string,eventCode:string)=>chart==='900139'&&events.some(event=>event.cih_event_code===eventCode&&!!event.id_encounter&&episodes.some(episode=>episode.id_chart_service===event.id_chart_service&&episode.cih_episode_code===episodeCode))
 const linked=chart==='900139'&&events.some(event=>{
  if(!['ACT164','ACT14'].includes(event.cih_event_code??''))return false
  try{return (JSON.parse(event.cih_linked_orders??'[]') as {id?:string}[]).some(link=>orders.some(order=>order.id_order===link.id&&cihBpmhOrderSnapshot(order).cihBpmhOrderSaved))}catch{return false}
 })
 return {cihBpmhPc01Act164Saved:valid('PC01','ACT164'),cihBpmhPc02Act14Saved:valid('PC02','ACT14'),cihBpmhServiceOrderLinked:linked}
}

export const CIH_BPMH_NOTE='Fictional clinician documents completed BPMH and allergy review on2026.09.18. Transcription only: no medication list, discrepancy resolution, clinical assessment or external PharmaNet access is inferred.'
export function cihBpmhNoteSnapshot(chart:string,notes:{text:string;complete:boolean;created:string}[]){return {cihBpmhProgressNoteSaved:chart==='900139'&&notes.some(note=>note.text===CIH_BPMH_NOTE&&note.complete&&!!note.created)}}
