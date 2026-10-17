import {createStore} from './sessionStore'
import {tb2017TreatmentOutcomes,tb2017TreatmentMedSession,tb2017TreatmentEdition,tb2017TreatmentProfile} from './cih-tb2017-treatment'
import {TB2017_TREATMENT_MED_ID} from './cih-tb2017-treatment-contract'
import {TB2024_COMPLETION_NOTICE} from './cih-tb2024-treatment-contract'
import type {ScreenReport} from '../host/screen-state'
export type TbCurrentTreatmentNotice={chart:string;encounter:string;medication:string;to:string;subject:string;body:string;kind:'local-content-draft'}
export const tbCurrentTreatmentNotice=createStore<TbCurrentTreatmentNotice|null>(null)
export const isTbCurrentTreatment=(chart:string)=>chart==='900249'&&tb2017TreatmentEdition.get()==='current'&&tb2017TreatmentProfile.get()!==null
export function validTbCurrentTreatmentNotice(d:TbCurrentTreatmentNotice){return isTbCurrentTreatment(d.chart)&&tb2017TreatmentProfile.get()===1&&d.encounter==='500002'&&d.medication===TB2017_TREATMENT_MED_ID&&d.kind==='local-content-draft'&&d.to===TB2024_COMPLETION_NOTICE.to&&d.subject===TB2024_COMPLETION_NOTICE.subject&&d.body===TB2024_COMPLETION_NOTICE.body}
export function saveTbCurrentTreatmentNotice(d:TbCurrentTreatmentNotice){if(!validTbCurrentTreatmentNotice(d)||!tb2017TreatmentOutcomes(d.chart).cihTbCurrentTreatmentTaskSaved)return false;tbCurrentTreatmentNotice.set(structuredClone(d));return true}
export function tbCurrentTreatmentNoticeOutcomes(chart:string):ScreenReport{if(!isTbCurrentTreatment(chart))return{};const state=tb2017TreatmentOutcomes(chart),notice=tbCurrentTreatmentNotice.get(),sameMedication=!!tb2017TreatmentMedSession.get()?.ltmAdded.some(m=>m.id===TB2017_TREATMENT_MED_ID),saved=!!notice&&validTbCurrentTreatmentNotice(notice)&&sameMedication&&state.cihTbCurrentTreatmentTaskSaved===true;return{cihTbCurrentTreatmentNoticeSaved:saved,cihTbCurrentTreatmentCombinedSaved:state.cihTbCurrentTreatmentTaskSaved===true&&(tb2017TreatmentProfile.get()===0||saved),cihTbCurrentTreatmentNoExternalSend:true}}
