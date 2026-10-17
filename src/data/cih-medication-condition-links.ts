import type {MoisRecord} from './charts'
import type {Med,MedSession} from '../screens/medication-model'

/** Local identity metadata for the actual two-way relation captured in the
 * archived MOIS2.30.35 patch, slide24. Not a claimed vendor export column. */
export type MedicationConditionLink = {chart:string; conditionId:string}
export type MedicationConditionRequest = {
 chart:string; mode:'rx'|'ltm'; medId:string; medWitness:string
 conditionId?:string; conditionWitness?:string
}
export const medicationConditionKey=(mode:'rx'|'ltm',id:string)=>`${mode}:${id}`
export function ownedCondition(chart:string,rows:MoisRecord[],id:string):MoisRecord|undefined {
 const matching=rows.filter(row=>row.id_health_issue===id&&(!row.id_chart||row.id_chart===chart))
 return matching.length===1?matching[0]:undefined
}
function ownedMedication(chart:string,rows:Med[],id:string):Med|undefined {
 const matching=rows.filter(row=>row.id===id&&(!row.record?.id_chart||row.record.id_chart===chart))
 return matching.length===1?matching[0]:undefined
}
export function beginMedicationCondition(chart:string,mode:'rx'|'ltm',rows:Med[],id:string):MedicationConditionRequest|null {
 const med=ownedMedication(chart,rows,id)
 return chart&&med?{chart,mode,medId:id,medWitness:JSON.stringify(med)}:null
}
export function chooseMedicationCondition(request:MedicationConditionRequest,chart:string,meds:Med[],conditions:MoisRecord[],id:string):MedicationConditionRequest|null {
 const med=ownedMedication(chart,meds,request.medId),condition=ownedCondition(chart,conditions,id)
 return request.chart===chart&&med&&JSON.stringify(med)===request.medWitness&&condition
  ?{...request,conditionId:id,conditionWitness:JSON.stringify(condition)}:null
}
/** Save validates live identities plus both captured record witnesses. No
 * prescription/dose/clinical fields, peer links or other folders are changed. */
export function commitMedicationCondition(request:MedicationConditionRequest,chart:string,mode:'rx'|'ltm',currentId:string,meds:Med[],conditions:MoisRecord[],session:MedSession):MedSession|null {
 if(request.chart!==chart||request.mode!==mode||request.medId!==currentId||!request.conditionId)return null
 const med=ownedMedication(chart,meds,request.medId),condition=ownedCondition(chart,conditions,request.conditionId)
 if(!med||session.deleted.includes(med.id)||!condition||JSON.stringify(med)!==request.medWitness||JSON.stringify(condition)!==request.conditionWitness)return null
 return {...session,conditionLinks:{...session.conditionLinks,[medicationConditionKey(mode,med.id)]:{chart,conditionId:request.conditionId}}}
}
export function medicationsForCondition(chart:string,condition:MoisRecord|undefined,meds:Med[]):Med[]{
 if(!condition?.id_health_issue||(condition.id_chart&&condition.id_chart!==chart))return []
 return meds.filter(m=>m.conditionLink?.chart===chart&&m.conditionLink.conditionId===condition.id_health_issue&&(!m.record?.id_chart||m.record.id_chart===chart))
}
