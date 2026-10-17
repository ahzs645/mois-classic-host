import {createStore} from './sessionStore'
import {addPreference,carePlanRecords} from './carePlanRecords'
import {patientEdits,patientSavedEdits,updatePatient,savePatient,isPatientSaved} from './patient-edits'
import {cihRows,writeCihRows,saveCihDemographics,cihGroupSaved} from '../screens/cih-demographics-session'
import {chartSession} from './chartSession'
import {phaseIISummarySurfaces} from './cih-phaseii-summary-surfaces'
import type {MoisRecord} from './charts'
import type {CarePlanRow} from './carePlanRows'
import type {ScreenReport} from '../host/screen-state'
import * as C from './cih-phasei175-chart-review-contract'
const same=(a:unknown,b:unknown)=>JSON.stringify(a)===JSON.stringify(b)
const withoutSensitive=(value:ReturnType<typeof carePlanRecords>)=>({...value,preferences:value.preferences.map(pref=>pref.id===C.PHASEI175_REVIEW_PREF?{...pref,sensitive:false}:pref)})
export const phaseI175ChartReview=createStore(()=>({enabled:false,patient:'',connections:'',care:'',foreignCare:'',snapshots:''}))
export const isPhaseI175ChartReview=(chart:string)=>chart===C.PHASEI175_REVIEW_CHART&&phaseI175ChartReview.get().enabled
/** These are expressly given pre-existing records. Learners review AAI; never re-enter it. */
export function enablePhaseI175ChartReview(fixture:string){
 phaseI175ChartReview.set({enabled:false,patient:'',connections:'',care:'',foreignCare:'',snapshots:''});if(fixture!==C.PHASEI175_REVIEW_FIXTURE)return
 updatePatient(C.PHASEI175_REVIEW_CHART,{ethnicity:{self:{race:'FIRST NATIONS',category:'AAI',code:'',codeSystem:'',lookupProvenance:'Archived17531563 PDFp6 supplied previous answer; numeric identity unprovided'}},firstNationStatus:'Yes',aliasIds:[{code:'',desc:'TRAINING DISPLAY IDENTIFIER',value:'TRAINING-SELECTED-ITEM',demo:true,note:'Independent fictional already-entered administrative display example; not a health number'}]});savePatient(C.PHASEI175_REVIEW_CHART)
 writeCihRows(C.PHASEI175_REVIEW_CHART,'connection',[{id_connection:'phasei175-given-reserve',str_connection_type:'FNRESERVE',str_provider:'Blueberry River First Nations – Reserve',str_provider_source:'',dtm_start:'',str_note:'Already supplied historical answer; numeric role/provider/resource/start unprovided'},{id_connection:'phasei175-given-facility',str_connection_type:'ABORG',str_provider:'Blueberry River First Nations – Facility',str_provider_source:'',dtm_start:'',str_note:'Already supplied historical answer; numeric role/provider/resource/start unprovided'}]);saveCihDemographics(C.PHASEI175_REVIEW_CHART)
 addPreference(C.PHASEI175_REVIEW_CHART,{id:C.PHASEI175_REVIEW_PEER,type:'Directive',subject:'OTHER',identifiedBy:'Free Text',concept:'TRAINING PEER DISPLAY ITEM',start:'2026.09.18'})
 addPreference(C.PHASEI175_REVIEW_CHART,{id:C.PHASEI175_REVIEW_PREF,type:'Directive',subject:'OTHER',identifiedBy:'Free Text',concept:C.PHASEI175_REVIEW_TITLE,start:'2026.09.18'})
 addPreference(C.PHASEI175_REVIEW_FOREIGN,{id:'session-phasei175-foreign-display-preference',type:'Directive',subject:'OTHER',identifiedBy:'Free Text',concept:'TRAINING FOREIGN DISPLAY ITEM',start:'2026.09.18'})
 phaseI175ChartReview.set({enabled:true,patient:JSON.stringify(patientSavedEdits(C.PHASEI175_REVIEW_CHART)),connections:JSON.stringify(cihRows(C.PHASEI175_REVIEW_CHART,'connection',[],true)),care:JSON.stringify(withoutSensitive(carePlanRecords(C.PHASEI175_REVIEW_CHART))),foreignCare:JSON.stringify(carePlanRecords(C.PHASEI175_REVIEW_FOREIGN)),snapshots:JSON.stringify(chartSession(C.PHASEI175_REVIEW_CHART).snapshots)})
}
export function phaseI175ChartReviewOutcomes(chart:string,rows:readonly CarePlanRow[]):ScreenReport{
 if(!isPhaseI175ChartReview(chart))return{}
 const baseline=phaseI175ChartReview.get(),care=carePlanRecords(chart),pref=care.preferences.find(p=>p.id===C.PHASEI175_REVIEW_PREF)
 const originals=isPatientSaved(chart)&&same(patientEdits(chart),patientSavedEdits(chart))&&JSON.stringify(patientSavedEdits(chart))===baseline.patient&&cihGroupSaved(chart,'connection')&&JSON.stringify(cihRows(chart,'connection',[],true))===baseline.connections&&JSON.stringify(withoutSensitive(care))===baseline.care&&JSON.stringify(carePlanRecords(C.PHASEI175_REVIEW_FOREIGN))===baseline.foreignCare&&JSON.stringify(chartSession(chart).snapshots)===baseline.snapshots
 const targetRows=rows.filter(r=>r.sourceChart===chart&&r.sourceNode==='prefs'&&r.sourceRecordId===C.PHASEI175_REVIEW_PREF)
 return{phaseI175ReviewOriginalsRetained:originals,phaseI175ReviewAaiGiven:originals&&patientSavedEdits(chart).ethnicity?.self?.race==='FIRST NATIONS'&&patientSavedEdits(chart).firstNationStatus==='Yes',phaseI175ReviewTargetVisible:originals&&!!pref&&!pref.sensitive&&targetRows.length===1,phaseI175ReviewSensitiveSaved:originals&&pref?.sensitive===true,phaseI175ReviewSensitiveHidden:originals&&pref?.sensitive===true&&targetRows.length===0,phaseI175ReviewTearOffOwned:originals&&phaseIISummarySurfaces.get().chart===chart&&!phaseIISummarySurfaces.get().closed&&!!phaseIISummarySurfaces.get().text&&phaseIISummarySurfaces.get().rows===JSON.stringify(rows)}
}

/** Real selected Preference draft only; a saved value or different row cannot earn S. */
export function phaseI175ChartReviewDraftOutcomes(chart:string,node:string,record:MoisRecord|undefined,drafts:Record<string,MoisRecord>):ScreenReport{
 if(!isPhaseI175ChartReview(chart))return{}
 const patch=drafts[C.PHASEI175_REVIEW_PREF],saved=carePlanRecords(chart).preferences.find(pref=>pref.id===C.PHASEI175_REVIEW_PREF)
 return{phaseI175ReviewSensitiveDraft:node==='prefs'&&record?.id_chart_preference===C.PHASEI175_REVIEW_PREF&&(!record.id_chart||record.id_chart===chart)&&!!saved&&!saved.sensitive&&!!patch&&Object.keys(patch).length===1&&patch.str_sensitive==='Y'&&record.str_sensitive==='Y'}
}
