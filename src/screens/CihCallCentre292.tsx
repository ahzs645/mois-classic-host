import{useState}from 'react'
import{DirectorySearchWindow}from './DirectorySearchWindow'
import type{DirectoryEntry}from '../data/providers'
import{CALL292_CASES}from '../data/cih-callcentre292-contract'
import{PBInput,PBSelect,PBButton,usePBInstrumentation}from '../pb'
import{usePatient,usePatientRoster}from '../data/patient-context'
import{useCarePlanRecords}from '../data/carePlanRecords'
import{useSchedulerStore}from '../data/schedulerStore'
import{useScreenReport}from '../host/screen-state'
import{useEncounterSession}from '../host/encounterArea'
import{AdvancedLookupDialog}from './AdvancedLookupDialog'
import{call292,editCall292Inline,pickCall292,call292Outcomes}from '../data/cih-callcentre292-source'
import{CALL292_LOCATION}from '../data/cih-callcentre292-contract'
export function CihCallCentre292Reporter(){const patient=usePatient();call292.use();useSchedulerStore();useCarePlanRecords(patient.chart);useScreenReport(call292Outcomes());return null}
export function CihCallCentre292InlineCell({column}:{column:string}){const host=usePBInstrumentation(),s=call292.use(),r=s.draft;const names:Record<string,string>={hr:'appt-hr',mn:'appt-mn',code:'appt-code',mode:'appt-mode',n:'appt-slots',chart:'appt-chart',first:'appt-first',last:'appt-last',reason:'visit-reason',loc:'appt-location'};if(column==='chartDots')return <PBButton data-tutorial-id='host.mois.lookup.chart' onClick={()=>{host?.report('lookup',{field:'chart'});call292.set(v=>({...v,lookup:true}))}}>…</PBButton>;if(!names[column])return <span>{r[column]??''}</span>;if(['code','mode','loc'].includes(column))return <PBSelect w='100%' options={column==='code'?['','INJ']:column==='mode'?['','DE']:['',CALL292_LOCATION]} value={r[column]} data-tutorial-id={'host.mois.field.'+names[column]} onChange={e=>editCall292Inline(column,e.target.value)}/>;return <PBInput w='100%' readOnly={['chart','first','last'].includes(column)} value={r[column]} data-tutorial-id={'host.mois.field.'+names[column]} onChange={e=>editCall292Inline(column,e.target.value)}/>}
export function CihCallCentre292Dialogs(){const s=call292.use(),roster=usePatientRoster();return <>{s.lookup&&<AdvancedLookupDialog chart={s.draft.chart} roster={roster} zIndex={110} onPick={chart=>{const who=roster.find(p=>p.chart===chart);if(who)pickCall292(who.chart,who.first,who.last)}} onClose={()=>call292.set(v=>({...v,lookup:false}))}/>} {s.error&&<p role='alert'>{s.error}</p>}</>}
export function CihCallCentre292Reason(){const s=call292.use();return <PBInput w='100%' value={s.draftReason} data-tutorial-id='host.mois.field.call292-reason' onChange={e=>call292.set(v=>({...v,draftReason:e.target.value}))}/>}

/** Earlier81004648 provider field opens the actual full native directory search. */
export function CihCallCentre292Provider({provider,onProvider}:{provider:string;onProvider?:(provider:string)=>void}){const host=usePBInstrumentation(),[open,setOpen]=useState(false);const entries:DirectoryEntry[]=[...new Set(Object.values(CALL292_CASES).map(s=>s.provider))].map(name=>({name,type:'ORGROLE',active:true}));return <><span className='pb-inputgroup' style={{width:197}}><PBInput readOnly w={176} value={provider}/><PBButton bare className='pb-inputgroup__btn' data-tutorial-id='host.mois.lookup.call292-provider' onClick={()=>{host?.report('lookup',{field:'call292-provider'});setOpen(true)}}>▾</PBButton></span>{open&&<DirectorySearchWindow initial={provider} entries={entries} tutorialIds={{name:'host.mois.field.call292-provider-search',group:'host.mois.field.call292-provider-group'}} onPick={entry=>{onProvider?.(entry.name);host?.report('daybookFor',{provider:entry.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')});setOpen(false)}} onClose={()=>setOpen(false)}/>}</>}
