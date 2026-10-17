import {cihRcdSource} from './cih-rcd-source'
import {orderStatusWord} from './orderVocab'
import type {BasketRow} from './basket'
import type {MoisRecord} from './charts'
import {CIH_CLINICAL_PATIENTS} from './cih-clinical-patients'
import {CURRENT_USER} from './tasks'
/** Source105252328 requests acknowledgement from a saved PH01 order.
 * Production directory/routing IDs were not exported. The local rehearsal
 * exposes this real saved request to its fictional creator and named assignee. */
export function cihPublicHealthOrderRows(node:string,records:Record<string,MoisRecord[]>):BasketRow[]{
 if(node!=='ws-orders')return[]
 return Object.entries(records).flatMap(([chart,orders])=>orders.filter(r=>(r.cih_publichealth_ack==='Y'&&r.str_code==='PH01')||(r.str_assignedto==='TRAINING CCH TEAM'&&r.str_code==='MHSU94')).map(r=>{
  const patient=Object.values(CIH_CLINICAL_PATIENTS).find(p=>p.chart===chart)
  return {ra:'0',t:'A',chart,patient:patient?`${patient.last}, ${patient.first}`:'FICTIONAL TRAINING',age:'',status:cihRcdSource.get()[chart]?.role==='coordinator'?orderStatusWord(r.str_status):'In Process',ordDate:(r.dtm_ord_date??'').replaceAll('/','.').slice(2),orderedBy:r.str_order_by??'',orderType:r.str_order_type??'',src:'INT',description:r.str_description??'',referredTo:r.str_performed_by??'',recordId:`${r.str_code==='MHSU94'?'cih-cch-order':'cih-publichealth-order'}-${r.id_order}`,sourceOrderId:r.id_order??'',report:r.str_note??'',ir:'',assignee:r.str_assignedto??'',owners:`${CURRENT_USER.name};${r.str_assignedto??''}`,clip:'-'} as BasketRow
 }))
}
export const cihPublicHealthOrderRow=(r:BasketRow)=>String(r.recordId??'').startsWith('cih-publichealth-order-')||String(r.recordId??'').startsWith('cih-cch-order-')
