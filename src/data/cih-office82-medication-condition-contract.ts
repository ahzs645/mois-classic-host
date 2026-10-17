import type {Med,MedSession} from '../screens/medication-model'
import type {MoisRecord} from './charts'
export const OFFICE82_FIXTURE='cih-office82-medication-condition'
// Proposed isolated fictional chart, absent from the current canonical source census.
export const OFFICE82_CHART='900346'
export const OFFICE82_CONDITION='office82-condition-a',OFFICE82_MEDICATION='office82-medication-a'
export const OFFICE82_PATHS=['office82GivenRecordsRetained','office82IndicationPending','office82IndicationSaved','office82SameMedicationSelected','office82ConditionMedicationsVisible','office82RxHistoryEmpty'] as const
export const OFFICE82_GIVEN_CONDITION:MoisRecord={id_chart:OFFICE82_CHART,id_health_issue:OFFICE82_CONDITION,str_problem_name:'TRAINING CONDITION A',dtm_start:'',str_problem_code:'',str_certainty:'',str_severity:''}
export const OFFICE82_GIVEN_PEER_CONDITION:MoisRecord={id_chart:OFFICE82_CHART,id_health_issue:'office82-condition-peer',str_problem_name:'TRAINING CONDITION B'}
const given=(id:string,name:string):Med=>({id,order:'',end:'',cdic:'',med:name,generic:'',atc:'',dose:'',amount:'',type:'',indic:'',comment:'',office:'',orderBy:'',lastPrinted:'',doseKind:'F',dispense:'',doses:[],created:'',modified:'',record:{id_chart:OFFICE82_CHART}})
export const OFFICE82_GIVEN_MEDS:Med[]=[given(OFFICE82_MEDICATION,'TRAINING MEDICATION A'),given('office82-medication-peer','TRAINING MEDICATION B')]
export function office82MedicationSeed(chart:string){return chart===OFFICE82_CHART?{rx:[],ltm:structuredClone(OFFICE82_GIVEN_MEDS)}:null}
export function office82RecordOutcomes(chart:string,session:MedSession,conditions:MoisRecord[]):Record<string,boolean>{
 if(chart!==OFFICE82_CHART)return {}
 const actual=conditions.filter(row=>row.id_health_issue===OFFICE82_CONDITION)
 const original=JSON.stringify(session.ltmAdded)===JSON.stringify(OFFICE82_GIVEN_MEDS)&&session.rxAdded.length===0&&session.deleted.length===0&&Object.keys(session.ltmEnded).length===0&&Object.keys(session.voided).length===0&&Object.keys(session.printed).length===0&&session.printLog.length===0&&conditions.length===2&&JSON.stringify(conditions.find(row=>row.id_health_issue==='office82-condition-peer'))===JSON.stringify(OFFICE82_GIVEN_PEER_CONDITION)&&actual.length===1&&JSON.stringify(actual[0])===JSON.stringify(OFFICE82_GIVEN_CONDITION)
 const saved=original&&JSON.stringify(session.conditionLinks??{})===JSON.stringify({['ltm:'+OFFICE82_MEDICATION]:{chart:OFFICE82_CHART,conditionId:OFFICE82_CONDITION}})
 return {office82GivenRecordsRetained:original,office82IndicationSaved:saved}
}
