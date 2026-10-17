import {createStore} from './sessionStore'
import {patientSavedEdits} from './patient-edits'
import type {BenefitEntry} from './patients'
import {SRSP259_CHART,SRSP259_SOURCE,SRSP259_CASE} from './cih-srsp259-contract'
export const srsp259Source=createStore(()=>({enabled:false,unknownAmount:false}))
export function enableSrsp259(chart:string,unknownAmount=false){if(chart===SRSP259_CHART)srsp259Source.set({enabled:true,unknownAmount})}
export function isSrsp259(chart:string){return chart===SRSP259_CHART&&srsp259Source.get().enabled}
export function validSrsp259Benefit(chart:string,row:BenefitEntry){return isSrsp259(chart)&&row.source==='ASSISTANCE'&&row.service==='SRSP'&&row.sourcePageId===SRSP259_SOURCE&&row.sourceLiteralOnly===true&&row.sourceContactInfo===SRSP259_CASE.contact&&row.start===SRSP259_CASE.start&&row.stop===SRSP259_CASE.stop&&row.coverage===SRSP259_CASE.coverage&&row.demo===true&&row.carePlan===true&&!row.note&&!row.stopReason&&!row.status&&row.deductible===(srsp259Source.get().unknownAmount?'':SRSP259_CASE.deductible)}
/** Committed patient Benefits rows, never disconnected completion flags or pending editor state. */
export function srsp259Outcomes(chart:string):Record<string,boolean|number>{if(!isSrsp259(chart))return{};const rows=(patientSavedEdits(chart).benefits??[]).filter(row=>row.source==='ASSISTANCE'&&row.service==='SRSP'),saved=rows.length===1&&validSrsp259Benefit(chart,rows[0]!);return{srspSourceEnabled:true,srspSavedCount:rows.length,srspGivenBenefitSaved:saved,srspKnownAmountSaved:saved&&!srsp259Source.get().unknownAmount,srspUnknownAmountBlank:saved&&srsp259Source.get().unknownAmount&&rows[0]?.deductible==='',srspClinicalAnswersUnprovided:rows.every(row=>!row.note),srspSourceLiteralRetained:saved&&rows[0]?.sourcePageId===SRSP259_SOURCE&&rows[0]?.sourceLiteralOnly===true}}
