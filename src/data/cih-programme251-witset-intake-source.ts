import type {MoisRecord} from './charts'
import {censusInitialEncounterSession} from './cih-census-encounters'
import {programme251,isProgramme251} from './cih-programme251-source'
import {cihOrders} from './cih-order-records'
import {cihOrderWorkflowChildren} from './cih-order-workflow'
import {cihRows,cihGroupSaved} from '../screens/cih-demographics-session'
import {WITSET251_INTAKE_FIXTURE,WITSET251_INTAKE_DESCRIPTION,WITSET251_CONTACT_NOTE} from './cih-programme251-witset-intake-contract'
export const isWitset251Intake=(chart:string)=>isProgramme251(chart)&&programme251.get().fixture===WITSET251_INTAKE_FIXTURE
export function witset251IntakeSnapshot(chart='900251'):Record<string,boolean>{if(!isWitset251Intake(chart))return{};const orders=cihOrders(null,chart),order=orders.find(r=>r.id_chart===chart&&r.id_encounter==='500001'&&r.str_order_type==='CONSULTATION'&&r.str_order_by==='SELF'&&r.str_performed_by==='VST 1 WIT'&&r.str_assignedto==='VST 1 WIT'&&r.str_description===WITSET251_INTAKE_DESCRIPTION&&!r.str_code&&r.str_priority_code==='ROUTINE'&&r.str_status==='CONTACT ATTEMPTED'&&r.cih_workflow_profile==='Y'),children=cihOrderWorkflowChildren(chart,order?.id_order??''),saved=orders.length===1&&!!order&&children.notes.some(n=>n.note===WITSET251_CONTACT_NOTE)&&children.history.some(h=>h.field==='Status'&&h.to==='CONTACT ATTEMPTED'),rows=cihRows(chart,'connection',[],true),connection=rows.find(r=>r.str_connection_type==='VISITING'&&r.str_provider_source==='Organization (INT)'&&r.str_provider==='VST 1 WIT'&&r.dtm_start==='2026.09.18'&&!r.dtm_end&&r.cih_lookup_selected==='Y');return{programme251WitsetIncomingOrderSaved:saved,programme251WitsetNewVisitingConnectionSaved:saved&&cihGroupSaved(chart,'connection')&&rows.length===1&&!!connection}}

export function witset251IntakeMetadata(chart:string):Partial<MoisRecord>{return isWitset251Intake(chart)&&censusInitialEncounterSession(chart)?.saved.some(r=>r.id==='500001')?{id_chart:chart,id_encounter:'500001',cih_source_page:'312443147'}:{}}
