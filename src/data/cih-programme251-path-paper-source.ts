import {createStore} from './sessionStore'
import {cihDocuments} from './cih-document-session'
import {carePlanRecords} from './carePlanRecords'
import type {QuickEntryTemplate} from './quickEntryTemplates'
import type {ChartAttachment} from './charts/types'
import {PATH251_PAPER_FIXTURES,PATH251_PAPER_FILES,PATH251_PREFERENCE_TERMS,PATH251_PAPER_DETAILS,type Path251PaperKind} from './cih-programme251-path-paper-contract'
import papers from './cih-programme251-path-paper-files.json'
export const path251Papers=createStore<{kind:Path251PaperKind|null;bindings:Record<string,{file:string;docType:string}[]>}>({kind:null,bindings:{}})
export const path251PaperFiles:Record<string,ChartAttachment>=Object.fromEntries(Object.entries(papers).map(([file,value])=>[file,{kind:'pdf',url:'data:application/pdf;base64,'+value.base64}]))
export const isPath251Papers=(chart:string)=>chart==='900251'&&path251Papers.get().kind!==null
export function seedPath251Papers(fixture:string){const kind=PATH251_PAPER_FIXTURES[fixture as keyof typeof PATH251_PAPER_FIXTURES];path251Papers.set({kind:kind??null,bindings:{}});if(kind)cihDocuments.set(s=>({...s,files:Object.values(PATH251_PAPER_FILES).map(name=>({name,folder:'OneDrive' as const,pages:1,owner:'TRAINING',rotation:0,attached:false}))}))}
export function path251PreferenceTerms<T extends {code:string;description:string}>(chart:string,subject:string,by:string,rows:T[]):(T|{code:string;description:string})[]{return isPath251Papers(chart)&&subject==='OTHER'&&by==='Code'?[...PATH251_PREFERENCE_TERMS]:rows}
export function path251QuickEntryTemplates(chart:string,rows:QuickEntryTemplate[]):QuickEntryTemplate[]{if(!isPath251Papers(chart)||path251Papers.get().kind!=='risk')return rows;return [{id:'source-path-252707751-home-risk-assessment',group:'Chart Preference',name:'HOME RISK ASSESSMENT',description:'Original252707751 read-only definition and supplied MEDIUM/OTHER/PHONE/OTHER chart values; no assessment calculation.',preference:{type:'Consent',subject:'OTHER',identifiedBy:'Code',code:'01002',concept:'HOME RISK ASSESSMENT',instruction:'MEDIUM',sensitive:false,showOnDemo:true,chart:{reason:'OTHER',form:'PHONE',by:'OTHER'}}},...rows.filter(row=>row.group!=='Chart Preference'||row.name!=='HOME RISK ASSESSMENT')]}
export function projectPath251PaperAttachments(chart:string,target:string|null,rows:readonly {file:string;docType:string}[]){if(!isPath251Papers(chart)||!target?.startsWith('preference:'))return;const next=rows.map(row=>({file:row.file,docType:row.docType}));if(JSON.stringify(path251Papers.get().bindings[target])===JSON.stringify(next))return;path251Papers.set(s=>({...s,bindings:{...s.bindings,[target]:next}}))}
export function path251PaperSnapshot(chart='900251'):Record<string,boolean>{if(!isPath251Papers(chart))return{};const kind=path251Papers.get().kind;if(!kind)return{};const pref=carePlanRecords(chart).preferences.find(row=>row.type==='Consent'&&row.subject==='OTHER'&&row.identifiedBy==='Code'&&row.code===(kind==='risk'?'01002':'01009')&&row.concept===(kind==='risk'?'HOME RISK ASSESSMENT':'HOME SUPPORT CLIENT SERVICE AGREEMENT')&&row.instruction===(kind==='risk'?'MEDIUM':'ALLOW')&&row.instructionDetail===PATH251_PAPER_DETAILS[kind]&&row.reason==='OTHER'&&row.form===(kind==='risk'?'PHONE':'PAPER')&&row.by===(kind==='risk'?'OTHER':'CLIENT')&&row.start==='2026.09.18'&&!row.end&&!row.sensitive&&row.showOnDemo),bound=!!pref&&(path251Papers.get().bindings['preference:'+pref.id]??[]).some(row=>row.file===PATH251_PAPER_FILES[kind]&&row.docType==='SUPPORTING DOCUMENT'&&path251PaperFiles[row.file]?.kind==='pdf');return {
  programme251PathPreferenceMetadataSaved: !!pref,
  // The chooser binds a file before the learner classifies it in the list.
  programme251PathPreferencePaperLinked: !!pref && (path251Papers.get().bindings['preference:'+pref.id] ?? [])
    .some(row => row.file === PATH251_PAPER_FILES[kind] && path251PaperFiles[row.file]?.kind === 'pdf'),
  programme251PathPreferenceSupportingPaperSaved: bound,
}}
