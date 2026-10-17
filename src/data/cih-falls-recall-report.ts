import {cihSavedRecallStore} from './cih-saved-recalls'
import {cihRows,cihValidConnection} from '../screens/cih-demographics-session'
import {isCihFallsSource} from './cih-source-measure-panels'
import type {Patient} from './patients'
import type {ReportSpec,RSField,RSContext} from './reportSpecs/types'
export function cihFallsRecallRows(patient:Patient,ctx:RSContext):string[][]{
 if(!isCihFallsSource(patient.chart))return []
 const connections=cihRows(patient.chart,'connection',[],true).filter(row=>cihValidConnection(row)&&!row.dtm_end&&row.str_connection_type==='PRIMARY'&&row.str_provider==='TRAINING FAMILY PROVIDER')
 const provider=ctx.val('provider');if(!provider||!connections.some(row=>row.str_provider===provider))return []
 if(ctx.val('statuses')&&!ctx.val('statuses').split(',').includes(patient.status))return []
 if(ctx.val('episodeStatus')!=='Ignore Episodes')return []
 const matchConnections=[1,2,3,4].map(n=>({term:ctx.val('connection'+n),role:ctx.val('role'+n),resource:ctx.val('resource'+n)})).filter(r=>r.term||r.role||r.resource)
 if(ctx.val('connectionStatus')!=='Ignore Connections'&&matchConnections.some(filter=>!connections.some(row=>ctx.like(filter.term,row.str_provider??'')&&(!filter.role||filter.role===row.str_connection_type)&&(!filter.resource||filter.resource===row.str_provider_source))))return []
 return (cihSavedRecallStore.get()[patient.chart]?.saved??[]).filter(row=>['1 MONTH','2 MONTH','3 MONTH'].includes(row.code??'')&&(!ctx.val('dueFrom')||String(row.due)>=ctx.val('dueFrom'))&&(!ctx.val('dueTo')||String(row.due)<=ctx.val('dueTo'))&&(!ctx.val('code')||row.code===ctx.val('code'))&&ctx.like(ctx.val('includes'),row.code??'')&&(ctx.val('recallStatus')==='All Recalls'||(ctx.val('recallStatus')==='Completed Recalls'?row.stop==='Y':row.stop!=='Y'))).map(row=>[patient.chart,patient.last+', '+patient.first,row.due??'',row.code??'',row.stop==='Y'?'Completed':'Due',provider,'',provider])
}
export function cihFallsRecallReport(base:ReportSpec,patient:Patient):ReportSpec{
 if(!isCihFallsSource(patient.chart))return base
 const adapt=(field:RSField):RSField=>{
  if(field.kind==='row')return {...field,fields:field.fields.map(adapt)}
  if(field.kind==='select'&&field.id==='provider')return {...field,options:['','TRAINING FAMILY PROVIDER']}
  if(field.kind==='select'&&field.id==='code')return {...field,options:['','1 MONTH','2 MONTH','3 MONTH']}
  if(field.kind==='select'&&/^role[1-4]$/.test(field.id))return {...field,options:['','PRIMARY']}
  if(field.kind==='select'&&/^resource[1-4]$/.test(field.id))return {...field,options:['','Provider (EXT)']}
  if(field.kind==='text'&&/^connection[1-4]$/.test(field.id))return {...field,dots:{title:'Connection',options:['','TRAINING FAMILY PROVIDER']}}
  return field
 }
 return {...base,fields:base.fields.map(adapt),output:{...base.output!,title:'RECALL LIST - SUPPLIED FALLS FOLLOW-UP',rows:ctx=>cihFallsRecallRows(patient,ctx)}}
}
