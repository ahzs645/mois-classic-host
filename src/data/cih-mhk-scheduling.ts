import {seedCensusEncounter} from './cih-census-encounters'
import {createStore} from './sessionStore'
import {schedulerStore,currentRow,dayRows} from './schedulerStore'
import {DESKTOP_PROVIDER_DEFAULT} from './session'
import {carePlanRecords,addPreference,updatePreference} from './carePlanRecords'
import {MHK_SOURCE_CHART,enableMhkSource} from './cih-mhk-source'
export type MhkSchedulingCase='slots'|'published'|'reason'|'report'
const fresh=()=>({enabled:false,kind:'slots' as MhkSchedulingCase,providedKey:'',online:{} as Record<string,boolean>,createdKeys:[] as string[],patientStated:'' as string,reasonSaved:false,reportInstructions:[] as string[],reportIncludeStopped:false,reportGenerated:false})
export const mhkScheduling=createStore(fresh)
export const isMhkScheduling=()=>mhkScheduling.get().enabled
export function enableMhkScheduling(kind:MhkSchedulingCase){
 enableMhkSource('registered');mhkScheduling.set({...fresh(),enabled:true,kind})
 if(kind==='report'){
  const initial=carePlanRecords(MHK_SOURCE_CHART).preferences.find(p=>p.concept==='myhealthkey - BASIC')
  if(initial)updatePreference(MHK_SOURCE_CHART,initial.id,{start:'2026.09.01',end:'2026.09.10'})
  addPreference(MHK_SOURCE_CHART,{type:'CONSENT',subject:'OTHER',identifiedBy:'Concept',concept:'myhealthkey - BASIC',code:'',instruction:'ALLOW/INCOMPLETE',reason:'SELF CHOICE',subjectDetail:'Patient Registration',start:'2026.09.11',end:'2026.09.17',showOnDemo:true})
  addPreference(MHK_SOURCE_CHART,{type:'CONSENT',subject:'OTHER',identifiedBy:'Concept',concept:'myhealthkey - BASIC',code:'',instruction:'NOT ALLOW',reason:'SELF CHOICE',subjectDetail:'Patient Deregistration',start:'2026.09.18',showOnDemo:true})
  return
 }
 const before=new Set(schedulerStore.get().added.map(a=>a.key)),offset=kind==='slots'?1:kind==='reason'?38:0
 schedulerStore.createSlots(DESKTOP_PROVIDER_DEFAULT,offset,[{hr:'20',mn:'00',code:'R',n:'3'}])
 const added=schedulerStore.get().added.find(a=>!before.has(a.key))!;let patientStated=''
 if(kind==='reason'){
  patientStated='PROVIDED ONLINE VISIT TYPE; provided administrative booking note.'
  seedCensusEncounter(MHK_SOURCE_CHART,'source','PROVIDED ONLINE VISIT TYPE')
  schedulerStore.updateAppointment(added.key,{row:{enc:'500001'}})
  schedulerStore.fillExistingAppointmentSlot(added.key,{chart:MHK_SOURCE_CHART,first:'PATIENT',last:'TRAINING',reason:'PROVIDED ONLINE VISIT TYPE'})
 }
 mhkScheduling.set(s=>({...s,providedKey:added.key,online:{[added.key]:kind!=='slots'},patientStated}))
}
export function mhkRowOnline(key:string){return isMhkScheduling()&&mhkScheduling.get().online[key]===true}
export function toggleMhkRowOnline(key:string){if(!isMhkScheduling()||!schedulerStore.get().added.some(a=>a.key===key))return false;mhkScheduling.set(s=>({...s,online:{...s.online,[key]:!s.online[key]}}));return true}
export function commitMhkCreatedSlots(keys:string[]){if(!isMhkScheduling())return;const actual=keys.filter(key=>schedulerStore.get().added.some(a=>a.key===key&&a.kind==='slot'));mhkScheduling.set(s=>({...s,createdKeys:[...s.createdKeys,...actual],online:{...s.online,...Object.fromEntries(actual.map(key=>[key,true]))}}))}
export function commitMhkVisitReason(key:string,reason:string){const s=mhkScheduling.get();if(!s.enabled||s.kind!=='reason'||key!==s.providedKey||!reason.trim())return false;schedulerStore.setReason(key,reason);mhkScheduling.set(p=>({...p,reasonSaved:true}));return true}
export function mhkSchedulingSnapshot():Record<string,string|boolean|number>{
 const s=mhkScheduling.get();if(!s.enabled)return{};const row=currentRow(),record=schedulerStore.get().added.find(a=>a.key===s.providedKey),reason=record?dayRows(schedulerStore.get(),record.provider,record.offset).find(r=>r.key===record.key)?.reason:''
 return{mhkSlotsCreated:s.createdKeys.filter(key=>schedulerStore.get().added.some(a=>a.key===key&&!schedulerStore.get().removed.includes(key))).length,mhkSlotsPublished:s.createdKeys.every(key=>mhkRowOnline(key))&&s.createdKeys.length>0,mhkProvidedSlotRetained:!!record&&!schedulerStore.get().removed.includes(record.key),mhkProvidedSlotBooked:record?.kind==='booked'&&record.row.chart===MHK_SOURCE_CHART,mhkCurrentOnline:!!row&&mhkRowOnline(row.key),mhkCurrentChartPickerAllowed:!!row&&!mhkRowOnline(row.key),mhkReasonSaved:s.reasonSaved&&reason==='PROVIDED ADMINISTRATIVE BOOKING LABEL',mhkPatientStatedReasonRetained:s.patientStated==='PROVIDED ONLINE VISIT TYPE; provided administrative booking note.',mhkReportGenerated:s.reportGenerated,mhkReportPreferenceCount:s.reportInstructions.length,mhkReportActiveOnly:!s.reportIncludeStopped,mhkReportAllow:s.reportInstructions.includes('ALLOW'),mhkReportIncomplete:s.reportInstructions.includes('ALLOW/INCOMPLETE'),mhkReportDoNotAllow:s.reportInstructions.includes('DO NOT ALLOW'),mhkSchedulingLocalOnly:true}
}
export function mhkPreferenceReport(includeStopped:boolean){
 if(!isMhkScheduling())return[]
 const rows=carePlanRecords(MHK_SOURCE_CHART).preferences.filter(p=>p.concept==='myhealthkey - BASIC'&&(includeStopped||!p.end)).map(p=>({id:p.id,chart:MHK_SOURCE_CHART,concept:p.concept,instruction:p.instruction==='NOT ALLOW'?'DO NOT ALLOW':p.instruction,start:p.start,end:p.end||''}))
 mhkScheduling.set(s=>({...s,reportGenerated:true,reportIncludeStopped:includeStopped,reportInstructions:rows.map(r=>r.instruction)}));return rows
}
