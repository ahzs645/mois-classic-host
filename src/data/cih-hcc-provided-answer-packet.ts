/** Explicit fictional clinician packet for the current approved repository builder1.2.0.
 * These are supplied exercise facts, never inferred from source examples or defaults.
 * The 2024 source24814655 capture is version-distinct. Draft is not a submission. */
import type {CihSourceBuilderSession} from './cih-source-builder-session'
export const HCC_PROVIDED_ANSWER_PACKET:Record<string,string>={
  "veteranStatus": "N",
  "serviceDate": "2026-09-18",
  "dateReferralIntakeCompleted": "2026-09-18",
  "clientGrouping": "ACUTE",
  "medicationConcernsChoice": "Y",
  "woundSkinConcernsChoice": "N",
  "painConcernsChoice": "Y",
  "medicalFollowUpChoice": "Y",
  "eliminationChoice": "N",
  "mobilityChoice": "Y",
  "nutritionEatingHabitsChoice": "N",
  "sleepAndRestChoice": "N",
  "ADLAssistanceChoice": "Y",
  "lifestyleChoice": "N",
  "environmentChoice": "N",
  "financialChoice": "N",
  "historyOfViolence": "U",
  "contactRai": "N",
  "raiHomeCare": "U",
  "estimatedProgramStay": "3 TO 4 WEEKS",
  "treatmentGoals": "MAINTENANCE"
}
export function hccProvidedAnswerOutcomes(chart:string,state:CihSourceBuilderSession){
 const form=state.rows.find(row=>row.presetKey==='homecare-admission'&&!!row.formId&&state.states[row.formId]==='DRAFT')
 const data=state.values[form?.formId??'']??{}
 const normalized=(value:unknown)=>{const code=value!==null&&typeof value==='object'&&!Array.isArray(value)&&'code'in value&&typeof value.code==='string'?value.code:value;return typeof code==='string'?code.replaceAll('.','-'):code}
 const saved=chart==='900155'&&!!form&&data.createdBy==='TRAINING CLINICIAN'&&normalized(data.dateCreated)==='2026-09-18'&&Object.entries(HCC_PROVIDED_ANSWER_PACKET).every(([key,value])=>normalized(data[key])===value)
 return {cihHccProvidedAnswersSaved:saved,cihHccProvidedAnswerCount:saved?Object.keys(HCC_PROVIDED_ANSWER_PACKET).length:0,cihHccClinicalAssessmentPerformed:false,cihHccNmoSubmitted:false}
}
