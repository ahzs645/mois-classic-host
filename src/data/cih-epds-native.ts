import contract from './cih-epds-native-contract.json'
import {localMeasureRecord,saveLocalMeasureRecord} from './cih-moved-measures'
import {MOIS_TODAY} from './patients'
import {SESSION_USER} from './session'
import type {CihHearingForm} from './cih-dynamic-form-session'

/** Captured form105 arithmetic and Q10 text only; no interpretation or care decision. */
export const EPDS_NATIVE=contract
export type EpdsBinding={score:string;response10:string}
export type EpdsAnswers=Record<string,string>
const answerKey=(binding:EpdsBinding,field:string)=>`ui:epds105:${binding.score}:${field}`
export function epdsAnswers(values:Record<string,string>,binding:EpdsBinding):EpdsAnswers{return Object.fromEntries(contract.questions.map(question=>[question.field,values[answerKey(binding,question.field)]??'']))}
export function epdsNativeResult(answers:EpdsAnswers):{total:string;response10:string}|null{
 if(!contract.questions.every(question=>question.options.some(option=>option.value===answers[question.field])))return null
 return {total:String(contract.questions.reduce((sum,question)=>sum+Number(answers[question.field]),0)),response10:({'0':'Never','1':'Hardly Ever','2':'Sometimes','3':'Yes, quite often'} as Record<string,string>)[answers.str_field_0010]!}
}
export function epdsMeasureId(parentId:string,binding:EpdsBinding){return `cih-epds105:${parentId}:${binding.score}`}
export function saveEpdsCalculator(chart:string,encounter:string,parentId:string,binding:EpdsBinding,answers:EpdsAnswers,allowOtherUsers:boolean,locked:boolean):Record<string,string>|null{
 const result=epdsNativeResult(answers)
 if(!chart||!encounter||!parentId||allowOtherUsers||locked||!result)return null
 const id=epdsMeasureId(parentId,binding),previous=localMeasureRecord(chart,id)
 if(previous&&(previous.id_encounter!==encounter||previous.str_epds_parent!==parentId))return null
 saveLocalMeasureRecord(chart,{id_measure:id,id_chart:chart,id_encounter:encounter,dtm_collect_date:previous?.dtm_collect_date??MOIS_TODAY,str_code:contract.testCode,str_description:'EDINBURGH POSTNATAL DEPRESSION SCORE',str_value:result.total,str_order_by:SESSION_USER,str_epds_parent:parentId,str_epds_binding:binding.score,str_epds_form:'105',str_epds_answers:JSON.stringify(answers),str_epds_response10:result.response10,str_epds_allow_other_users:'N',str_epds_contract_sha256:contract.sourceSha256,str_comment:'Captured native form105 arithmetic; clinician-supplied fictional answers. No interpretation or recommendation.'})
 return {...Object.fromEntries(contract.questions.map(question=>[answerKey(binding,question.field),answers[question.field]!])),[binding.score]:result.total,[binding.response10]:result.response10,[answerKey(binding,'measure')]:id}
}
export function epdsSavedParentMatches(chart:string,parent:CihHearingForm|undefined,binding:EpdsBinding):boolean{
 if(!parent)return false
 const answers=epdsAnswers(parent.values,binding),result=epdsNativeResult(answers),record=localMeasureRecord(chart,epdsMeasureId(parent.id,binding))
 return !!result&&!!record&&record.id_chart===chart&&record.id_encounter===parent.encounterId&&record.str_epds_parent===parent.id&&record.str_epds_binding===binding.score&&record.str_epds_contract_sha256===contract.sourceSha256&&record.str_code==='40001'&&record.str_value===result.total&&record.str_epds_response10===result.response10&&record.str_epds_answers===JSON.stringify(answers)&&record.str_epds_allow_other_users==='N'&&parent.values[binding.score]===result.total&&parent.values[binding.response10]===result.response10&&parent.values[answerKey(binding,'measure')]===record.id_measure
}
