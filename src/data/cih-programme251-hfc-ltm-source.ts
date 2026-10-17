import type {Med,MedSession} from '../screens/medication-model'
import {createStore} from './sessionStore'
import {isProgramme251Hfc,programme251} from './cih-programme251-source'
import {cihOrders} from './cih-order-records'
import {HFC251_ORDER} from './cih-programme251-contract'
import {HFC251_LTM_FIXTURE,HFC251_LTM_LITERAL,HFC251_LTM_NOTE} from './cih-programme251-hfc-ltm-contract'
export const hfc251LtmState=createStore<{session:MedSession|null}>({session:null})
export const isHfc251Ltm=(chart:string)=>isProgramme251Hfc(chart)&&programme251.get().fixture===HFC251_LTM_FIXTURE
export function projectHfc251Ltm(chart:string,session:MedSession){if(isHfc251Ltm(chart)&&hfc251LtmState.get().session!==session)hfc251LtmState.set({session})}
export function hfc251LtmRows(chart:string){const s=isHfc251Ltm(chart)?hfc251LtmState.get().session:null;return s?s.ltmAdded.filter(r=>!s.deleted.includes(r.id)):[]}
export function validHfc251Ltm(chart:string,med:Med){return !isHfc251Ltm(chart)||med.med===HFC251_LTM_LITERAL&&med.generic===HFC251_LTM_LITERAL&&!med.cdic&&!med.atc&&!med.dose&&!med.amount&&!med.dispense&&med.doses.length===0&&!med.orderBy&&!med.indic&&!med.comment&&med.office===HFC251_LTM_NOTE&&med.type==='Hx'&&!med.order&&!med.end}
export function hfc251LtmOutcomes(chart:string):Record<string,boolean>{if(!isHfc251Ltm(chart))return{};const rows=hfc251LtmRows(chart),row=rows.find(r=>validHfc251Ltm(chart,r)&&!!r.modified&&!!r.created),s=hfc251LtmState.get().session,orders=cihOrders(null,chart),original=orders.find(r=>r.id_order===HFC251_ORDER&&r.id_chart===chart&&r.id_encounter==='500001'&&r.str_code==='PC03'&&r.str_status==='IP');return{programme251HfcProvidedMedicationStatusSaved:rows.length===1&&!!row&&s?.rxAdded.length===0,programme251HfcMedicationProductAndDoseRemainUnprovided:rows.length===1&&!!row,programme251HfcMedicationOriginalOrderRetained:orders.length===1&&!!original}}
