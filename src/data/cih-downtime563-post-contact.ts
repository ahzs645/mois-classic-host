import type {MoisRecord} from './charts'
import type {EncounterSession} from '../host/encounterArea'
import type {ScreenReport} from '../host/screen-state'
import {createStore} from './sessionStore'
import {seedCensusEncounter,censusInitialEncounterSession,recordCensusEncounterSession} from './cih-census-encounters'
import {cihEncounterMetadata,saveCihEncounterMetadata,cihEncounterProcedureProfile} from './cihEncounterMetadata'
import {cihOrders,saveCihOrder} from './cih-order-records'
import {cihOrderWorkflowChildren,cihOrderWorkflowProfile} from './cih-order-workflow'
import {cihRows} from '../screens/cih-demographics-session'
import * as C from './cih-downtime563-post-contact-contract'
const same=(a:unknown,b:unknown)=>JSON.stringify(a)===JSON.stringify(b)
type PostState={enabled:boolean;initials:Record<string,EncounterSession>;metadata:Record<string,Record<string,MoisRecord>>;orders:Record<string,MoisRecord[]>;servicePacket:string;previousOpen:boolean;closedAfterSave:boolean;reopened:boolean;lastNode:string;requestReopened:boolean}
export const post563=createStore<PostState>(()=>({enabled:false,initials:{},metadata:{},orders:{},servicePacket:'',previousOpen:false,closedAfterSave:false,reopened:false,lastNode:'',requestReopened:false}))
const charts=[C.POST563_CHART,C.POST563_PEER]
const services=()=>JSON.stringify(charts.map(chart=>({chart,episodes:cihRows(chart,'chart_service',[],true),events:cihRows(chart,'service_event',[],true),episodeDraft:cihRows(chart,'chart_service'),eventDraft:cihRows(chart,'service_event')})))
export const isPost563=(chart:string)=>post563.get().enabled&&charts.includes(chart)
export function enablePost563(){
 const initials:Record<string,EncounterSession>={},metadata:Record<string,Record<string,MoisRecord>>={},orders:Record<string,MoisRecord[]>={}
 for(const chart of charts){
  seedCensusEncounter(chart,'source','PROVIDED DOWNTIME CONTACT')
  const base=censusInitialEncounterSession(chart)!
  // Existing saved notes retain their original foreign author's provenance.
  // Native Save must not treat these as newly authored local drafts.
  const session:EncounterSession={...base,saved:[{...base.saved[0]!,id:C.POST563_ENC,date:C.POST563_DATE,hr:'11',mn:'00',provider:'TECHNICAL SUPPORT',code:'',mode:'',nbr:'12',reason:'PROVIDED DOWNTIME CONTACT',loc:''},{...base.saved[0]!,id:C.POST563_OTHER_ENC,date:C.POST563_DATE,hr:'13',mn:'00',reason:'UNRELATED ORIGINAL CONTACT'}],notes:{[C.POST563_ENC]:[{key:'post563-original-'+chart,author:'SUPPLIED ORIGINAL AUTHOR',createdBy:'SUPPLIED ORIGINAL AUTHOR',created:C.POST563_DATE+' 11:00',text:'Retain this supplied original administrative note unchanged.',complete:false,exported:true}],[C.POST563_OTHER_ENC]:[{key:'post563-peer-'+chart,author:'SUPPLIED ORIGINAL AUTHOR',createdBy:'SUPPLIED ORIGINAL AUTHOR',created:C.POST563_DATE+' 13:00',text:'Unrelated supplied administrative record.',complete:false,exported:true}]}}
  recordCensusEncounterSession(chart,session);initials[chart]=structuredClone(session)
  for(const id of[C.POST563_ENC,C.POST563_OTHER_ENC])saveCihEncounterMetadata(chart,id,{id_encounter:id,dtm_date:C.POST563_DATE,str_appt_note:session.saved.find(row=>row.id===id)?.reason??'',dtm_seen:'',num_seen_hr:'',num_seen_min:'',dtm_discharge:'',num_discharge_hr:'',num_discharge_min:'',num_duration_of_care:''})
  // Native Encounter Save always materializes its existing Visit Reason. Supply
  // that known original value before the witness; never ignore later note edits.
  metadata[chart]=Object.fromEntries([C.POST563_ENC,C.POST563_OTHER_ENC].map(id=>[id,structuredClone(cihEncounterMetadata(chart,id)!)]))
  for(const id of[C.POST563_ORDER,C.POST563_OTHER_ORDER])saveCihOrder(chart,{id_chart:chart,id_order:id,id_encounter:id===C.POST563_ORDER?C.POST563_ENC:C.POST563_OTHER_ENC,str_order_type:'CONSULTATION',str_source:'INT',str_order_by:'SUPPLIED ORIGINAL REFERRER',str_performed_by:'SUPPLIED ORIGINAL TEAM',str_description:id===C.POST563_ORDER?'PROVIDED ADMINISTRATIVE SERVICE REQUEST':'UNRELATED ORIGINAL REQUEST',str_code:'',str_status:'IP',str_assignedto:'',dtm_ord_date:'2019.10.16',str_note:'Retain this original supplied request narrative.',cih_workflow_profile:'Y',cih_source_page:'56362675',cih_source_downtime_post:'Y'})
  orders[chart]=structuredClone(cihOrders(null,chart))
 }
 cihEncounterProcedureProfile.set(true);cihOrderWorkflowProfile.set(true)
 post563.set({enabled:true,initials,metadata,orders,servicePacket:services(),previousOpen:false,closedAfterSave:false,reopened:false,lastNode:'',requestReopened:false})
}
export function post563NoServiceOrCharge(){return post563.get().enabled&&services()===post563.get().servicePacket&&charts.every(chart=>[C.POST563_ENC,C.POST563_OTHER_ENC].every(id=>{const r=cihEncounterMetadata(chart,id)??{};return[1,2,3,4].every(i=>!r['str_diag_code_'+i]&&!r['str_fee_code_'+i]&&!r['num_no_service_'+i])}))}
export function post563OriginalsRetained(){
 const s=post563.get();if(!s.enabled||!post563NoServiceOrCharge())return false
 return charts.every(chart=>{
  const actual=censusInitialEncounterSession(chart),before=s.initials[chart];if(!actual||!before||!same(actual.saved,before.saved)||!same(actual.notes,before.notes))return false
  for(const key of['measureLinks','orderLinks','reviews','attachments','measureRows','wcbForms']as const)if(!same(actual[key],before[key]))return false
  // Only the target's supplied Seen/Discharge stamps and calculated duration
  // may change. Every other metadata key and both foreign/unrelated records
  // must remain byte-for-value identical, including status, notes and unknowns.
  for(const id of[C.POST563_ENC,C.POST563_OTHER_ENC]){
   const previous=s.metadata[chart]?.[id],actualMetadata=cihEncounterMetadata(chart,id)
   if(!previous||!actualMetadata)return false
   const allowed=new Set(chart===C.POST563_CHART&&id===C.POST563_ENC?['dtm_seen','num_seen_hr','num_seen_min','dtm_discharge','num_discharge_hr','num_discharge_min','num_duration_of_care']:[])
   const retained=(record:MoisRecord)=>Object.fromEntries(Object.entries(record).filter(([key])=>!allowed.has(key)))
   if(!same(retained(actualMetadata),retained(previous)))return false
  }
  const originalOrders=s.orders[chart]??[],current=cihOrders(null,chart);if(current.length!==originalOrders.length)return false
  if(!originalOrders.every(original=>{const row=current.find(r=>r.id_order===original.id_order);if(!row)return false;const fixed=()=>{const retain=(record:MoisRecord)=>Object.fromEntries(Object.entries(record).filter(([key])=>!['str_status','str_assignedto'].includes(key)));return same(retain(row),retain(original))};return chart===C.POST563_CHART&&row.id_order===C.POST563_ORDER?fixed():same(row,original)}))return false
  if(originalOrders.some(original=>chart!==C.POST563_CHART||original.id_order!==C.POST563_ORDER?cihOrderWorkflowChildren(chart,original.id_order??'').notes.length>0||cihOrderWorkflowChildren(chart,original.id_order??'').history.length>0||cihOrderWorkflowChildren(chart,original.id_order??'').acknowledgements.length>0:false))return false
  if(chart===C.POST563_PEER&&[C.POST563_ENC,C.POST563_OTHER_ENC].some(id=>{const r=cihEncounterMetadata(chart,id)??{};return!!(r.dtm_seen||r.num_seen_hr||r.num_seen_min||r.dtm_discharge||r.num_discharge_hr||r.num_discharge_min||r.num_duration_of_care)}))return false
  const peer=cihEncounterMetadata(chart,C.POST563_OTHER_ENC)??{};return![peer.dtm_seen,peer.num_seen_hr,peer.num_seen_min,peer.dtm_discharge,peer.num_discharge_hr,peer.num_discharge_min,peer.num_duration_of_care].some(Boolean)
 })
}
export function post563TimesSaved(){const r=cihEncounterMetadata(C.POST563_CHART,C.POST563_ENC)??{};return post563OriginalsRetained()&&r.id_encounter===C.POST563_ENC&&r.dtm_date===C.POST563_DATE&&!r.dtm_arrived&&!r.num_arrived_hr&&!r.num_arrived_min&&!r.dtm_inroom&&!r.num_inroom_hr&&!r.num_inroom_min&&r.dtm_seen===C.POST563_DATE&&r.num_seen_hr==='11'&&r.num_seen_min==='02'&&r.dtm_discharge===C.POST563_DATE&&r.num_discharge_hr==='11'&&r.num_discharge_min==='56'&&r.num_duration_of_care==='54'}
const originalRequest=()=>cihOrders(null,C.POST563_CHART).find(r=>r.id_order===C.POST563_ORDER&&r.id_chart===C.POST563_CHART&&r.id_encounter===C.POST563_ENC&&r.cih_source_page==='56362675'&&r.cih_source_downtime_post==='Y')
export function post563RequestSaved(){const r=originalRequest(),children=cihOrderWorkflowChildren(C.POST563_CHART,C.POST563_ORDER);return post563TimesSaved()&&r?.str_assignedto===C.POST563_ROLE&&r.str_status===C.POST563_STATUS&&children.notes.length===1&&children.notes[0]?.note===C.POST563_NOTE&&!!children.notes[0]?.id&&!!children.notes[0]?.date&&!!children.notes[0]?.author&&children.history.some(h=>h.field==='Assigned to'&&h.to===C.POST563_ROLE)&&children.history.some(h=>h.field==='Status'&&h.to===C.POST563_STATUS)&&children.acknowledgements.length===0}
/** Observe actual owning editor open/close and subsequent Orders folder reentry. */
export function projectPost563(chart:string,session:EncounterSession,node:string){if(chart!==C.POST563_CHART||!isPost563(chart))return;const s=post563.get(),open=session.open.includes(C.POST563_ENC),closed=s.closedAfterSave||s.previousOpen&&!open&&post563TimesSaved(),reopened=s.reopened||!s.previousOpen&&open&&closed&&post563TimesSaved(),requestReopened=s.requestReopened||s.lastNode!=='orders'&&node==='orders'&&post563RequestSaved();if(open!==s.previousOpen||closed!==s.closedAfterSave||reopened!==s.reopened||node!==s.lastNode||requestReopened!==s.requestReopened)post563.set(v=>({...v,previousOpen:open,closedAfterSave:closed,reopened,lastNode:node,requestReopened}))}
export function post563Outcomes(chart:string,node='',row=''):ScreenReport{if(!isPost563(chart)||chart!==C.POST563_CHART)return{};const r=originalRequest(),children=cihOrderWorkflowChildren(chart,C.POST563_ORDER),retained=post563OriginalsRetained(),times=post563TimesSaved(),request=post563RequestSaved();return{post563OriginalsRetained:retained,post563TimesSaved:times,post563TimesReopened:times&&post563.get().reopened,post563NoServiceOrCharge:post563NoServiceOrCharge(),post563RequestAssigned:retained&&r?.str_assignedto===C.POST563_ROLE,post563RequestStatusSaved:retained&&r?.str_status===C.POST563_STATUS,post563OfficeNoteSaved:retained&&children.notes.length===1&&children.notes[0]?.note===C.POST563_NOTE,post563RequestReopened:request&&post563.get().requestReopened&&node==='orders'&&row==='order-'+C.POST563_ORDER,post563Ready:request&&post563.get().reopened&&post563.get().requestReopened&&node==='orders'&&row==='order-'+C.POST563_ORDER,post563ExternalDelivered:false,post563ClinicalServiceCompleted:false}}
