import type {PrintReport,PrintField} from './printReports'
import type {PrintContext} from './printPages'
import type {ReportSpec,RSContext,RSField} from './reportSpecs/types'
import type {Med} from '../screens/medication-model'
import {cihDailyAppointmentRows} from './cih-daily-appointments'
import {schedulerStore,dayRows,offsetOfStamp} from './schedulerStore'
import {cihRows} from '../screens/cih-demographics-session'
import {cihOrders} from './cih-order-records'
import {cihHealthIssueRecords} from './cih-health-issues'
import {allergySession} from './allergySession'
import {workspaceStore} from './workspaceStore'
import {patientEdits} from './patient-edits'
import {downtime563,isDowntime563,retainDowntime563Run,downtime563SpecRows,downtime563TaskRows,downtime563DailyRows,downtime563HistoryRows,downtime563ServiceIssues,type Dt563Report} from './cih-downtime563-source'
import * as C from './cih-downtime563-contract'
const date=(v:string)=>v.slice(0,10).replace(/[/-]/g,'.')
const within=(v:string,from:string,to:string)=>!!v&&(!from||date(v)>=date(from))&&(!to||date(v)<=date(to))
const people=()=>[C.DT563_PATIENT,C.DT563_PEER_PATIENT].map(p=>({...p,...patientEdits(p.chart)}))
const title=(id:Dt563Report)=>({daily:'DAILY APPOINTMENTS',history:'PATIENT CLINICAL HISTORY','patient-connections':'PATIENT CONNECTIONS AS OF '+C.DT563_DATE,'unresulted-orders':'UNRESULTED ORDERS FOR THE DATE RANGE',tasks:'TASKS AS OF '+C.DT563_ASOF})[id]
const dt563Columns={daily:[3,5,5,18,4,20,12,13,8,12],'patient-connections':[6,22,13,6,12,17,24],'unresulted-orders':[15,7,4,8,13,9,25,5,14],tasks:[9,7,12,43,19,5,5]}as const
const cleanCell=(value:string)=>value.replace(/\|/g,'/').replace(/\r?\n/g,' ')
const page=(name:string,head:string[],rows:string[][],cols:readonly number[],metadata:string[]=[])=>['%LINE:85,15%TRAINING ENVIRONMENT|Page 1','%TITLE%'+name,...metadata.map(line=>'%SUB%'+line),'%RULE%','%COLS:'+cols.join(',')+'%','%TH%'+head.join('|'),...rows.map(r=>'%TR%'+r.map(cleanCell).join('|'))].join('\n')
const dt563SpecPage=(id:'patient-connections'|'unresulted-orders',ctx:RSContext)=>page(title(id),dt563SpecHead(id),downtime563SpecRows(id,ctx),dt563Columns[id],id==='patient-connections'?['SERVICE PROVIDER: '+(ctx.val('provider')||'ALL')+'     SERVICE CENTER: '+(ctx.val('serviceCenter')||'ALL'),'PATIENT STATUSES '+ctx.val('statusMode')+': '+ctx.val('statuses')+'    AGES BETWEEN: '+ctx.val('ageFrom')+' and '+ctx.val('ageTo')+'    CONTACTED WITHIN LAST '+ctx.val('lastContact')+' yrs','REPORT FOR '+String([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16].filter(i=>ctx.val('conn'+i)).length)+' CONNECTIONS']:['For Dates between '+ctx.val('datesFrom')+' and '+ctx.val('datesTo'),'For Types: '+ctx.val('types'),'Statuses '+ctx.val('statusMode')+': '+ctx.val('statuses'),'ORDERED BY: '+([1,2,3,4].map(i=>ctx.val('orderedBy'+i)).filter(Boolean).join(', ')||'<NOT LISTED>')])

export const dt563SpecKnown=(id:string):id is 'patient-connections'|'unresulted-orders'=>id==='patient-connections'||id==='unresulted-orders'
export const dt563SpecHead=(id:'patient-connections'|'unresulted-orders')=>id==='patient-connections'?['CHART','NAME','PHONE','STATUS','CONN. ROLE','RESOURCE','CONNECTION']:['PATIENT','CHART NUMBER','AGE','DATE ORDERED','ORDERED TO','ORDER PRIORITY','DESCRIPTION','STATUS','ASSIGNED TO']
const adapt=(f:RSField):RSField=>{if(f.kind==='row')return {...f,fields:f.fields.map(adapt)};if(f.kind==='columns')return {...f,columns:f.columns.map(col=>col.map(adapt))};if(f.kind==='section')return {...f,...(f.right?{right:adapt(f.right)}:{})};if(f.kind==='text'&&('dots'in f)&&f.dots&&(/^(orderedTo|assignedTo|conn)/.test(f.id)))return {...f,dots:{...f.dots,options:[C.DT563_TEAM,C.DT563_ROLE,'SUPPLIED OTHER ROLE']}};if(f.kind==='select'&&f.id.startsWith('role'))return {...f,options:['','PCIPT']};if(f.kind==='select'&&f.id.startsWith('resource'))return {...f,options:['','CLINIC','ORG ROLE (INT)','ORGANIZATION (EXT)','ORGANIZATION (INT)','PROVIDER (EXT)','PROVIDER (INT)']};return f}
export function withDowntime563Spec(base:ReportSpec,chart:string):ReportSpec{if(!isDowntime563(chart)||!dt563SpecKnown(base.id)||!base.output)return base;const id=base.id,head=dt563SpecHead(id);return {...base,fields:(id==='unresulted-orders'?[...base.fields.slice(2,4).map(field=>field.kind==='row'?{...field,fields:field.fields.filter(child=>!(child.kind==='check'&&child.id==='includeBlank'))}:field),...base.fields.slice(0,2),...base.fields.slice(4).map(field=>field.kind==='row'?{...field,fields:field.fields.filter(child=>!(child.kind==='select'&&child.id==='source'))}:field)]:base.fields).map(adapt),provenance:base.provenance+'; source56362675 v23 retained2019 actual saved-record preparation',pages:ctx=>[dt563SpecPage(id,ctx)],output:{...base.output,head,cols:[...dt563Columns[id]],rows:ctx=>downtime563SpecRows(id,ctx),excelHead:head,excelRows:ctx=>downtime563SpecRows(id,ctx),filters:[],chartCol:id==='patient-connections'?0:1}}}
export function recordDowntime563Spec(id:string,chart:string,ctx:RSContext,pages:string[]){if(isDowntime563(chart)&&dt563SpecKnown(id))retainDowntime563Run(id,ctx.p,downtime563SpecRows(id,ctx),pages)}
export function downtime563TaskPage(p:Record<string,string|boolean>){return page(title('tasks'),['DUE','PRTY','CREATE BY','SUBJECT','PATIENT','ACK','DONE'],downtime563TaskRows(p),dt563Columns.tasks)}
export function prepareDowntime563Tasks(chart:string,p:Record<string,string|boolean>){if(!isDowntime563(chart))return;const pages=[downtime563TaskPage(p)];retainDowntime563Run('tasks',p,downtime563TaskRows(p),pages);return{title:'Task List',pages,bare:true}}
const historyDate=(value:string)=>value.replace(/[./]/g,'-')
function dt563HistoryPage(ctx:PrintContext,meds:Med[]):string{
 const p=ctx.params,chart=ctx.patient.chart,lines=['%LINE:85,15%TRAINING ENVIRONMENT|Page 1','CLINIC HISTORY AS OF '+historyDate(C.DT563_ASOF),'%RULE%','TRAINING ENVIRONMENT',ctx.patient.city??'','', 'PATIENT: **'+ctx.patient.last+', '+ctx.patient.first+'**     DOB: '+historyDate(ctx.patient.dob)+'     SEX: '+ctx.patient.gender,'INS NO.: '+[ctx.patient.insuranceBy,ctx.patient.insurance,ctx.patient.dep].filter(Boolean).join(' ')+'     CHART: '+chart]
 const table=(caption:string,head:string[],cols:number[],rows:string[][])=>{lines.push('%S%'+caption,'%COLS:'+cols.join(',')+'%','%TH%'+head.join('|'),...rows.map(row=>'%TR%'+row.map(cleanCell).join('|')))}
 if(p['include:Problem List'])table('PROBLEM LIST',['START','RESOLVE','PROBLEM'],[15,13,72],cihHealthIssueRecords(null,chart).slice().sort((a,b)=>String(a.dtm_start??'').localeCompare(String(b.dtm_start??''))).map(row=>[historyDate(row.dtm_start??''),'',row.str_problem_name??'']))
 if(p['include:Reaction Risks'])table('REACTION RISK',['START','SUBSTANCE','REACTION(S)'],[15,45,40],allergySession(chart).risks.map(row=>[historyDate(row.input.firstOccurrence??''),row.input.agentTerm,(row.input.reactions??[]).map(reaction=>reaction.term).join('; ')]))
 if(p['include:Long Term Medications'])table('MEDICATION',['START','MEDICATION','DOSE / FREQ','INDICATION'],[15,45,30,10],meds.map(row=>[historyDate(row.order),row.med,row.dose,'']))
 if(p['include:Service Episode']){
  lines.push('%S%SERVICE EPISODE(S)')
  for(const episode of cihRows(chart,'chart_service',[],true)){
   table('', ['START','END','SERVICE EPISODE','SERVICE MRP'],[14,14,52,20],[[historyDate(episode.dtm_start??''),historyDate(episode.dtm_end??''),episode.str_service_code_term??'',episode.str_service_mrp??'']])
   for(const event of cihRows(chart,'service_event',[],true).filter(row=>row.id_chart_service===episode.id_chart_service)){
    table('', ['APPT DATE','SERVICE EVENT','SERVICE PHASE'],[18,60,22],[[historyDate(event.dtm_start??''),event.str_service_code_term??'',event.str_phase??'']])
    for(const issue of downtime563ServiceIssues(event.cih_health_issues))lines.push('    HEALTH ISSUE: '+issue.issue)
   }
   lines.push('%HR%')
  }
 }
 if(p['include:Encounters']){
  const rows=downtime563HistoryRows(chart,{...p,...Object.fromEntries(C.DT563_SECTIONS.map(label=>['include:'+label,label==='Encounters']))},meds)
  table('ENCOUNTERS',['DATE','ENCOUNTER','PROVIDER','REASON'],[14,20,26,40],rows.map(row=>[historyDate(row[0]??''),...row.slice(1,4)]))
  for(const row of rows)for(const note of row.slice(4))lines.push('PROGRESS NOTE: '+note)
 }
 return lines.join('\n')
}
const dt563DailyPage=(params:Record<string,string|boolean>)=>page(title('daily'),['RISK','START','END','PATIENT','CODE','VISIT REASON','LOCATION','ADDRESS','CITY','PHONE'],downtime563DailyRows(params),dt563Columns.daily,['Appointment Date: '+String(params.date??''),'Daybook For: '+String(params.daybookFor??''),'Report For: '+String(params.reportFor??'')])
export function prepareDowntime563Daily(chart:string,params:Record<string,string|boolean>){if(!isDowntime563(chart))return;const rows=downtime563DailyRows(params),pages=[dt563DailyPage(params)];retainDowntime563Run('daily',params,rows,pages);return{title:'Daily Appointments',pages,bare:true,landscape:true}}
export function downtime563PrintPage(ctx:PrintContext,menu:string,meds:Med[]):string|null{if(!isDowntime563(ctx.patient.chart))return null;if(menu==='Print Daily Appointment')return dt563DailyPage(ctx.params);if(menu==='Clinical History Segment')return dt563HistoryPage(ctx,meds);return null}

export function withDowntime563Print(base:PrintReport,chart:string):PrintReport {if(!isDowntime563(chart))return base;if(base.menu==='Print Daily Appointment')return {...base,fields:base.fields.map(f=>f.kind==='select'&&['daybookFor','reportFor'].includes(f.key)?{...f,options:['',C.DT563_ROLE,'SUPPLIED OTHER DAYBOOK'],value:f.key==='daybookFor'?C.DT563_ROLE:''}:f),defaults:()=>({date:C.DT563_DATE,daybookFor:C.DT563_ROLE,reportFor:''})};if(base.menu==='Clinical History Segment')return {...base,fields:base.fields.map((f):PrintField=>f.kind==='segments'?{...f,rows:f.rows.flatMap(row=>row.label==='Encounters'?[{label:'Service Episode'},row]:[row])}:f)};return base}
export function recordDowntime563Print(ctx:PrintContext,menu:string,meds:Med[],actualPage:string){if(!isDowntime563(ctx.patient.chart)||!['Print Daily Appointment','Clinical History Segment'].includes(menu))return;const id=menu==='Print Daily Appointment'?'daily':'history',rows=id==='daily'?downtime563DailyRows(ctx.params):downtime563HistoryRows(ctx.patient.chart,ctx.params,meds),old=downtime563.get().runs[id];if(old&&JSON.stringify(old.params)===JSON.stringify(ctx.params)&&JSON.stringify(old.pages)==JSON.stringify([actualPage]))return;retainDowntime563Run(id,ctx.params,rows,[actualPage])}

/** Source-profile booleans from each actual owning parameter state; never entered text. */
export function downtime563ParameterChecks(chart:string,owner:string,p:Record<string,string|boolean>):Record<string,boolean>{
 if(!isDowntime563(chart))return{}
 if(owner==='Print Daily Appointment')return{dt563Param_print_date:p.date===C.DT563_DATE,dt563Param_print_daybookFor:p.daybookFor===C.DT563_ROLE,dt563Param_print_reportFor:p.reportFor==='',dt563Param_print_homeRisk:p.homeRisk===true,dt563Param_print_patientName:p.patientName===true,dt563Param_print_visitReason:p.visitReason===true}
 if(owner==='Clinical History Segment')return{dt563Param_print_from:p.from===C.DT563_FROM,dt563Param_print_to:p.to===C.DT563_ASOF,dt563Param_print_all:p.all===true,dt563Param_include_section_all:Object.entries(p).filter(([key])=>key.startsWith('include:')).every(([,value])=>value===true),dt563Param_with_detail_all:Object.entries(p).filter(([key])=>key.startsWith('detail:')).every(([,value])=>value===true),dt563Param_include_problem_list:p['include:Problem List']===true,dt563Param_include_reaction_risks:p['include:Reaction Risks']===true,dt563Param_include_long_term_medications:p['include:Long Term Medications']===true,dt563Param_include_service_episode:p['include:Service Episode']===true,dt563Param_include_encounters:p['include:Encounters']===true,dt563Param_dt563_detail_problem_list:p['detail:Problem List']===true,dt563Param_dt563_detail_reaction_risks:p['detail:Reaction Risks']===true,dt563Param_dt563_detail_long_term_medications:p['detail:Long Term Medications']===true,dt563Param_dt563_detail_encounters:p['detail:Encounters']===true}
 if(owner==='patient-connections')return{dt563Param_patient_connections_statuses:p.statuses==='A',dt563Param_patient_connections_lastContact:p.lastContact==='3',dt563Param_patient_connections_role1:p.role1==='PCIPT',dt563Param_patient_connections_resource1:String(p.resource1).toUpperCase()==='ORG ROLE (INT)',dt563Param_patient_connections_conn1:p.conn1===C.DT563_ROLE}
 if(owner==='unresulted-orders')return{dt563Param_unresulted_orders_dates_from:p.datesFrom===C.DT563_ORDER_FROM,dt563Param_unresulted_orders_dates_to:p.datesTo===C.DT563_DATE,dt563Param_unresulted_orders_types:p.types==='CONSULTATION',dt563Param_unresulted_orders_statuses:p.statuses==='IP,WL',dt563Param_unresulted_orders_orderedTo1:p.orderedTo1===C.DT563_TEAM,dt563Param_unresulted_orders_assignedTo:p.assignedTo===C.DT563_ROLE}
 if(owner==='tasks')return{dt563Param_dt563_task_user:p.user===C.DT563_USER,dt563Param_dt563_task_team:p.team===C.DT563_TASK_TEAM,dt563Param_dt563_task_from:p.from==='',dt563Param_dt563_task_to:p.to==='',dt563Param_dt563_task_dateMeaning:p.dateMeaning==='Due Date',dt563Param_dt563_task_ack_2:p.ack==='Has Not Been',dt563Param_dt563_task_comp_2:p.comp==='Has Not Been'}
 return{}
}
