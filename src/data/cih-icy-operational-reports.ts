import {createStore} from './sessionStore'
import type {MoisRecord} from './charts'
import {cihOrders,saveCihOrder} from './cih-order-records'
import {cihRows,writeCihRows,saveCihDemographics} from '../screens/cih-demographics-session'
import {seedCihProgramme} from './cih-programme-source'
import {CIH_CLINICAL_PATIENTS} from './cih-clinical-patients'
import {patientSavedEdits} from './patient-edits'
import {rsOptions,rsAge,rsLike,type RSContext,type RSField,type ReportSpec} from './reportSpecs/types'
import {ICY_OPS_FIXTURE,ICY_OPS_TARGET,ICY_OPS_PEER,ICY_OPS_DATE,ICY_OPS_START,ICY_OPS_IDS,ICY_OPS_SITES,icyOpsRecordIds,type IcyOpsReportId} from './cih-icy-operational-reports-contract'

type Ref={chart:string;group:string;id:string;record:MoisRecord}
type Projection={head:string[];rows:string[][];refs:Ref[]}
type Run=Projection&{chart:string;id:IcyOpsReportId;parameters:Record<string,string|boolean>;today:string;csv:string}
export const icyOpsReports=createStore(()=>({enabled:false,last:null as Run|null,exports:[] as Run[]}))
export const isIcyOpsChart=(chart:string)=>icyOpsReports.get().enabled&&(chart===ICY_OPS_TARGET||chart===ICY_OPS_PEER)
const isReport=(id:string):id is IcyOpsReportId=>(ICY_OPS_IDS as readonly string[]).includes(id)
const head:Record<IcyOpsReportId,string[]>={
 'unresulted-orders':['CHART','PATIENT','DATE ORDERED','ORDER TYPE','ORDERED TO','ASSIGNED TO','STATUS','DESCRIPTION','ORDER ID'],
 'patient-connections':['CHART','PATIENT','STATUS','CONNECTION ROLE','RESOURCE','CONNECTION','START','END','CONNECTION ID'],
 'service-episodes-mrp':['CHART','PATIENT','SERVICE MRP','MEMBER OF','EPISODE CODE','SERVICE EPISODE','START','END','STOP REASON','EPISODE ID'],
}
const norm=(s:string)=>s.replaceAll('/','.').trim().toUpperCase()
const within=(value:string,from:string,to:string)=>!!value&&(!from||norm(value)>=norm(from))&&(!to||norm(value)<=norm(to))
const codes=(ctx:RSContext,mode:string,field:string,actual:string)=>{const wanted=ctx.val(field).split(/[ ,]+/).filter(Boolean).map(norm);return!wanted.length||(ctx.val(mode).startsWith('EX')?!wanted.includes(norm(actual)):wanted.includes(norm(actual)))}
const any=(ctx:RSContext,prefix:string,actual:string)=>{const values=[1,2,3,4].map(i=>ctx.val(prefix+i)).filter(Boolean);return !values.length||values.some(value=>ctx.like(value,actual))}
const statusCode=(value:string)=>(({WAITLISTED:'WL','IN PROCESS':'IP',COMPLETED:'CM',COMPLETE:'CM',CANCELLED:'CA'} as Record<string,string>)[value]??value)
const clone=<T,>(value:T):T=>JSON.parse(JSON.stringify(value)) as T
const csvOf=(headers:string[],rows:string[][])=>[headers,...rows].map(row=>row.map(value=>'"'+value.replaceAll('"','""')+'"').join(',')).join('\r\n')
const context=(p:Record<string,string|boolean>,today:string):RSContext=>({p,val:key=>typeof p[key]==='string'?p[key] as string:'',on:key=>p[key]===true,like:rsLike,today,patients:[]})

/** Only a named fixture seeds explicitly supplied fictional administrative records.
 * Existing owners remain the actual Order/Connection/episode stores; no report row is seeded. */
export function enableIcyOpsReports(fixture:string){if(fixture!==ICY_OPS_FIXTURE)return;icyOpsReports.set({enabled:true,last:null,exports:[]});
 for(const chart of [ICY_OPS_TARGET,ICY_OPS_PEER] as const){const site=ICY_OPS_SITES[chart],ids=icyOpsRecordIds(chart);seedCihProgramme(chart,site.kind,'new','index');
  saveCihOrder(chart,{id_order:ids.order,id_chart:chart,str_order_type:'CONSULTATION',dtm_ord_date:ICY_OPS_DATE,str_order_by:'TRAINING REFERRING PROVIDER',str_performed_by:site.team,str_assignedto:site.team,str_status:'IN PROCESS',str_source:'Internal',str_code:'MHSU02',str_description:'INTEGRATED CHILD AND YOUTH (ICY) SERVICES',cih_icy_ops:'Y',str_note:'Explicit fictional administrative report packet; no clinical or referral decision is inferred.'});
  writeCihRows(chart,'connection',[
   {id_connection:ids.team,id_chart:chart,str_connection_type:'MHSU',str_provider_source:'Organization (INT)',str_provider:site.team,dtm_start:ICY_OPS_START,cih_lookup_selected:'Y'},
   {id_connection:ids.clinician,id_chart:chart,str_connection_type:'MHSU',str_provider_source:'Org Role (INT)',str_provider:site.clinician,dtm_start:ICY_OPS_START,cih_lookup_selected:'Y'},
  ]);
  writeCihRows(chart,'chart_service',[{id_chart_service:ids.episode,id_chart:chart,cih_episode_code:'MHSU02',str_service_code_term:'INTEGRATED CHILD AND YOUTH (ICY) SERVICES',str_service_mrp:site.clinician,str_member_of:site.team,dtm_start:ICY_OPS_START,str_note:'Existing administrative episode supplied for reporting; no assessment, phase, event or clinical findings supplied.'}]);
  saveCihDemographics(chart);
 }
}
/** Read only persisted owner records. Uncommitted drafts never enter a projection. */
export function projectIcyOpsReport(id:IcyOpsReportId,ctx:RSContext):Projection{const result:Projection={head:[...head[id]],rows:[],refs:[]};if(!icyOpsReports.get().enabled)return result;
 for(const chart of [ICY_OPS_TARGET,ICY_OPS_PEER] as const){const original=Object.values(CIH_CLINICAL_PATIENTS).find(p=>p.chart===chart);if(!original)continue;const patient={...original,...patientSavedEdits(chart)},name=patient.last+', '+patient.first;
  const add=(group:string,key:string,row:MoisRecord,cells:string[])=>{if(row.id_chart&&row.id_chart!==chart)return;result.refs.push({chart,group,id:key,record:clone(row)});result.rows.push(cells)};
  if(id==='unresulted-orders')for(const row of cihOrders(null,chart)){const date=row.dtm_ord_date??'',status=statusCode(row.str_status??'');if(!row.id_order||row.str_order_type!=='CONSULTATION'||!codes(ctx,'typeMode','types',row.str_order_type)||!codes(ctx,'statusMode','statuses',status)||!codes(ctx,'priorityMode','priorities',row.str_priority_code??'')||ctx.on('active')&&patient.status!=='A'||ctx.val('source')&&ctx.val('source')!==row.str_source||!(date?within(date,ctx.val('datesFrom'),ctx.val('datesTo')):ctx.on('includeBlank'))||!any(ctx,'orderedBy',row.str_order_by??'')||!any(ctx,'orderedTo',row.str_performed_by??'')||!ctx.like(ctx.val('assignedTo'),row.str_assignedto??''))continue;add('order',row.id_order,row,[chart,name,norm(date),row.str_order_type,row.str_performed_by??'',row.str_assignedto??'',status,row.str_description??'',row.id_order]);}
  if(id==='patient-connections'){
   const age=Number(rsAge(patient.dob)),lo=ctx.val('ageFrom'),hi=ctx.val('ageTo');if(!codes(ctx,'statusMode','statuses',patient.status)||ctx.val('provider')&&!ctx.like(ctx.val('provider'),patient.provider??'')||ctx.val('serviceCenter')&&!ctx.like(ctx.val('serviceCenter'),patient.service??'')||((Number(lo)!==0||Number(hi)!==0)&&((!!lo&&age<Number(lo))||!!hi&&age>Number(hi)))||ctx.val('lastContact'))continue;
   const live=cihRows(chart,'connection',[],true).filter(row=>(!row.id_chart||row.id_chart===chart)&&!!row.id_connection&&!!row.dtm_start&&(ctx.on('stopped')||!row.dtm_end||norm(row.dtm_end)>norm(ctx.today)));
   const criteria=Array.from({length:16},(_,i)=>i+1).filter(i=>ctx.val('role'+i)||ctx.val('resource'+i)||ctx.val('conn'+i)).map(i=>(row:MoisRecord)=>ctx.like(ctx.val('role'+i),row.str_connection_type??'','equals')&&ctx.like(ctx.val('resource'+i),row.str_provider_source??'','equals')&&ctx.like(ctx.val('conn'+i),row.str_provider??''));
   if(ctx.val('match').includes('All')&&!criteria.every(f=>live.some(f)))continue;
   for(const row of live.filter(row=>!criteria.length||criteria.some(f=>f(row))))add('connection',row.id_connection!,row,[chart,name,patient.status,row.str_connection_type??'',row.str_provider_source??'',row.str_provider??'',row.dtm_start??'',row.dtm_end??'',row.id_connection!]);
  }
  if(id==='service-episodes-mrp')for(const row of cihRows(chart,'chart_service',[],true)){const who=ctx.val('providedAs')==='as Member Of'?[row.str_member_of??'']:ctx.val('providedAs')==='as Either'?[row.str_service_mrp??'',row.str_member_of??'']:[row.str_service_mrp??''],date=ctx.val('dateKind')==='Stop Date'?row.dtm_end??'':row.dtm_start??'',from=ctx.val('serviceDateFrom').replace('0000.00.00',''),to=ctx.val('serviceDateTo').replace('0000.00.00','');if(!row.id_chart_service||!codes(ctx,'statusMode','statuses',patient.status)||!ctx.like(ctx.val('episode'),row.cih_episode_code??'')||!who.some(value=>ctx.like(ctx.val('providedBy'),value))||ctx.val('status')==='Active'&&!!row.dtm_end||ctx.val('status')==='Stopped'&&!row.dtm_end||ctx.val('dateKind')&&!within(date,from,to)||ctx.on('serviceEvent'))continue;add('chart_service',row.id_chart_service,row,[chart,name,row.str_service_mrp??'',row.str_member_of??'',row.cih_episode_code??'',row.str_service_code_term??'',row.dtm_start??'',row.dtm_end??'',row.str_stop_code_term??'',row.id_chart_service]);}
 }
 return result;
}
function options(items:RSField[]):RSField[]{
 return items.map(field=>{
  if(field.kind==='row')return {...field,fields:options(field.fields)};
  if(field.kind==='columns')return {...field,columns:field.columns.map(options)};
  const teams=Object.values(ICY_OPS_SITES).map(s=>s.team),roles=Object.values(ICY_OPS_SITES).map(s=>s.clinician);
  if(field.kind==='select'&&field.id.startsWith('role'))return {...field,options:[...new Set([...rsOptions(field.options),'MHSU'])]};
  if(field.kind==='select'&&field.id.startsWith('resource'))return {...field,options:[...new Set([...rsOptions(field.options),'Organization (INT)','Org Role (INT)'])]};
  if(field.kind==='text'&&field.dots){
   const extra=field.id==='episode'?['MHSU02']:field.id==='providedBy'||field.id==='assignedTo'?[...teams,...roles]:field.id.startsWith('orderedTo')||field.id.startsWith('conn')?[...teams,...roles]:[];
   if(extra.length)return {...field,dots:{...field.dots,options:[...new Set([...rsOptions(field.dots.options),...extra])]}};
  }
  return field;
 });
}
export function withIcyOpsReport(base:ReportSpec,chart:string):ReportSpec{if(!isIcyOpsChart(chart)||!isReport(base.id)||!base.output)return base;const id=base.id;return{...base,fields:options(base.fields),pages:undefined,output:{...base.output,head:[...head[id]],cols:head[id].map(()=>100/head[id].length),rows:ctx=>projectIcyOpsReport(id,ctx).rows,excelHead:[...head[id]],excelRows:ctx=>projectIcyOpsReport(id,ctx).rows,filters:[],chartCol:0}}}
export function recordIcyOpsReport(id:string,ctx:RSContext,chart:string){if(!isIcyOpsChart(chart)||!isReport(id))return;icyOpsReports.set(previous=>({...previous,last:clone({chart,id,parameters:{...ctx.p},today:ctx.today,...projectIcyOpsReport(id,ctx),csv:''})}))}
const current=(run:Run)=>JSON.stringify(projectIcyOpsReport(run.id,context(run.parameters,run.today)))===JSON.stringify({head:run.head,rows:run.rows,refs:run.refs})
export function saveIcyOpsCsv(chart:string,headers:string[],rows:string[][],csv:string){const run=icyOpsReports.get().last;if(!isIcyOpsChart(chart)||!run||run.chart!==chart||!run.rows.length||!current(run)||JSON.stringify(headers)!==JSON.stringify(run.head)||JSON.stringify(rows)!==JSON.stringify(run.rows)||csv!==csvOf(headers,rows))return false;const saved=clone({...run,csv});icyOpsReports.set(previous=>({...previous,last:saved,exports:[...previous.exports,saved]}));return true}
function expectedIds(id:IcyOpsReportId){const ids=icyOpsRecordIds(ICY_OPS_TARGET);return id==='unresulted-orders'?[ids.order]:id==='patient-connections'?[ids.team,ids.clinician]:[ids.episode]}
function suppliedFilters(run:Run){const p=context(run.parameters,run.today),site=ICY_OPS_SITES[ICY_OPS_TARGET];return run.id==='unresulted-orders'?p.val('types')==='CONSULTATION'&&p.val('statuses')==='IP'&&p.val('orderedTo1')===site.team&&p.val('assignedTo')===site.team&&p.val('datesFrom')===ICY_OPS_START&&p.val('datesTo')===ICY_OPS_DATE:run.id==='patient-connections'?p.val('role1')==='MHSU'&&p.val('resource1')==='Organization (INT)'&&p.val('conn1')===site.team&&p.val('role2')==='MHSU'&&p.val('resource2')==='Org Role (INT)'&&p.val('conn2')===site.clinician&&p.val('match')==='Patient Has All Connections Listed Below'&&!p.on('stopped')&&!p.val('lastContact'):p.val('episode')==='MHSU02'&&p.val('providedBy')===site.clinician&&p.val('providedAs')==='as MRP'&&p.val('status')==='Active'&&!p.on('serviceEvent')}
function exactRun(run:Run){const wanted=expectedIds(run.id);return run.chart===ICY_OPS_TARGET&&suppliedFilters(run)&&current(run)&&run.refs.length===wanted.length&&run.refs.every(ref=>ref.chart===ICY_OPS_TARGET&&wanted.includes(ref.id))&&wanted.every(id=>run.refs.some(ref=>ref.id===id))}
/** Only structural outcomes reach grading. Retained exports are immutable snapshots; current-owner mutation invalidates their current-record proof. */
export function icyOpsReportOutcomes(chart:string,liveId?:string,liveParameters?:Record<string,string|boolean>):Record<string,string|boolean|number>{if(!isIcyOpsChart(chart))return{};const state=icyOpsReports.get(),last=state.last,filterCurrent=!liveId||last?.id===liveId&&JSON.stringify(last.parameters)===JSON.stringify(liveParameters),exported=(id:IcyOpsReportId)=>chart===ICY_OPS_TARGET&&state.exports.some(run=>run.id===id&&!!run.csv&&run.csv===csvOf(run.head,run.rows)&&exactRun(run));return{icyOpsReportId:last?.id??'',icyOpsReportRows:last?.rows.length??0,icyOpsReportCurrent:!!last&&chart===ICY_OPS_TARGET&&filterCurrent&&exactRun(last),icyOpsOrdersCsv:exported('unresulted-orders'),icyOpsConnectionsCsv:exported('patient-connections'),icyOpsEpisodesCsv:exported('service-episodes-mrp'),icyOpsAllThreeRetained:ICY_OPS_IDS.every(exported),icyOpsNoInventedClinicalRows:cihRows(ICY_OPS_TARGET,'service_event',[],true).length===0}}

/** Exact booleans from the mounted native ReportSpec parameter owner; no typed data or answer substitution. */
export function icyOpsParameterChecks(chart:string,sid:string,p:Record<string,string|boolean>):Record<string,boolean>{if(!isIcyOpsChart(chart)||chart!==ICY_OPS_TARGET||!isReport(sid))return{};return{icyOpsParamTypes:sid==='unresulted-orders'&&p.types==='CONSULTATION',icyOpsParamDatesFrom:sid==='unresulted-orders'&&p.datesFrom===ICY_OPS_START,icyOpsParamDatesTo:sid==='unresulted-orders'&&p.datesTo===ICY_OPS_DATE,icyOpsParamStatuses:sid==='unresulted-orders'&&p.statuses==='IP',icyOpsParamOrderedTo1:sid==='unresulted-orders'&&p.orderedTo1==='ICY 1 DAW',icyOpsParamAssignedTo:sid==='unresulted-orders'&&p.assignedTo==='ICY 1 DAW',icyOpsParamLastContact:sid==='patient-connections'&&p.lastContact==='',icyOpsParamRole1:sid==='patient-connections'&&p.role1==='MHSU',icyOpsParamResource1:sid==='patient-connections'&&p.resource1==='Organization (INT)',icyOpsParamConn1:sid==='patient-connections'&&p.conn1==='ICY 1 DAW',icyOpsParamRole2:sid==='patient-connections'&&p.role2==='MHSU',icyOpsParamResource2:sid==='patient-connections'&&p.resource2==='Org Role (INT)',icyOpsParamConn2:sid==='patient-connections'&&p.conn2==='ICY MHSUC 1 DAW',icyOpsParamConnectionDefaults:sid==='patient-connections'&&p.match==='Patient Has All Connections Listed Below'&&p.stopped===false,icyOpsParamEpisode:sid==='service-episodes-mrp'&&p.episode==='MHSU02',icyOpsParamProvidedBy:sid==='service-episodes-mrp'&&p.providedBy==='ICY MHSUC 1 DAW',icyOpsParamEpisodeDefaults:sid==='service-episodes-mrp'&&p.providedAs==='as MRP'&&p.status==='Active'&&p.serviceEvent===false,icyOpsParamOrderExcel:sid==='unresulted-orders'&&p.excel===true,icyOpsParamConnectionExcel:sid==='patient-connections'&&p.excel===true,icyOpsParamEpisodeExcel:sid==='service-episodes-mrp'&&p.outputTo==='CSV / Excel'}}
