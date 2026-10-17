import {createStore} from './sessionStore'
import type {MoisRecord} from './charts'
import {cihOrders,saveCihOrder} from './cih-order-records'
import {localMeasureRecords,saveLocalMeasureRecord} from './cih-moved-measures'
import {cihRows,writeCihRows,saveCihDemographics} from '../screens/cih-demographics-session'
import {patientEdits} from './patient-edits'
import {rsAge,rsOptions,type ReportSpec,type RSContext,type RSField} from './reportSpecs/types'
import {POSTCOVID261_FIXTURE as FIXTURE,POSTCOVID261_CHART as CHART,POSTCOVID261_PEER as PEER,POSTCOVID261_SOURCE as SOURCE,POSTCOVID261_DATE as DATE,POSTCOVID261_TEAM as TEAM,POSTCOVID261_ROLES as ROLES,POSTCOVID261_TESTS as TESTS,POSTCOVID261_PATIENTS as PEOPLE,POSTCOVID261_HEAD as HEAD,type PostCovid261Report} from './cih-postcovid261-report-contract'
type ReportRun={params:Record<string,string|boolean>;rows:string[][];head:string[];roles:string[];filterApplied:boolean;csv:string}
export const postCovid261Reports=createStore(()=>({enabled:false,current:'' as PostCovid261Report|'',runs:{} as Partial<Record<PostCovid261Report,ReportRun>>,selectedRoles:[] as string[],original:''}))
const same=(a:unknown,b:unknown)=>JSON.stringify(a)===JSON.stringify(b)
const known=(id:string):id is PostCovid261Report=>Object.hasOwn(HEAD,id)
const date=(s:string)=>s.replaceAll('/','.').slice(0,10)
const within=(v:string,from:string,to:string)=>!!v&&(!from||from==='0000.00.00'||date(v)>=date(from))&&(!to||date(v)<=date(to))
const codes=(ctx:RSContext,mode:string,key:string,value:string)=>{const requested=ctx.val(key).split(/[, ]+/).filter(Boolean).map(x=>x.split(' - ')[0]);const hit=requested.some(x=>ctx.like(x,value,'equals'));return!requested.length||(ctx.val(mode).startsWith('EX')?!hit:hit)}
const people=()=>PEOPLE.map(p=>({...p,...patientEdits(p.chart)}))
const immutable=()=>JSON.stringify(people().map(p=>({patient:p,orders:cihOrders(null,p.chart),measures:localMeasureRecords(p.chart),connections:cihRows(p.chart,'connection',[],true)})))
export function enablePostCovid261Reports(fixture:string){if(fixture!==FIXTURE)return false;
 for(const p of PEOPLE){
  saveCihOrder(p.chart,{id_order:'postcovid261-referral-'+p.chart,id_chart:p.chart,str_order_type:'CONSULTATION',str_order_by:'TRAINING REFERRING PROVIDER',str_performed_by:p.chart===CHART?TEAM:'TRAINING OTHER TEAM',str_description:'PROVIDED POST-COVID REFERRAL',str_source:'EXT',str_status:'IP',str_priority_code:'R',cih_referral_source:'EXTERNAL',dtm_ord_date:DATE,str_note:'Supplied neutral referral identity/date/source for administrative reporting only.',cih_source_page:SOURCE});
  const connection:MoisRecord={id_connection:'postcovid261-connection-'+p.chart,str_connection_type:p.chart===CHART?'FNRESERVE':'ABORG',str_provider_source:'Organization (EXT)',str_provider:p.chart===CHART?'TRAINING RESERVE ORGANIZATION':'TRAINING COMMUNITY HEALTH CENTRE',dtm_start:'2026.09.01',str_note:'Explicitly supplied fictional administrative relationship; no identity, residence or service decision is inferred.',cih_lookup_selected:'Y',cih_source_page:SOURCE};
  writeCihRows(p.chart,'connection',[connection]);saveCihDemographics(p.chart);
 }
 TESTS.forEach((test,index)=>saveLocalMeasureRecord(CHART,{id_measure:'postcovid261-test-'+test.code,id_chart:CHART,dtm_collect_date:DATE,str_code:test.code,str_description:test.name,str_value:'',str_order_by:ROLES[index%ROLES.length],str_result_status:'F',str_report:'Neutral saved report row. The source does not provide a clinical score, employment or education answer; its value remains blank.',cih_source_page:SOURCE}));
 saveLocalMeasureRecord(PEER,{id_measure:'postcovid261-other-author',id_chart:PEER,dtm_collect_date:DATE,str_code:'40032',str_description:'GAD-7',str_value:'',str_order_by:'TRAINING OTHER STAFF ROLE',str_result_status:'F',str_report:'Supplied non-team comparison row; no score is invented.',cih_source_page:SOURCE});
 postCovid261Reports.set({enabled:true,current:'',runs:{},selectedRoles:[],original:immutable()});return true;
}
function rowsFor(id:PostCovid261Report,ctx:RSContext):string[][]{
 const out:string[][]=[];
 for(const p of people()){
  const age=rsAge(p.dob),person=[p.chart,p.last+', '+p.first,age,p.gender];
  if((ctx.on('active')&&p.status!=='A')||(Number(ctx.val('ageFrom'))>0&&Number(age)<Number(ctx.val('ageFrom')))||(Number(ctx.val('ageTo'))>0&&Number(age)>Number(ctx.val('ageTo'))))continue;
  if(id==='unresulted-orders'){
   const matchAny=(base:string,v:string)=>{const requested=[1,2,3,4].map(n=>ctx.val(base+n)).filter(Boolean);return!requested.length||requested.some(x=>ctx.like(x,v))};
   for(const r of cihOrders(null,p.chart))if(within(r.dtm_ord_date??'',ctx.val('datesFrom'),ctx.val('datesTo'))&&codes(ctx,'typeMode','types',r.str_order_type??'')&&codes(ctx,'statusMode','statuses',r.str_status??'')&&codes(ctx,'priorityMode','priorities',r.str_priority_code??'')&&(!ctx.val('source')||ctx.val('source')===(r.str_source==='EXT'?'External':'Internal')||ctx.val('source')===r.str_source)&&matchAny('orderedBy',r.str_order_by??'')&&matchAny('orderedTo',r.str_performed_by??'')&&ctx.like(ctx.val('assignedTo'),r.str_assignedto??''))out.push([...person,date(r.dtm_ord_date??''),r.cih_referral_source??'',r.str_performed_by??'',r.str_order_by??'',r.str_description??'',r.str_status??'',r.id_order??'']);
  }else if(id==='labcodes-dates'){
   const wanted=Array.from({length:9},(_,i)=>ctx.val('labCode'+(i+1))).filter(Boolean),concepts=Array.from({length:5},(_,i)=>ctx.val('labConcept'+(i+1))).filter(Boolean);
   for(const r of localMeasureRecords(p.chart))if(within(r.dtm_collect_date??'',ctx.val('collectedFrom'),ctx.val('collectedTo'))&&(!wanted.length||wanted.includes(r.str_code??''))&&(!concepts.length||concepts.some(value=>ctx.like(value,r.str_description??'')))&&ctx.like(ctx.val('testName'),r.str_description??'')&&ctx.like(ctx.val('report'),r.str_report??'')&&ctx.like(ctx.val('facility'),r.str_facility??'','equals')&&ctx.like(ctx.val('serviceCenter'),p.service??'','equals'))out.push([r.str_facility??'',p.service??'',p.chart,p.last+', '+p.first,age,p.gender,p.dob,date(r.dtm_collect_date??''),r.str_code??'',r.str_description??'',r.str_value??'',r.str_abnormal??'',r.str_order_by??'',r.str_comment??'']);
  }else{
   if(!codes(ctx,'statusMode','statuses',p.status)||!ctx.like(ctx.val('provider'),p.provider??'','equals')||!ctx.like(ctx.val('serviceCenter'),p.service??'','equals')||ctx.val('lastContact')&&(!p.lastContact||Number(ctx.today.slice(0,4))-Number(p.lastContact.slice(0,4))>Number(ctx.val('lastContact'))))continue;
   const all=cihRows(p.chart,'connection',[],true).filter(r=>!r.dtm_end||date(r.dtm_end)>date(ctx.today)||ctx.on('stopped'));
   const criteria=Array.from({length:16},(_,i)=>i+1).filter(n=>ctx.val('role'+n)||ctx.val('resource'+n)||ctx.val('conn'+n));
   const matches=(r:MoisRecord,n:number)=>ctx.like(ctx.val('role'+n),r.str_connection_type??'','equals')&&ctx.like(ctx.val('resource'+n),r.str_provider_source??'','equals')&&ctx.like(ctx.val('conn'+n),r.str_provider??'');
   if(ctx.val('match').includes('All')&&!criteria.every(n=>all.some(r=>matches(r,n))))continue;
   for(const r of all.filter(r=>!criteria.length||criteria.some(n=>matches(r,n))))out.push([...person,r.str_connection_type??'',r.str_provider_source??'',r.str_provider??'',r.dtm_start??'',r.dtm_end??'',r.id_connection??'']);
  }
 }
 return out;
}
export function postCovid261ReportRows(id:string,ctx:RSContext){return postCovid261Reports.get().enabled&&known(id)?rowsFor(id,ctx):[]}
function fieldsFor(fields:RSField[]):RSField[]{return fields.map(f=>{
 if(f.kind==='row')return{...f,fields:fieldsFor(f.fields)};if(f.kind==='columns')return{...f,columns:f.columns.map(fieldsFor)};
 if(f.kind==='select'&&/^role\d+$/.test(f.id))return{...f,options:[...new Set([...rsOptions(f.options),'FNRESERVE','ABORG'])]};
 if(f.kind==='text'&&/^orderedTo\d+$/.test(f.id)&&f.dots)return{...f,dots:{...f.dots,options:[...new Set([...rsOptions(f.dots.options),TEAM])]}};
 if(f.kind==='text'&&/^labCode\d+$/.test(f.id)&&f.dots)return{...f,dots:{...f.dots,options:TESTS.map(x=>x.code+' - '+x.name)}};
 return f;
})}
export function withPostCovid261Report(spec:ReportSpec,chart:string):ReportSpec{if(chart!==CHART||!postCovid261Reports.get().enabled||!known(spec.id)||!spec.output)return spec;const id=spec.id,head=[...HEAD[id]];return{...spec,fields:fieldsFor(spec.fields),provenance:spec.provenance+'; archived111706507v6 exact report names, six codes, three ORDER BY roles and ANY connection roles; source has no parameter screenshots',pages:undefined,output:{...spec.output,head,cols:head.map(()=>100/head.length),rows:ctx=>rowsFor(id,ctx),excelHead:head,excelRows:ctx=>rowsFor(id,ctx),filters:[],chartCol:id==='labcodes-dates'?2:0}}}
export function recordPostCovid261Report(id:string,ctx:RSContext,chart:string){if(chart!==CHART||!postCovid261Reports.get().enabled||!known(id))return;postCovid261Reports.set(s=>({...s,current:id,selectedRoles:[],runs:{...s.runs,[id]:{params:{...ctx.p},rows:rowsFor(id,ctx),head:[...HEAD[id]],roles:[],filterApplied:false,csv:''}}}))}
export function isPostCovid261Sheet(head:string[]){const s=postCovid261Reports.get();return s.enabled&&!!s.current&&same(head,HEAD[s.current])}
export function selectPostCovid261Role(role:string,selected:boolean){if(!postCovid261Reports.get().enabled||!ROLES.some(x=>x===role))return false;postCovid261Reports.set(s=>({...s,selectedRoles:selected?[...new Set([...s.selectedRoles,role])]:s.selectedRoles.filter(r=>r!==role)}));return true}
export function applyPostCovid261RoleFilter(){const s=postCovid261Reports.get(),r=s.runs['labcodes-dates'];if(!s.enabled||s.current!=='labcodes-dates'||!r)return false;postCovid261Reports.set({...s,runs:{...s.runs,'labcodes-dates':{...r,roles:[...s.selectedRoles],filterApplied:true,csv:''}}});return true}
export function postCovid261SheetRows(head:string[],raw:string[][]){const s=postCovid261Reports.get();if(!isPostCovid261Sheet(head)||s.current!=='labcodes-dates')return raw;const r=s.runs[s.current]!;return r.filterApplied?raw.filter(row=>r.roles.includes(row[12]??'')):raw}
const quote=(v:string)=>'"'+v.replaceAll('"','""')+'"';
export function savePostCovid261Csv(head:string[],rows:string[][],csv:string){const s=postCovid261Reports.get(),id=s.current;if(!id||!isPostCovid261Sheet(head))return false;const r=s.runs[id];if(!r||!same(rows,postCovid261SheetRows(head,r.rows))||csv!==[head,...rows].map(row=>row.map(quote).join(',')).join('\r\n'))return false;postCovid261Reports.set({...s,runs:{...s.runs,[id]:{...r,csv}}});return true}
export function postCovid261Snapshot():Record<string,boolean|number|string>{const s=postCovid261Reports.get();if(!s.enabled)return{};const id=s.current,r=id?s.runs[id]:undefined,p=r?.params??{},rows=r?postCovid261SheetRows(r.head,r.rows):[];
 const orders=id==='unresulted-orders'&&p.orderedTo1===TEAM&&[2,3,4].every(n=>!p['orderedTo'+n])&&p.excel===true&&rows.length===1&&rows[0]?.[0]===CHART&&rows[0]?.[4]===DATE&&rows[0]?.[5]==='EXTERNAL';
 const labs=id==='labcodes-dates'&&TESTS.every((test,i)=>p['labCode'+(i+1)]===test.code)&&[7,8,9].every(n=>!p['labCode'+n])&&p.excel===true&&r?.rows.length===7;
 const roles=labs&&r?.filterApplied===true&&same([...r.roles].sort(),[...ROLES].sort())&&rows.length===6&&TESTS.every(test=>rows.some(row=>row[8]===test.code))&&rows.every(row=>ROLES.some(role=>role===row[12]));
 const connections=id==='patient-connections'&&p.role1==='FNRESERVE'&&p.role2==='ABORG'&&p.match==='Patient Has at Least 1 Connection Listed Below'&&p.excel===true&&rows.length===2&&rows.some(row=>row[0]===CHART&&row[4]==='FNRESERVE')&&rows.some(row=>row[0]===PEER&&row[4]==='ABORG');
 return{postCovid261ReportId:id,postCovid261Rows:rows.length,postCovid261OrdersExact:orders,postCovid261LabCodesExact:labs,postCovid261RoleFilterExact:roles,postCovid261ConnectionsAnyExact:connections,postCovid261ActualCsv:!!r?.csv&&same(r.csv,[r.head,...rows].map(row=>row.map(quote).join(',')).join('\r\n')),postCovid261OriginalsRetained:immutable()===s.original,postCovid261AgeSexRetained:rows.length>0&&rows.every(row=>{const chart=id==='labcodes-dates'?row[2]:row[0],person=people().find(p=>p.chart===chart);return !!person&&row[id==='labcodes-dates'?4:2]===rsAge(person.dob)&&row[id==='labcodes-dates'?5:3]===person.gender}),postCovid261NoExternalExcel:true};
}
