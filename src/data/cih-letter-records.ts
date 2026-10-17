import {isWdnyChart,wdnyRecordList} from './cih-wdny-source'
import {allergySession,riskItem} from './allergySession'
import type { MoisChartExport } from './charts'
import { recordsForNode } from './chart-records'
import {cihStiSavedRx} from './cih-sti-rx-source'
import {localMeasureRows} from './cih-moved-measures'
import { consultOrders } from './letterFlow'
import { SELECTION_LISTS, type SelectionList } from './letterWriter'

/** Source18290456 Table/Detail choices retain the exact selected rows locally.
 * Export values remain in the document, never in action or snapshot metadata. */
export type CihLetterRecordBlock = { kind:'table'|'detail'; list:SelectionList }
export const CIH_LETTER_SECTION_LIST:Record<string,string>={PRESCRIPTIONS:'PRESCRIPTION LIST',CONSULT:'CONSULT LIST',ENCOUNTERS:'ENCOUNTER LIST','HEALTH ISSUES':'HEALTH ISSUE LIST',IMAGES:'IMAGE LIST','LT MEDS':'LT MEDS LIST',MEASURES:'MEASURE LIST',PROCEDURE:'PROCEDURE LIST',ALLERGIES:'ALLERGY LIST',DOCUMENTS:'DOCUMENT LIST','FAMILY HX':'FAMILY HX LIST'}
export function cihLetterRecordList(key:string,data:MoisChartExport|null,measures:Record<string,string>[],documents:Record<string,string>[],chart?:string):SelectionList {
 if(chart&&isWdnyChart(chart)){const source=wdnyRecordList(key);if(source)return source}
 const rnc=chart==='900167'||chart==='900168'
 if(rnc)measures=[...localMeasureRows(chart),...measures.filter(row=>!localMeasureRows(chart).some(local=>local.id===row.id))]
 const date=(value?:string)=>(value??'').split(' ')[0]!.replace(/\//g,'.')
 const documentRecords=recordsForNode(data,'documents')
 const tick={table:false,detail:false}
 const layout=key==='PRESCRIPTION LIST'?{title:'Prescriptions List',columns:[{key:'table',header:'Table',width:40,check:true},{key:'detail',header:'Detail',width:42,check:true},{key:'date',header:'Date',width:80},{key:'medication',header:'Medication',width:235},{key:'dose',header:'Dose / Frequency',width:240}],rows:[]}:SELECTION_LISTS[key]??{title:key,columns:[{key:'table',header:'Table',width:40,check:true},{key:'detail',header:'Detail',width:42,check:true},{key:'date',header:'Date',width:80},{key:'description',header:'Description',width:440}],rows:[]}
 const rows:SelectionList['rows']=key==='PRESCRIPTION LIST'&&rnc?cihStiSavedRx(chart).filter(r=>!r.voided).map(r=>({...tick,recordKey:r.id,date:r.order,medication:r.med,dose:r.dose,encounter:r.encounter??''}))
 :key==='MEASURE LIST'?measures.map((r,i)=>({...r,recordKey:r.id??`measure-${i}`,date:r.collected??'',test:r.test??'',value:[r.value,r.units].filter(Boolean).join(' '),...tick}))
 :key==='ATTACHMENTS'?documents.map(r=>({...r,select:false,open:''}))
 :key==='BPMH LIST'||key==='LT MEDS LIST'?(data?.medication_lt??[]).map((r,i)=>({...tick,recordKey:r.id_medication_lt??`ltm-${i}`,date:date(r.dtm_start),medication:r.str_medication??r.str_generic_name??'',dose:r.str_dose_freq??'',prescriber:r.str_ordered_by??''}))
 :key==='HEALTH ISSUE LIST'?(data?.health_issue??[]).filter(r=>r.str_sensitive!=='Y').map((r,i)=>({...tick,recordKey:r.id_health_issue??`issue-${i}`,date:date(r.dtm_start),resolved:date(r.dtm_resolve),problem:r.str_problem_name??''}))
 :key==='ALLERGY LIST'?(rnc?[...allergySession(chart).risks.filter(r=>!r.input.stopped).map(r=>riskItem(r).record),...(data?.allergy??[]).filter(r=>!allergySession(chart).risks.some(local=>local.id===r.id_allergy))]:(data?.allergy??[])).map((r,i)=>({...tick,recordKey:r.id_allergy??`allergy-${i}`,date:date(r.dtm_start),substance:r.str_substance??'',reactions:r.str_reactions??''}))
 :key==='CONSULT LIST'?consultOrders(data).map((r,i)=>({...tick,recordKey:r.id_order??`consult-${i}`,date:date(r.dtm_ord_date),description:r.str_description??'',to:r.str_performed_by??''}))
 :key==='DOCUMENT LIST'?documents.map((r,i)=>({...r,...tick,recordKey:documentRecords[i]?.id_document??r.id??`document-${i}`,date:r.date??'',type:r.type??'',note:r.note??''}))
 :key==='ENCOUNTER LIST'?(data?.encounter??[]).map((r,i)=>({...tick,recordKey:r.id_encounter??`encounter-${i}`,date:date(r.dtm_appoint),provider:r.lkp_provider??r.str_attending??'',reason:r.str_appt_note??''}))
 :key==='IMAGE LIST'||key==='PROCEDURE LIST'?(data?.order??[]).filter(r=>key==='IMAGE LIST'?['IMAGING','XRAY'].includes(r.str_order_type??''):r.str_order_type==='PROCEDURE').map((r,i)=>({...tick,recordKey:r.id_order??`order-${i}`,date:date(r.dtm_ord_date),description:r.str_description??''}))
 :[]
 return {...layout,rows:rnc?rows.map(row=>({...row,sourceChart:chart})):rows}
}
export function cihSelectedLetterBlocks(list:SelectionList,rows:SelectionList['rows']):CihLetterRecordBlock[]{
 return (['table','detail'] as const).flatMap(kind=>{const chosen=rows.filter(row=>row[kind]);return chosen.length?[{kind,list:{...list,rows:chosen}}]:[]})
}

/** Source37138408 Select All: stopped records need explicit inclusion. */
export function cihAllLetterBlocks(list:SelectionList,includeStopped=false,includeDetails=false):CihLetterRecordBlock[]{
 const rows=list.rows.filter(row=>includeStopped||!row.resolved&&!row.stopped&&!row.end).map(row=>({...row,table:true,detail:includeDetails}))
 return cihSelectedLetterBlocks(list,rows)
}
