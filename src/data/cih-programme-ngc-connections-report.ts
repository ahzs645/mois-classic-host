import {createStore} from './sessionStore'
import {cihProgrammeProfiles} from './cih-programme-source'
import {cihRows} from '../screens/cih-demographics-session'
import {patientSavedEdits} from './patient-edits'
import {CIH_CLINICAL_PATIENTS} from './cih-clinical-patients'
import {rsOptions,rsAge,type ReportSpec,type RSContext,type RSField} from './reportSpecs/types'
export const cihNgcConnectionsReport=createStore({valid:false,from:'',to:'',applied:false,rows:[] as string[][],csv:'',exported:false})
export const NGC_CONNECTION_CSV_HEAD=['FACILITY','SERVICE CENTER','PRIMARY SERVICE PROVIDER','CHART NUMBER','FIRST NAME','LAST NAME','PHN','DOB','GENDER','STATUS','CONNECTION TYPE','PROVIDER TYPE','PROVIDER','CONNECTION START DATE','CONNECTION END DATE','CONNECTION COMMENT']
function records(ctx:RSContext){return Object.entries(cihProgrammeProfiles.get()).flatMap(([chart,profile])=>{
 if(profile.kind!=='ngc')return [];
 const base=ctx.patients.find(p=>p.chart===chart)??Object.values(CIH_CLINICAL_PATIENTS).find(p=>p.chart===chart);if(!base)return [];
 const p={...base,...patientSavedEdits(chart)},codes=ctx.val('statuses').split(',').filter(Boolean),statusMatch=codes.includes(p.status),lo=ctx.val('ageFrom'),hi=ctx.val('ageTo'),age=Number(rsAge(p.dob)),ageIgnored=(!lo&&!hi)||(Number(lo)===0&&Number(hi)===0);
 if(!ageIgnored&&(!Number.isFinite(age)||!!lo&&age<Number(lo)||!!hi&&age>Number(hi)))return [];
 if(ctx.val('provider')&&!ctx.like(ctx.val('provider'),p.provider??''))return [];
 if(ctx.val('serviceCenter')&&!ctx.like(ctx.val('serviceCenter'),p.service??''))return [];
 if(ctx.val('lastContact')&&!p.lastContact)return [];
 if(codes.length&&(ctx.val('statusMode').startsWith('EX')?statusMatch:!statusMatch))return [];
 const live=cihRows(chart,'connection',[],true).filter(r=>!r.dtm_end||r.dtm_end>ctx.today||ctx.on('stopped'));
 const criteria=Array.from({length:16},(_,i)=>i+1).filter(i=>ctx.val('role'+i)||ctx.val('resource'+i)||ctx.val('conn'+i)).map(i=>(r:typeof live[number])=>ctx.like(ctx.val('role'+i),r.str_connection_type??'','equals')&&ctx.like(ctx.val('resource'+i),r.str_provider_source??'','equals')&&ctx.like(ctx.val('conn'+i),r.str_provider??''));
 if(ctx.val('match').includes('All')&&!criteria.every(f=>live.some(f)))return [];
 return live.filter(r=>r.str_connection_type==='NGC'&&r.str_provider==='NGC 1 NHA'&&r.cih_lookup_selected==='Y'&&(!criteria.length||criteria.some(f=>f(r)))).map(r=>({chart,p,r}));
})}
export const ngcConnectionRows=(ctx:RSContext)=>records(ctx).map(({chart,p,r})=>[chart,`${p.last}, ${p.first}`,p.home??'',p.status,r.str_connection_type??'',r.str_provider_source??'',r.str_provider??''])
const csvRows=(ctx:RSContext)=>records(ctx).map(({chart,p,r})=>['','','',chart,p.first,p.last,p.insurance??p.bchn??'',p.dob,p.gender,p.status,r.str_connection_type??'',r.str_provider_source??'',r.str_provider??'',r.dtm_start??'',r.dtm_end??'',r.str_note??''])
function fields(items:RSField[]):RSField[]{return items.map(f=>{if(f.kind==='select'&&f.id.startsWith('role'))return {...f,options:[...rsOptions(f.options),'NGC']};if(f.kind==='select'&&f.id.startsWith('resource'))return {...f,options:[...rsOptions(f.options),'Organization (INT)']};if(f.kind==='text'&&f.dots&&f.id.startsWith('conn'))return {...f,dots:{...f.dots,options:[...rsOptions(f.dots.options),'NGC 1 NHA']}};if(f.kind==='row')return {...f,fields:fields(f.fields)};if(f.kind==='columns')return {...f,columns:f.columns.map(fields)};return f})}
export function withNgcConnectionsReport(spec:ReportSpec):ReportSpec{if(spec.id!=='patient-connections'||!spec.output||!Object.values(cihProgrammeProfiles.get()).some(p=>p.kind==='ngc'))return spec;return {...spec,fields:fields(spec.fields),output:{...spec.output,rows:ngcConnectionRows,filters:[],excelHead:NGC_CONNECTION_CSV_HEAD,excelRows:ctx=>csvRows(ctx)}}}
export function recordNgcConnectionsReport(sid:string,ctx:RSContext){if(sid!=='patient-connections'||!Object.values(cihProgrammeProfiles.get()).some(p=>p.kind==='ngc'))return;const rows=csvRows(ctx),valid=ctx.val('role1')==='NGC'&&ctx.val('resource1')==='Organization (INT)'&&ctx.val('conn1')==='NGC 1 NHA'&&!ctx.val('lastContact')&&!ctx.on('stopped')&&rows.length===1&&rows[0]?.[3]==='900200';cihNgcConnectionsReport.set({valid,rows,from:'',to:'',applied:false,csv:'',exported:false})}
export function isNgcConnectionSheet(head:string[]){return Object.values(cihProgrammeProfiles.get()).some(p=>p.kind==='ngc')&&head.join('|')===NGC_CONNECTION_CSV_HEAD.join('|')}
export function filterNgcConnectionSheet(rows:string[][],head:string[]):string[][]{const s=cihNgcConnectionsReport.get();if(!isNgcConnectionSheet(head)||!s.applied)return rows;return rows.filter(row=>(!s.from||row[13]!>=s.from)&&(!s.to||row[13]!<=s.to))}
export function applyNgcConnectionDateFilter(from:string,to:string){cihNgcConnectionsReport.set(s=>({...s,from,to,applied:true,exported:false,csv:''}))}
export function saveNgcConnectionCsv(head:string[],rows:string[][],csv:string){const s=cihNgcConnectionsReport.get(),expected=filterNgcConnectionSheet(s.rows,head);if(!s.valid||!isNgcConnectionSheet(head)||JSON.stringify(rows)!==JSON.stringify(expected)||!rows.length)return;cihNgcConnectionsReport.set(p=>({...p,csv,exported:!!csv&&csv.includes('NGC 1 NHA')}))}
export function ngcConnectionReportSnapshot():Record<string,boolean|number|string>{const s=cihNgcConnectionsReport.get(),rows=filterNgcConnectionSheet(s.rows,NGC_CONNECTION_CSV_HEAD);return {cihProgrammeNgcConnectionReportValid:s.valid,cihProgrammeNgcConnectionReportRows:rows.length,cihProgrammeNgcConnectionActiveCsv:s.valid&&!s.applied&&s.exported,cihProgrammeNgcConnectionIntakeCsv:s.valid&&s.applied&&s.from==='2026.09.01'&&s.to==='2026.09.18'&&rows.length===1&&s.exported}}
