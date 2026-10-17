import {programme251,isProgramme251} from './cih-programme251-source'
import {workspaceStore} from './workspaceStore'
import {workspaceExtras} from './workspaceExtras'
import {cihOrders} from './cih-order-records'
import {cihOrderWorkflowChildren} from './cih-order-workflow'
import {CURRENT_USER} from './tasks'
import {PATH251_ORDER} from './cih-programme251-path-contract'
import {PATH251_DOT_FIXTURE,PATH251_DOT_RECEIVER,PATH251_DOT_DESCRIPTION,PATH251_DOT_SUBJECT,PATH251_DOT_NOTE,PATH251_DOT_REPLY} from './cih-programme251-path-dot-contract'
export const isPath251Dot=(chart:string)=>isProgramme251(chart)&&programme251.get().fixture===PATH251_DOT_FIXTURE
export function path251DotSnapshot(chart='900251'):Record<string,boolean>{if(!isPath251Dot(chart))return{};const order=cihOrders(null,chart).find(row=>row.id_order===PATH251_ORDER&&row.id_chart===chart&&row.id_encounter==='500001'&&row.str_code==='HCC11'&&row.str_description===PATH251_DOT_DESCRIPTION&&row.str_status==='ON HOLD'),children=cihOrderWorkflowChildren(chart,PATH251_ORDER),note=children.notes.some(row=>row.note===PATH251_DOT_NOTE),history=children.history.some(row=>row.field==='Status'&&row.to==='ON HOLD'),task=workspaceStore.get().tasks.find(row=>row.chart===chart&&row.linkedTo==='Order - record id: '+PATH251_ORDER&&row.user===PATH251_DOT_RECEIVER&&row.task===PATH251_DOT_SUBJECT&&row.detail===PATH251_DOT_NOTE&&typeof row.cihKey==='string'&&row.cihKey.length>0),key=typeof task?.cihKey==='string'?task.cihKey:'',followup=!!key&&(workspaceExtras.get().followUps[key]??[]).some(row=>row.note===PATH251_DOT_REPLY),reply=!!key&&workspaceStore.get().messages.some(row=>row.chart===chart&&row.linkedTo==='Task'&&row.recordId===key&&row.sentTo===CURRENT_USER.name&&row.subject==='DOT response received'&&row.detail===PATH251_DOT_REPLY);return{programme251PathRiskReassessmentOrderSaved:!!order&&note&&history,programme251PathDotTaskReplySaved:!!order&&note&&history&&!!task&&followup&&reply}}
