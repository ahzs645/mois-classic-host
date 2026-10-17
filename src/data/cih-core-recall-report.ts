import {coreDatasetKind} from './cih-core-datasets'
import {cihSavedRecallStore} from './cih-saved-recalls'
import {cihRows,cihValidConnection,cihGroupSaved} from '../screens/cih-demographics-session'
import type {Patient} from './patients'
import type {ReportSpec,RSField,RSContext} from './reportSpecs/types'
export const CIH_CORE_EXTLEAVE={code:'EXTLEAVE',description:'EXTENDED LEAVE RENEWAL'}
export function cihCoreRecallSaved(chart:string){return coreDatasetKind(chart)==='mhsu'&&(cihSavedRecallStore.get()[chart]?.saved??[]).some(r=>r.saved==='saved'&&r.code==='EXTLEAVE'&&r.due==='2026.10.18'&&r.detail==='Supplied fictional completed extended-leave paperwork explicitly gives renewal due2026.10.18; no legal determination or interval calculated.'&&!r.repeat&&!r.stop)}
export function cihCoreRecallRows(patient:Patient,ctx:RSContext):string[][]{
 if(coreDatasetKind(patient.chart)!=='mhsu'||!cihGroupSaved(patient.chart,'connection'))return []
 const teams=cihRows(patient.chart,'connection',[],true).filter(r=>cihValidConnection(r)&&r.str_connection_type==='PCIPT'&&r.str_provider==='TRAINING TEAM MEMBER'&&!r.dtm_end&&r.str_member_care_team==='Y')
 if(!teams.length||ctx.val('episodeStatus')!=='Ignore Episodes')return []
 if(ctx.val('statuses')&&!ctx.val('statuses').split(',').includes(patient.status))return []
 if(ctx.val('provider')&&ctx.val('provider')!=='TRAINING TEAM MEMBER')return []
 const filters=[1,2,3,4].map(n=>({term:ctx.val('connection'+n),role:ctx.val('role'+n),resource:ctx.val('resource'+n)})).filter(f=>f.term||f.role||f.resource)
 if(ctx.val('connectionStatus')==='Ignore Connections'||!filters.length||filters.some(f=>!teams.some(r=>ctx.like(f.term,r.str_provider??'')&&(!f.role||f.role===r.str_connection_type)&&(!f.resource||f.resource===r.str_provider_source))))return []
 return (cihSavedRecallStore.get()[patient.chart]?.saved??[]).filter(r=>r.saved==='saved'&&r.code==='EXTLEAVE'&&(!ctx.val('dueFrom')||String(r.due)>=ctx.val('dueFrom'))&&(!ctx.val('dueTo')||String(r.due)<=ctx.val('dueTo'))&&(!ctx.val('code')||r.code===ctx.val('code'))&&ctx.like(ctx.val('includes'),r.code??'')&&(ctx.val('recallStatus')==='All Recalls'||(ctx.val('recallStatus')==='Completed Recalls'?r.stop==='Y':r.stop!=='Y'))).map(r=>[patient.chart,patient.last+', '+patient.first,r.due??'',r.code??'',r.stop==='Y'?'Completed':'Due','TRAINING TEAM MEMBER','','TRAINING TEAM MEMBER'])
}
export function cihCoreRecallReport(base:ReportSpec,patient:Patient):ReportSpec{
 if(coreDatasetKind(patient.chart)!=='mhsu')return base
 const adapt=(f:RSField):RSField=>{
  if(f.kind==='row')return {...f,fields:f.fields.map(adapt)}
  if(f.kind==='select'&&f.id==='code')return {...f,options:['','EXTLEAVE']}
  if(f.kind==='select'&&f.id==='provider')return {...f,options:['','TRAINING TEAM MEMBER']}
  if(f.kind==='select'&&/^role[1-4]$/.test(f.id))return {...f,options:['','PCIPT']}
  if(f.kind==='select'&&/^resource[1-4]$/.test(f.id))return {...f,options:['','Org Role (INT)']}
  if(f.kind==='text'&&/^connection[1-4]$/.test(f.id))return {...f,dots:{title:'Connection',options:['','TRAINING TEAM MEMBER']}}
  return f
 }
 return {...base,fields:base.fields.map(adapt),output:{...base.output!,title:'RECALL LIST — SUPPLIED EXTENDED LEAVE RENEWAL',rows:ctx=>cihCoreRecallRows(patient,ctx)}}
}
