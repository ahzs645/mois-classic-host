import {createStore} from './sessionStore'
import {addPreference,carePlanRecords,type SessionPreference} from './carePlanRecords'
import {cihRows,writeCihRows,saveCihDemographics} from '../screens/cih-demographics-session'
import {patientEdits} from './patient-edits'
import type {MoisRecord} from './charts'
import {rsLike,type RSContext} from './reportSpecs/types'
import type {ScreenReport} from '../host/screen-state'
import * as C from './cih-preference322-contract'
export type Pref322Mode='print'|'csv'
export type Pref322Run={mode:Pref322Mode;params:Record<string,string|boolean>;head:string[];rows:string[][];identities:string[];pages:string[];visible:boolean}
export const preference322=createStore(()=>({enabled:false,parents:'',runs:[]as Pref322Run[]}))
export const isPreference322=(chart:string)=>chart===C.PREF322_CHART&&preference322.get().enabled
const charts=[C.PREF322_CHART,C.PREF322_PEER]
const people=()=>[C.PREF322_PATIENT,C.PREF322_PEER_PATIENT].map(p=>({...p,...patientEdits(p.chart)}))
const same=(a:unknown,b:unknown)=>JSON.stringify(a)===JSON.stringify(b)
const dotted=(v='')=>v.slice(0,10).replace(/[/-]/g,'.')
const displayDate=(v='')=>{const x=dotted(v).split('.');return x.length===3?Number(x[1])+'/'+Number(x[2])+'/'+x[0]:v}
const parentPacket=()=>JSON.stringify(charts.map(chart=>({chart,preferences:carePlanRecords(chart),connections:cihRows(chart,'connection',[],true),connectionDraft:cihRows(chart,'connection'),episodes:cihRows(chart,'chart_service',[],true),episodeDraft:cihRows(chart,'chart_service'),demographics:patientEdits(chart)})))
export function enablePreference322(){
 for(const [i,chart]of charts.entries()){
  const own=i===0
  const original={type:'Consent',subject:'OTHER',identifiedBy:'Code'as const,code:C.PREF322_CODE,concept:C.PREF322_TERM,subjectDetail:'Environmental',instruction:C.PREF322_INSTRUCTION,instructionDetail:C.PREF322_DETAIL,reason:'OTHER',reasonDetail:C.PREF322_REASON,start:C.PREF322_DATE,end:'',sensitive:false,showOnDemo:true,form:'IN PERSON',by:'CLIENT'}
  addPreference(chart,{...original,id:'preference322-'+chart+'-code'})
  // These two explicit training comparison rows have the same supplied literal,
  // not a fabricated production Concept ID. They exercise the source's stated
  // Free Text provenance exclusion without making a second clinical assessment.
  if(own){addPreference(chart,{...original,id:'preference322-free-text',identifiedBy:'Free Text',code:''});addPreference(chart,{...original,id:'preference322-concept',identifiedBy:'Concept',code:''});addPreference(chart,{...original,id:'preference322-stopped',identifiedBy:'Free Text',code:'',end:C.PREF322_DATE})}
  writeCihRows(chart,'connection',[{id_connection:'preference322-connection-'+chart,id_chart:chart,str_connection_type:'PCIPT',str_provider_source:'ORG ROLE (INT)',str_provider:own?C.PREF322_CONNECTION:'SUPPLIED OTHER ROLE',dtm_start:C.PREF322_DATE,dtm_end:'',str_member_care_team:'Y',str_include_demo:'Y',cih_lookup_selected:'Y',cih_source_page:'32278376'}])
  writeCihRows(chart,'chart_service',[{id_chart_service:'preference322-episode-'+chart,id_chart:chart,str_service_code_term:C.PREF322_EPISODE,str_service_mrp:'ADMINISTRATOR',cih_as_member_of:own?C.PREF322_MEMBER:'SUPPLIED OTHER TEAM',dtm_start:C.PREF322_DATE,dtm_end:'',cih_episode_code:'',cih_source_page:'32278376',cih_source_attachment:'32278409'}]);saveCihDemographics(chart)
 }
 preference322.set({enabled:true,parents:parentPacket(),runs:[]})
}
export const preference322ParentsRetained=()=>preference322.get().enabled&&preference322.get().parents===parentPacket()
export type Pref322Row={chart:string;preference:SessionPreference;connection:MoisRecord|undefined;episode:MoisRecord|undefined;print:string[];csv:string[]}
export function preference322Records(ctx:RSContext):Pref322Row[]{
 if(!preference322.get().enabled)return[]
 const out:Pref322Row[]=[]
 for(const p of people()){
  const connections=cihRows(p.chart,'connection',[],true).filter(r=>(!r.id_chart||r.id_chart===p.chart)&&ctx.like(ctx.val('connectionRole'),r.str_connection_type??'','equals')&&ctx.like(ctx.val('connectionResource'),r.str_provider_source??'','equals')&&ctx.like(ctx.val('connection'),r.str_provider??''))
  const episodes=cihRows(p.chart,'chart_service',[],true).filter(r=>{if(r.id_chart&&r.id_chart!==p.chart)return false;if(!ctx.like(ctx.val('serviceEpisode'),r.str_service_code_term??''))return false;const who=ctx.val('provided')==='A Member Of'?[r.cih_as_member_of??'']:ctx.val('provided')==='Either'?[r.str_service_mrp??'',r.cih_as_member_of??'']:[r.str_service_mrp??''];return who.some(value=>ctx.like(ctx.val('providedBy'),value))})
  const needsConnection=!!(ctx.val('connectionRole')||ctx.val('connectionResource')||ctx.val('connection'))
  const needsEpisode=!!(ctx.val('serviceEpisode')||ctx.val('providedBy'))
  if(needsConnection&&!connections.length||needsEpisode&&!episodes.length)continue
  for(const pref of carePlanRecords(p.chart).preferences){
   if(ctx.val('type')&&pref.type.toUpperCase()!==ctx.val('type').toUpperCase())continue
   if(ctx.val('subject')&&pref.subject.toUpperCase()!==ctx.val('subject').toUpperCase())continue
   const by=ctx.val('identifiedBy')
   if(by==='Code'&&(pref.identifiedBy!=='Code'||!ctx.like(ctx.val('code'),pref.code,'equals')))continue
   if(by==='Concept'&&(pref.identifiedBy!=='Concept'||!ctx.like(ctx.val('concept'),pref.concept)))continue
   if(by==='Free Text'&&(pref.identifiedBy==='Concept'||!ctx.like(ctx.val('freeText'),pref.concept)))continue
   if(ctx.val('instruction')&&pref.instruction!==ctx.val('instruction'))continue
   const start=dotted(pref.start)
   if(ctx.val('start')&&start<dotted(ctx.val('start'))||ctx.val('end')&&start>dotted(ctx.val('end')))continue
   if(pref.end&&!ctx.on('stopped'))continue
   for(const connection of connections.length?connections:[undefined])for(const episode of episodes.length?episodes:[undefined]){
    const print=[p.chart,p.last+', '+p.first,displayDate(pref.start),pref.type.toUpperCase(),pref.concept,pref.instruction]
    const csv=[displayDate(pref.start),displayDate(pref.end),pref.type.toUpperCase(),pref.subject,pref.concept,pref.identifiedBy==='Code'?pref.concept:'',pref.subjectDetail,pref.instruction,pref.instructionDetail,pref.reason,pref.reasonDetail,pref.sensitive?'Y':'N',pref.identifiedBy==='Code'?pref.code:'','',pref.identifiedBy==='Concept'?pref.concept:'',connection?.str_connection_type??'',connection?.str_provider_source??'',connection?.str_provider??'',displayDate(connection?.dtm_start),displayDate(connection?.dtm_end),episode?.str_service_code_term??'',episode?.str_service_mrp??'',episode?.cih_as_member_of??'',displayDate(episode?.dtm_start),displayDate(episode?.dtm_end),pref.form,pref.by,pref.showOnDemo?'Y':'N']
    out.push({chart:p.chart,preference:pref,connection,episode,print,csv})
   }
  }
 }
 return out
}
export const preference322Rows=(ctx:RSContext,mode:Pref322Mode)=>preference322Records(ctx).map(r=>r[mode])
export function recordPreference322Run(chart:string,mode:Pref322Mode,ctx:RSContext,head:string[],rows:string[][],pages:string[]=[]){if(!isPreference322(chart))return;const records=preference322Records(ctx);preference322.set(s=>({...s,runs:[...s.runs,{mode,params:{...ctx.p},head:[...head],rows:structuredClone(rows),identities:records.map(r=>r.chart+':'+r.preference.id+':'+(r.connection?.id_connection??'')+':'+(r.episode?.id_chart_service??'')),pages:[...pages],visible:false}]}))}
export function observePreference322Output(chart:string,mode:Pref322Mode,head:string[],rows:string[][],pages:string[]=[]){
 const state=preference322.get(),run=state.runs.at(-1)
 if(!isPreference322(chart)||!run||run.mode!==mode||!same(head,run.head)||!same(rows,run.rows))return false
 if(mode==='print'){
  if(!same(pages,run.pages))return false
  if(!head.every(cell=>pages.some(page=>page.includes(cell))))return false
  if(!rows.every(row=>row.every(cell=>!cell||pages.some(page=>page.includes(cell)))))return false
 }
 if(!run.visible)preference322.set(value=>({...value,runs:value.runs.map((row,index)=>index===value.runs.length-1?{...row,visible:true}:row)}))
 return true
}
const ctxFor=(p:Record<string,string|boolean>):RSContext=>({p,val:k=>{const value=p[k];return typeof value==='string'?value:''},on:k=>p[k]===true,like:rsLike,today:C.PREF322_DATE,patients:people()})
export function preference322Outcomes(chart:string):ScreenReport{
 if(!isPreference322(chart))return{}
 const s=preference322.get(),retained=preference322ParentsRetained()
 const valid=(r:Pref322Run)=>{const records=preference322Records(ctxFor(r.params));return retained&&r.visible&&(r.mode==='csv'?r.params.csv===true:r.params.csv!==true)&&same(r.head,r.mode==='print'?C.PREF322_PRINT_HEAD:C.PREF322_CSV_HEAD)&&same(r.rows,records.map(x=>x[r.mode]))&&same(r.identities,records.map(x=>x.chart+':'+x.preference.id+':'+(x.connection?.id_connection??'')+':'+(x.episode?.id_chart_service??'')))}
 const exact=(r:Pref322Run)=>r.params.type==='CONSENT'&&r.params.subject==='OTHER'&&r.params.instruction==='HIGH'&&r.params.start==='2017.01.01'&&r.params.end===C.PREF322_DATE&&r.params.serviceEpisode===C.PREF322_EPISODE&&r.params.providedBy===C.PREF322_MEMBER&&r.params.provided==='A Member Of'&&r.params.connectionRole==='PCIPT'&&r.params.connectionResource==='ORG ROLE (INT)'&&r.params.connection===C.PREF322_CONNECTION&&!r.params.stopped
 const code=(r:Pref322Run)=>valid(r)&&exact(r)&&r.params.identifiedBy==='Code'&&r.params.code===C.PREF322_CODE&&r.rows.length===1
 const printed=s.runs.some(r=>r.mode==='print'&&code(r)),csv=s.runs.some(r=>r.mode==='csv'&&code(r))
 const free=s.runs.some(r=>r.mode==='csv'&&valid(r)&&exact(r)&&r.params.identifiedBy==='Free Text'&&r.params.freeText==='VIOLENCE'&&r.rows.length===2&&r.identities.every(id=>!id.includes('concept')&&!id.includes('stopped')))
 return{pref322ParentsRetained:retained,pref322PrintVisible:printed,pref322CodeCsvVisible:csv,pref322FreeTextCsvVisible:free,pref322AllReady:printed&&csv&&free,pref322PhysicalPrintPerformed:false}
}
