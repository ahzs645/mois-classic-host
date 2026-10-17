import type {MoisRecord} from './charts'
import type {EncounterSession} from '../host/encounterArea'
import {workspaceStore,type WorkspaceState} from './workspaceStore'
import type {TaskRow} from './tasks'
import {createStore} from './sessionStore'
import {cihOrders,saveCihOrder} from './cih-order-records'
import {localMeasureRecords,saveLocalMeasureRecord} from './cih-moved-measures'
import {cihOrderWorkflowChildren} from './cih-order-workflow'
import {seedCensusEncounter,censusInitialEncounterSession,recordCensusEncounterSession} from './cih-census-encounters'
import {SOURCE_BEHAVIOUR_CHART as CHART,SOURCE_BEHAVIOUR_FIXTURES,SOURCE_MEASURE_ID,SOURCE_ORDER_ID,SOURCE_MEASURE_ORDERER,SOURCE_ORDER_ORDERER,SOURCE_REFERRAL_ASSIGNEE,SOURCE_ORG_ROLE,type SourceBehaviourKind} from './cih-source-behaviour-contract'
export const sourceBehaviour=createStore<{kind:SourceBehaviourKind|null;closePrompt:string[];closeDecision:string;orgRefresh:number;referralEncounter:string}>({kind:null,closePrompt:[],closeDecision:'',orgRefresh:0,referralEncounter:''})
export const isSourceBehaviour=(chart:string)=>chart===CHART&&sourceBehaviour.get().kind!==null
export function enableSourceBehaviour(fixture:string){
 const kind=SOURCE_BEHAVIOUR_FIXTURES[fixture as keyof typeof SOURCE_BEHAVIOUR_FIXTURES];if(!kind)return
 sourceBehaviour.set({kind,closePrompt:[],closeDecision:'',orgRefresh:0,referralEncounter:''})
 seedCensusEncounter(CHART,'source',kind==='joint'?'SUPPLIED HISTORICAL JOINT VISIT':'SUPPLIED ADMINISTRATIVE SOURCE COMPARISON')
 const session=censusInitialEncounterSession(CHART)!
 recordCensusEncounterSession(CHART,{...session,saved:session.saved.map(row=>({...row,code:kind==='joint'?'JO':'R',mode:'DE',provider:'TECHNICAL SUPPORT',nbr:'3'}))})
 if(kind==='orgrole')workspaceStore.addTask({cihKey:'source-org-role-task-240',chart:CHART,patient:'TRAINING, SOURCE BEHAVIOUR',user:SOURCE_ORG_ROLE,assignee:SOURCE_ORG_ROLE,p:'V',due:'2026.09.18',task:'SUPPLIED ROLE-ASSIGNED ADMINISTRATIVE FOLLOW-UP',detail:'Provided fictional membership and existing team task. Open the role Workspace and Refresh; no personal flashing indicator is inferred.',ack:false,comp:false},true)
 if(kind==='measure'){
  saveCihOrder(CHART,{id_chart:CHART,id_order:SOURCE_ORDER_ID,str_order_type:'LAB',dtm_ord_date:'2026/09/18',str_order_by:SOURCE_ORDER_ORDERER,str_description:'SUPPLIED ADMINISTRATIVE TEST REQUEST',str_status:'IP'})
  saveLocalMeasureRecord(CHART,{id_chart:CHART,id_measure:SOURCE_MEASURE_ID,dtm_collect_date:'2026/09/17',str_order_by:SOURCE_MEASURE_ORDERER,str_description:'SUPPLIED ADMINISTRATIVE RESULT',str_value:'TRAINING METADATA ONLY',str_result_status:'F',str_report:'Neutral provided result metadata. No clinical value or interpretation.'})
 }
}
export function sourceMandatoryMissing(chart:string,record:MoisRecord,serviceCount:number):string[]{
 if(!isSourceBehaviour(chart)||sourceBehaviour.get().kind!=='mandatory226')return[]
 return [!serviceCount?'Service Event Required':'',!(record.dtm_seen&&record.num_seen_hr)?'Seen Time Required':'',!(record.dtm_discharge&&record.num_discharge_hr)?'Discharge Time Required':'',!record.num_duration_of_care?'Duration of Care Required':''].filter(Boolean)
}
export function sourceBehaviourSnapshot(chart:string,session:EncounterSession):Record<string,string|number|boolean>{
 if(!isSourceBehaviour(chart))return{}
 const measure=localMeasureRecords(chart).find(row=>row.id_measure===SOURCE_MEASURE_ID)
 const original=cihOrders(null,chart).find(row=>row.id_order===SOURCE_ORDER_ID)
 const referral=cihOrders(null,chart).find(row=>row.cih_source_page==='32279596')
 return {sourceMeasureOriginalOrdererRetained:session.orderLinks[SOURCE_MEASURE_ID]===SOURCE_ORDER_ID&&measure?.str_order_by===SOURCE_MEASURE_ORDERER&&original?.str_order_by===SOURCE_ORDER_ORDERER,sourceMeasureLink:session.orderLinks[SOURCE_MEASURE_ID]??'',sourceReferralAssignmentRetained:!!referral?.id_order&&referral.id_chart===chart&&referral.id_encounter==='500001'&&referral.str_assignedto===SOURCE_REFERRAL_ASSIGNEE&&cihOrderWorkflowChildren(chart,referral.id_order).history.some(row=>row.field==='Assigned to'&&row.to===SOURCE_REFERRAL_ASSIGNEE),sourceHistoricalJoRetained:session.saved.some(row=>row.id==='500001'&&row.code==='JO'),sourceJoMultipleNotesSaved:session.saved.some(row=>row.id==='500001'&&row.code==='JO')&&(session.notes['500001']??[]).filter(note=>note.complete&&note.text.startsWith('Supplied fictional joint-visit')).length===2,sourceOrgTaskVisible:sourceOrgTaskRows('ws-task-inbox',workspaceStore.get())?.length===1,sourceMandatoryPrompt:sourceBehaviour.get().closePrompt.join('|'),sourceMandatoryDecision:sourceBehaviour.get().closeDecision,sourceOrgRefreshCount:sourceBehaviour.get().orgRefresh}
}
/** Historical workaround: role work is discovered in that role's Workspace,
 * not by synthesizing a personal flashing status count. Refresh is explicit. */
export function sourceOrgTaskRows(node:string,ws:WorkspaceState):TaskRow[]|null{
 if(sourceBehaviour.get().kind!=='orgrole')return null
 if(node!=='ws-task-inbox')return[]
 if(!sourceBehaviour.get().orgRefresh||ws.blend==='own'||!ws.sharedWith.includes(SOURCE_ORG_ROLE))return[]
 return ws.tasks.filter(row=>row.chart===CHART&&row.user===SOURCE_ORG_ROLE)
}
