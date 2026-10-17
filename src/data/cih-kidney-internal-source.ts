import type {MoisRecord} from './charts'
import {kidneySource,kidneySourcePapers} from './cih-kidney-source'
import {KIDNEY_CHART,KIDNEY_FILE} from './cih-kidney-source-contract'
import {cihOrders} from './cih-order-records'
import {documentAttachmentBinding} from './cih-document-attachments'
import {cihOrderWorkflowChildren} from './cih-order-workflow'
import {KIDNEY_INTERNAL_PROVIDER,KIDNEY_INTERNAL_BY,KIDNEY_INTERNAL_DATE,KIDNEY_INTERNAL_DESCRIPTION,KIDNEY_INTERNAL_NOTE} from './cih-kidney-internal-contract'
export const isKidneyInternalSource=(chart:string)=>chart===KIDNEY_CHART&&kidneySource.get().enabled&&String(kidneySource.get().kind)==='internal'
export const kidneyInternalMetadata=(chart:string,record:MoisRecord):MoisRecord=>isKidneyInternalSource(chart)?{...record,id_chart:chart,cih_source_page:'24806890',cih_source_artifact:'24806903'}:record
export function kidneyInternalOutcomes(chart:string):Record<string,boolean|number>{if(!isKidneyInternalSource(chart))return{};const orders=cihOrders(null,chart).filter(row=>row.cih_source_artifact==='24806903'),order=orders[0],exact=orders.length===1&&order?.id_chart===chart&&(order.dtm_ord_date??'').replaceAll('/','.')===KIDNEY_INTERNAL_DATE&&order.str_order_type==='CONSULTATION'&&order.str_source==='INT'&&order.str_order_by===KIDNEY_INTERNAL_BY&&order.str_performed_by===KIDNEY_INTERNAL_PROVIDER&&order.cih_kidney_ren10==='Y'&&order.str_description===KIDNEY_INTERNAL_DESCRIPTION&&!order.str_code&&order.str_status==='WAITLISTED',file=order?documentAttachmentBinding(chart,order,undefined,'orders').file:null;return{kidneyInternalOrderSaved:exact,kidneyInternalOrderCount:orders.length,kidneyInternalPdfBound:exact&&file===KIDNEY_FILE&&!!kidneySourcePapers[KIDNEY_FILE],kidneyInternalOfficeNoteSaved:exact&&cihOrderWorkflowChildren(chart,order?.id_order??'').notes.some(note=>note.note===KIDNEY_INTERNAL_NOTE),kidneyInternalNoExternalTransmission:true}}
