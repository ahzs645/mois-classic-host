import type {ReportSpec,RSContext,RSField,RSPick} from './reportSpecs/types'
import {preference322,isPreference322,preference322Rows,recordPreference322Run,type Pref322Mode} from './cih-preference322-source'
import * as C from './cih-preference322-contract'
/** Only the captured Consent/Other coded term is source-established. Other
 * historical type/subject/concept dictionaries remain unknown, never borrowed
 * from inferred modern lookup IDs. */
export function preference322Lookup(type:string,subject:string,by:string):RSPick{
 const known=type.toUpperCase()==='CONSENT'&&subject.toUpperCase()==='OTHER'&&by==='Code'
 return{title:by==='Concept'?'Concept':'Preference Code',options:known?[C.PREF322_CODE]:[]}
}
export function preference322ParameterPatch(chart:string,key:string,value:string|boolean):Record<string,string|boolean>{
 if(!isPreference322(chart))return{}
 if(key==='type'||key==='subject')return{code:'',codeDescription:'',concept:''}
 if(key==='identifiedBy')return{code:'',codeDescription:'',concept:'',freeText:''}
 if(key==='code')return{codeDescription:value===C.PREF322_CODE?C.PREF322_TERM:''}
 return{}
}
export function withPreference322Spec(base:ReportSpec,chart:string,values:Record<string,string|boolean>={}):ReportSpec{
 if(!isPreference322(chart)||base.id!=='patient-preference-settings'||!base.output)return base
 const str=(key:string)=>{const value=values[key];return typeof value==='string'?value:''}
 const adapt=(f:RSField):RSField=>{
  if(f.kind==='row')return{...f,fields:f.fields.map(adapt)}
  if(f.kind==='columns')return{...f,columns:f.columns.map(col=>col.map(adapt))}
  if(f.kind==='section')return{...f,...(f.right?{right:adapt(f.right)}:{})}
  if(f.kind==='select'&&f.id==='type')return{...f,options:['','CONSENT']}
  if(f.kind==='select'&&f.id==='subject')return{...f,options:['','OTHER']}
  if(f.kind==='select'&&f.id==='instruction')return{...f,options:['',C.PREF322_INSTRUCTION]}
  if(f.kind==='radio'&&f.id==='provided')return{...f,options:['MRP','A Member Of','Either'],value:'MRP'}
  if(f.kind==='select'&&f.id==='connectionRole')return{...f,options:['','PCIPT']}
  if(f.kind==='select'&&f.id==='connectionResource')return{...f,options:['','ORG ROLE (INT)']}
  if(f.kind==='text'&&f.id==='code')return{...f,dots:preference322Lookup(str('type'),str('subject'),'Code')}
  if(f.kind==='text'&&f.id==='concept')return{...f,dots:preference322Lookup(str('type'),str('subject'),'Concept')}
  if(f.kind==='text'&&f.id==='serviceEpisode')return{...f,dots:{title:'Service Episode',options:[C.PREF322_EPISODE]}}
  if(f.kind==='text'&&f.id==='providedBy')return{...f,dots:{title:'Service Provided By',options:['ADMINISTRATOR',C.PREF322_MEMBER,'SUPPLIED OTHER TEAM']}}
  if(f.kind==='text'&&f.id==='connection')return{...f,dots:{title:'Connection',options:[C.PREF322_CONNECTION,'SUPPLIED OTHER ROLE']}}
  return f
 }
 return{...base,width:658,height:596,provenance:base.provenance+'; exact32278376 v5 retained2018 captures32278377/32278409–13',inferred:'Only this source profile: actual saved records, captured Consent/Other/01003 lookup, six print columns and captured CSV F–AD. Unshown historical dictionaries/CSV A–E are not reconstructed.',fields:base.fields.map(adapt),output:{...base.output,title:'PREFERENCE CHECK AS OF '+C.PREF322_DATE,cols:[7,20,7,12,34,20],head:[...C.PREF322_PRINT_HEAD],rows:ctx=>preference322Rows(ctx,'print'),excelHead:[...C.PREF322_CSV_HEAD],excelRows:ctx=>preference322Rows(ctx,'csv'),filters:[],footer:[]}}
}
export function recordPreference322Report(sid:string,chart:string,ctx:RSContext,mode:Pref322Mode,head:string[],rows:string[][],pages:string[]=[]){if(sid==='patient-preference-settings')recordPreference322Run(chart,mode,ctx,head,rows,pages)}

/** Only actual prior runs survive an explicit source report reopen. This never substitutes supplied answers. */
export function preference322InitialParameters(chart:string,sid:string,args:Record<string,unknown>):Record<string,unknown>{if(!isPreference322(chart)||sid!=='patient-preference-settings')return args;const run=preference322.get().runs.at(-1);return{...(run?.params??{}),...args}}
/** Source-owned exact-match booleans; typed values remain in their native parameter owner. */
export function preference322ParameterChecks(chart:string,sid:string,p:Record<string,string|boolean>):Record<string,boolean>{if(!isPreference322(chart)||sid!=='patient-preference-settings')return{};return{pref322ParamType:p.type==='CONSENT',pref322ParamSubject:p.subject==='OTHER',pref322ParamCodeMode:p.identifiedBy==='Code',pref322ParamCode:p.code===C.PREF322_CODE&&p.codeDescription===C.PREF322_TERM,pref322ParamInstruction:p.instruction===C.PREF322_INSTRUCTION,pref322ParamStart:p.start==='2017.01.01',pref322ParamEnd:p.end===C.PREF322_DATE,pref322ParamEpisode:p.serviceEpisode===C.PREF322_EPISODE,pref322ParamProvidedBy:p.providedBy===C.PREF322_MEMBER,pref322ParamMember:p.provided==='A Member Of',pref322ParamRole:p.connectionRole==='PCIPT',pref322ParamResource:p.connectionResource==='ORG ROLE (INT)',pref322ParamConnection:p.connection===C.PREF322_CONNECTION,pref322ParamCsv:p.csv===true,pref322ParamFreeMode:p.identifiedBy==='Free Text',pref322ParamFreeText:p.freeText==='VIOLENCE'}}
