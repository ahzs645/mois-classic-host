import {createStore} from './sessionStore'
import {cihOrders} from './cih-order-records'
import type {SessionEncounter} from '../host/encounterArea'
export type CihHistoricalConsult={id:string;chart:string;refer:string;seen:string;by:string;seenBy:string;description:string;report:string;code:string;encounterId:string;orderId:string}
export const CIH_HISTORICAL_CONSULT_REPORT='Provided fictional administrative correspondence returned from the referral. No clinical finding or diagnostic code is supplied.'
export const cihHistoricalConsults=createStore<CihHistoricalConsult[]>([])
export function cihHistoricalConsultDraft(chart:string):CihHistoricalConsult{return{id:'',chart,refer:'',seen:'',by:'',seenBy:'',description:'',report:'',code:'',encounterId:'',orderId:''}}
export function saveCihHistoricalConsult(record:CihHistoricalConsult){
 if(record.chart!=='900149'||!record.refer||!record.seen||!record.by.trim()||!record.seenBy.trim()||!record.description.trim()||!record.report.trim()||record.code)return false
 const id=record.id||'historical-consult-'+(cihHistoricalConsults.get().length+1)
 cihHistoricalConsults.set(all=>[{...record,id},...all.filter(r=>r.id!==id)]);return true
}
export function linkCihHistoricalConsultEncounter(chart:string,id:string,encounter:string,actual:readonly SessionEncounter[]){
 if(!actual.some(r=>r.id===encounter)||!cihHistoricalConsults.get().some(r=>r.id===id&&r.chart===chart))return false
 cihHistoricalConsults.set(all=>all.map(r=>r.id===id&&r.chart===chart?{...r,encounterId:encounter}:r));return true
}
export function linkCihHistoricalConsultOrder(chart:string,id:string,orderId:string){
 if(!cihOrders(null,chart).some(r=>r.id_order===orderId)||!cihHistoricalConsults.get().some(r=>r.id===id&&r.chart===chart))return false
 cihHistoricalConsults.set(all=>all.map(r=>r.id===id&&r.chart===chart?{...r,orderId}:r));return true
}
