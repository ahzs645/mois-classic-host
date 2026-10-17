import {createStore} from './sessionStore'
import {MHK_FINITE_CHART,MHK_FINITE_EMAIL,MHK_FINITE_FIXTURES,type MhkFiniteKind} from './cih-mhk-finite-contract'
import {enableMhkSource,isMhkSource,mhkSource} from './cih-mhk-source'
import {enableMhkScheduling,mhkScheduling,mhkRowOnline} from './cih-mhk-scheduling'
import {patientSavedEdits,isPatientSaved} from './patient-edits'
import {carePlanRecords} from './carePlanRecords'
import {schedulerStore,type SchedulerState} from './schedulerStore'
import {DESKTOP_PROVIDER_DEFAULT} from './session'
import type {ScreenReport} from '../host/screen-state'
type Slot=SchedulerState['added'][number]
type State={kind:MhkFiniteKind|null;original:Slot|null}
export const mhkFinite=createStore<State>(()=>({kind:null,original:null}))
export function enableMhkFinite(fixture:string){
 const kind=fixture===MHK_FINITE_FIXTURES.correct?'correct':fixture===MHK_FINITE_FIXTURES.retain?'retain':null
 if(!kind)return
 if(kind==='correct')enableMhkSource('invite')
 else enableMhkScheduling('slots')
 const original=kind==='retain'?schedulerStore.get().added.find(row=>row.key===mhkScheduling.get().providedKey):undefined
 mhkFinite.set({kind,original:original?structuredClone(original):null})
}
/** Boolean grading derives from actual committed records; no raw identity in reports. */
export function mhkFiniteOutcomes(chart:string,module:string,node:string,visibleEmail:string):ScreenReport{
 const source=mhkFinite.get(),owned=chart===MHK_FINITE_CHART&&isMhkSource(chart)
 const savedEmail=owned&&source.kind==='correct'&&patientSavedEdits(chart).emailHome===MHK_FINITE_EMAIL&&isPatientSaved(chart)
 const actualPrefs=carePlanRecords(chart).preferences.filter(row=>row.concept==='myhealthkey - BASIC')
 const incomplete=savedEmail&&actualPrefs.length===1&&actualPrefs[0]?.id===mhkSource.get().consentId&&actualPrefs[0]?.instruction==='ALLOW/INCOMPLETE'&&!actualPrefs[0]?.end&&!mhkSource.get().registered
 const state=schedulerStore.get(),session=mhkScheduling.get(),original=source.original
 const actualOriginal=original?state.added.find(row=>row.key===original.key):undefined
 const originalRetained=owned&&source.kind==='retain'&&!!original&&original.key===session.providedKey&&original.provider===DESKTOP_PROVIDER_DEFAULT&&original.offset===1&&original.kind==='slot'&&original.row.hr==='20'&&original.row.mn==='00'&&original.row.n==='3'&&original.row.code==='R'&&JSON.stringify(actualOriginal)===JSON.stringify(original)&&!state.removed.includes(original.key)
 const uniqueKeys=[...new Set(session.createdKeys)]
 const actual=uniqueKeys.map(key=>state.added.find(row=>row.key===key&&!state.removed.includes(key)))
 const newSlots=originalRetained&&uniqueKeys.length===2&&uniqueKeys.length===session.createdKeys.length&&actual.every(row=>row&&row.key!==original?.key&&row.provider===DESKTOP_PROVIDER_DEFAULT&&row.offset===1&&row.kind==='slot'&&row.row.hr==='20'&&['00','15'].includes(row.row.mn)&&row.row.code==='R'&&row.row.n==='3'&&row.row.chart===''&&mhkRowOnline(row.key))&&new Set(actual.map(row=>row?.row.mn)).size===2
 return {mhkFiniteMissingEmail:owned&&source.kind==='correct'&&visibleEmail===''&&!savedEmail,mhkFiniteEmailSaved:savedEmail,mhkFiniteEmailOnMain:savedEmail&&module==='chart'&&node==='demographic'&&visibleEmail===MHK_FINITE_EMAIL,mhkFiniteEmailOnIdentity:savedEmail&&module==='chart'&&node==='mhk'&&visibleEmail===MHK_FINITE_EMAIL,mhkFiniteIncompleteConsentSaved:incomplete,mhkFiniteOriginalSlotRetained:originalRetained,mhkFiniteOverlapRetained:newSlots&&module==='scheduler'&&node==='p-daybook',mhkFiniteNoExternalDelivery:true}
}
