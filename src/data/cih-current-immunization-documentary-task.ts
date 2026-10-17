import {createStore} from './sessionStore'
import type {MarEvent,MarOrder} from './marOrders'
import type {MarSession} from '../screens/MarView'
import type {ScreenReport} from '../host/screen-state'
import {CURRENT_IMM_JOIN_CASES as CASES,CURRENT_IMM_JOIN_GIVEN as GIVEN} from './cih-current-immunization-documentary-joins-contract'
import {seedCensusEncounter,censusInitialEncounterSession} from './cih-census-encounters'
import {cihMarSavedRecords} from './cihMarSaved'
import {workspaceStore} from './workspaceStore'
import {CURRENT_USER} from './tasks'
const C=CASES.notTransferred
export const CURRENT_IMM_NOT_TRANSFERRED_EVENT='CURRENT-IMM-NOTTRANSFERRED-EVENT'
export const CURRENT_IMM_NOT_TRANSFERRED_PARENT='CURRENT-IMM-NOTTRANSFERRED-PARENT'
export const currentImmDocumentaryTask=createStore(()=>({enabled:false,originalEncounter:''}))
/** Explicitly supplied already-completed documentary case; this does not create a new administration. */
export function enableCurrentImmDocumentaryTask(fixture:string){
 const enabled=fixture===C.fixture
 currentImmDocumentaryTask.set({enabled,originalEncounter:''})
 if(!enabled)return
 seedCensusEncounter(C.chart,'source','SUPPLIED EXISTING IMMUNIZATION DOCUMENTATION — ADMINISTRATIVE FOLLOW-UP ONLY')
 currentImmDocumentaryTask.set({enabled:true,originalEncounter:JSON.stringify(censusInitialEncounterSession(C.chart)?.saved??[])})
}
export const isCurrentImmDocumentaryTask=(chart:string)=>chart===C.chart&&currentImmDocumentaryTask.get().enabled
export function currentImmDocumentaryMarSeed(chart:string):MarSession|undefined{
 if(!isCurrentImmDocumentaryTask(chart))return
 const event:MarEvent={id:CURRENT_IMM_NOT_TRANSFERRED_EVENT,status:'OTHER PROVIDER',date:GIVEN.historicalDate,time:'',med:GIVEN.historicalProduct,generic:GIVEN.historicalProduct,dose:'',units:'',series:'',site:'',lot:'',by:GIVEN.historicalProvider,record:{id_chart:chart,id_encounter:'500001',stp_user_create:'SUPPLIED ORIGINAL DOCUMENTING CLINICIAN',stp_date_create:'2025.09.18 09:00',str_date_accuracy:'Day',str_location:GIVEN.historicalLocation,str_informed_consent:'UNKNOWN',str_medication_code:'',str_medication_code_system:'','cih:source-page':C.page,'cih:source-version':C.version,str_comment:GIVEN.notTransferredReview}}
 const order:MarOrder={id:CURRENT_IMM_NOT_TRANSFERRED_PARENT,orderDate:'',orderTime:'',med:event.med,orderBy:'Unknown',detail:'Supplied completed documentary MAR — no new administration',dosage:'',dosageUnit:'',frequency:'',duration:'',durationUnit:'',route:'',signed:{action:'',note:'',on:''},created:'2025.09.18 09:00 SUPPLIED ORIGINAL DOCUMENTING CLINICIAN',modified:'',events:[event],practice:true}
 return {added:[order],deleted:[],cancelled:[]}
}
export function currentImmDocumentaryOriginal(chart:string){
 if(!isCurrentImmDocumentaryTask(chart))return undefined
 const given=currentImmDocumentaryMarSeed(chart)!.added[0]!.events[0]!,rows=cihMarSavedRecords(chart),encounters=censusInitialEncounterSession(chart)?.saved??[],initial=currentImmDocumentaryTask.get().originalEncounter
 return rows.length===1&&JSON.stringify(rows[0])===JSON.stringify(given)&&encounters.filter(e=>e.id==='500001').length===1&&JSON.stringify(encounters)===initial?rows[0]:undefined
}
/** Only the actual selected immutable completed MAR event may start this source task. */
export function currentImmDocumentaryTaskContext(chart:string,event:MarEvent|undefined){
 const original=currentImmDocumentaryOriginal(chart)
 if(!original||!event||event.id!==original.id||JSON.stringify(event)!==JSON.stringify(original))return undefined
 return {sourceProfile:'current-imm-not-transferred',recordId:original.id,sourceEncounter:'500001',linkedTo:'MEDICATION ADMINISTRATION — record id: '+original.id+' / Encounter 500001'}
}
export function currentImmDocumentaryTaskMetadata(chart:string,args:Record<string,unknown>):Record<string,string>|undefined{
 const original=currentImmDocumentaryOriginal(chart),ctx=currentImmDocumentaryTaskContext(chart,original)
 if(!ctx||Object.entries(ctx).some(([key,value])=>args[key]!==value))return undefined
 return {recordId:ctx.recordId,cihParentEncounter:ctx.sourceEncounter,cihCurrentImmJoin:'notTransferred',cihSourcePage:C.page,cihSourceVersion:C.version}
}
export function currentImmDocumentarySavedTask(chart:string){
 if(!currentImmDocumentaryOriginal(chart))return undefined
 const rows=workspaceStore.get().tasks.filter(t=>t.chart===chart&&t.cihCurrentImmJoin==='notTransferred'),r=rows[0]
 const original=currentImmDocumentaryOriginal(chart)!,ctx=currentImmDocumentaryTaskContext(chart,original)!
 return rows.length===1&&r?.recordId===original.id&&r.cihParentEncounter==='500001'&&r.cihSourcePage===C.page&&r.cihSourceVersion===C.version&&r.linkedTo===ctx.linkedTo&&r.team===GIVEN.taskSourceTeamCaption&&!r.user&&r.p==='M'&&!r.group&&r.due===GIVEN.documentationDate&&r.task===GIVEN.taskSubject&&r.detail===GIVEN.taskDetail&&r.created===GIVEN.documentationDate&&r.createdBy===CURRENT_USER.name&&r.cihKey?r:undefined
}
export function currentImmDocumentaryTaskOutcomes(chart:string):ScreenReport{
 if(!isCurrentImmDocumentaryTask(chart))return{}
 return {currentImmNotTransferredOriginalRetained:!!currentImmDocumentaryOriginal(chart),currentImmNotTransferredSameRecordTaskSaved:!!currentImmDocumentarySavedTask(chart),currentImmNotTransferredExternalDelivered:false,currentImmNotTransferredPanoramaUpdated:false,currentImmNotTransferredClinicalAssessmentPerformed:false}
}
