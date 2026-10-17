import {createStore} from './sessionStore'
import {allergySession,addAdverseEvent,saveAefi,selectCihAefi,type EventAgent} from './allergySession'
import {seedCensusEncounter,censusInitialEncounterSession} from './cih-census-encounters'
import {workspaceStore} from './workspaceStore'
import {readRecordSignatureHistory} from './chart-basics-state'
import {CURRENT_USER,type TaskRow} from './tasks'
import {CURRENT_IMM_JOIN_CASES as CASES,CURRENT_IMM_JOIN_GIVEN as GIVEN,CURRENT_PREVIOUS_AEFI_MESSAGE_DETAIL} from './cih-current-immunization-documentary-joins-contract'
import type {ScreenReport} from '../host/screen-state'
const OUT=CASES.previousOutside,PAN=CASES.previousPanorama

export const currentPreviousAefi=createStore(()=>({kind:null as 'outside'|'panorama'|null,event:'',eventOriginal:'',encounterOriginal:''}))
const encounterOriginal=(chart:string)=>{const s=censusInitialEncounterSession(chart);return JSON.stringify(s?{saved:s.saved,notes:s.notes,measureLinks:s.measureLinks,orderLinks:s.orderLinks}:null)}
export function enableCurrentPreviousAefi(fixture:string){
 const kind=fixture===OUT.fixture?'outside':fixture===PAN.fixture?'panorama':null
 currentPreviousAefi.set({kind,event:'',eventOriginal:'',encounterOriginal:''})
 if(!kind)return
 const chart=kind==='outside'?OUT.chart:PAN.chart
 seedCensusEncounter(chart,'source','SUPPLIED PRE-EXISTING PREVIOUS-AEFI DOCUMENTARY IDENTITY — CLINICAL DETAILS UNPROVIDED')
 if(kind==='panorama')return
 const event=addAdverseEvent(chart,{onset:'',time:'',type:'',severity:'',comment:'Supplied prior AEFI documentary identity only; clinical findings and product codes are unprovided.',agents:[],reactions:[],eventType:'AEFI FORM',encounterId:'500001'})
 selectCihAefi(chart,event)
 currentPreviousAefi.set({kind,event,eventOriginal:JSON.stringify(allergySession(chart).events.find(e=>e.id===event)),encounterOriginal:encounterOriginal(chart)})
}
export const isCurrentPreviousAefi=(chart:string)=>chart===OUT.chart&&currentPreviousAefi.get().kind==='outside'
export const currentPreviousAefiPanorama=(chart:string)=>chart===PAN.chart&&currentPreviousAefi.get().kind==='panorama'
export function currentPreviousAefiOriginalValid(chart:string,event=currentPreviousAefi.get().event){
 if(!isCurrentPreviousAefi(chart)||event!==currentPreviousAefi.get().event)return false
 const p=currentPreviousAefi.get(),s=allergySession(chart)
 return !!event&&s.events.length===1&&JSON.stringify(s.events[0])===p.eventOriginal&&encounterOriginal(chart)===p.encounterOriginal&&s.links.length===0&&s.risks.length===0&&Object.keys(s.aefi).every(id=>id===event)&&Object.keys(s.parts).length===0&&readRecordSignatureHistory(`${chart}:events:${event}:aefi`).length===0
}
const CLOSING_SOURCE='Appendix C — previously reported, no new recommendations received'
const exactOptional:Record<string,string>={'cih:source':OUT.page,'cih:source-version':OUT.version,'cih:encounter':'500001','cih:previously-reported-origin':'outside-NH-and-Panorama','cih:documentary-draft':'Y',stp_record_state2:'DRAFT',str_comment:GIVEN.previousClosing,'cih:documentary-closing':CLOSING_SOURCE}
const invalidOptional=(values:Record<string,string>)=>Object.entries(exactOptional).some(([key,expected])=>!!values[key]?.trim()&&values[key]!==expected)
const allowed=new Set(['ui:supplemental','cih:source','cih:source-version','cih:encounter','cih:previously-reported-origin','cih:documentary-draft','stp_record_state2','str_comment','cih:documentary-closing'])
/** Scope is an explicitly incomplete local documentary draft, not ordinary clinical form completion. */
export function currentPreviousAefiDraftMissing(chart:string,event:string,encounter:string|null|undefined,values:Record<string,string>,agents:EventAgent[],marIds:string[]){
 const missing:string[]=[]
 if(!currentPreviousAefiOriginalValid(chart,event))missing.push('Retain the exact supplied original event and Encounter')
 if(encounter!=='500001')missing.push('Select the original actual Encounter500001')
 if(values['ui:supplemental']!==GIVEN.previousSupplemental)missing.push('Retain the exact independently supplied Section10 documentary packet')
 if(agents.length||marIds.length)missing.push('Unprovided biological product/MAR identity must remain blank')
 if(invalidOptional(values)||Object.entries(values).some(([key,value])=>value.trim()&&!allowed.has(key)))missing.push('Unprovided clinical answers must remain blank; this is an incomplete documentary draft')
 return missing
}
/** Called exclusively by the real native Save Form button for this explicit source fixture. */
export function saveCurrentPreviousAefiDraft(chart:string,event:string,encounter:string|null|undefined,values:Record<string,string>,agents:EventAgent[],marIds:string[]){
 if(currentPreviousAefiDraftMissing(chart,event,encounter,values,agents,marIds).length)return false
 saveAefi(chart,event,{'ui:supplemental':GIVEN.previousSupplemental,'cih:source':OUT.page,'cih:source-version':OUT.version,'cih:encounter':'500001','cih:previously-reported-origin':'outside-NH-and-Panorama','cih:documentary-draft':'Y',stp_record_state2:'DRAFT'})
 return true
}
export function currentPreviousAefiDraftSaved(chart:string){
 if(!currentPreviousAefiOriginalValid(chart))return false
 const r=allergySession(chart).aefi[currentPreviousAefi.get().event]
 return !!r&&r['ui:supplemental']===GIVEN.previousSupplemental&&r['cih:source']===OUT.page&&r['cih:source-version']===OUT.version&&r['cih:encounter']==='500001'&&r['cih:previously-reported-origin']==='outside-NH-and-Panorama'&&r['cih:documentary-draft']==='Y'&&r.stp_record_state2==='DRAFT'&&!invalidOptional(r)&&!Object.entries(r).some(([key,value])=>value.trim()&&!allowed.has(key))
}
export function currentPreviousAefiMessageContext(chart:string,event:string){return currentPreviousAefiOriginalValid(chart,event)&&currentPreviousAefiDraftSaved(chart)?{chart,recordId:event,linkedTo:'AEFI',sourceProfile:'current-previous-aefi',sourceEncounter:'500001'}:undefined}
export function currentPreviousAefiMessageMetadata(chart:string,args:Record<string,unknown>):Record<string,string>|undefined{
 const event=currentPreviousAefi.get().event,context=currentPreviousAefiMessageContext(chart,event)
 if(!context||Object.entries(context).some(([key,value])=>args[key]!==value))return undefined
 return {cihCurrentPreviousAefi:'139723639v37',cihOriginalEncounter:'500001'}
}
export function currentPreviousAefiSavedMessage(chart:string):TaskRow|undefined{
 if(!currentPreviousAefiDraftSaved(chart))return undefined
 const rows=workspaceStore.get().messages.filter(m=>m.chart===chart&&m.cihCurrentPreviousAefi==='139723639v37'),r=rows[0]
 return rows.length===1&&r?.recordId===currentPreviousAefi.get().event&&r.linkedTo==='AEFI'&&r.cihOriginalEncounter==='500001'&&r.subject===GIVEN.previousSubject&&r.detail===CURRENT_PREVIOUS_AEFI_MESSAGE_DETAIL&&r.sentTo===GIVEN.coordinator&&!r.copiedTo&&r.p==='M'&&r.from===CURRENT_USER.name&&r.sent==='2026.09.18'?r:undefined
}
/** Only documentary closing text; never a clinical recommendation, signer, professional status or new recommendation date. */
export function saveCurrentPreviousAefiClosing(chart:string,event:string,text:string){
 if(!currentPreviousAefiOriginalValid(chart,event)||!currentPreviousAefiDraftSaved(chart)||!currentPreviousAefiSavedMessage(chart)||text!==GIVEN.previousClosing)return false
 saveAefi(chart,event,{str_comment:text,'cih:documentary-closing':'Appendix C — previously reported, no new recommendations received'})
 return true
}
export function currentPreviousAefiOutcomes(chart:string):ScreenReport{
 if(!isCurrentPreviousAefi(chart))return{}
 const r=allergySession(chart).aefi[currentPreviousAefi.get().event]
 return {currentPreviousAefiOriginalRetained:currentPreviousAefiOriginalValid(chart),currentPreviousAefiSection10DraftSaved:currentPreviousAefiDraftSaved(chart),currentPreviousAefiSameEventMessageSaved:!!currentPreviousAefiSavedMessage(chart),currentPreviousAefiClosingMetadataSaved:currentPreviousAefiDraftSaved(chart)&&!!currentPreviousAefiSavedMessage(chart)&&r?.str_comment===GIVEN.previousClosing&&r?.['cih:documentary-closing']==='Appendix C — previously reported, no new recommendations received',currentPreviousAefiClinicalComplete:false,currentPreviousAefiNewRecommendation:false,currentPreviousAefiReportSigned:readRecordSignatureHistory(`${chart}:events:${currentPreviousAefi.get().event}:aefi`).some(row=>row.action==='SIGNED'),currentPreviousAefiExternalDelivered:false,currentPreviousAefiPanoramaQueried:false}
}
