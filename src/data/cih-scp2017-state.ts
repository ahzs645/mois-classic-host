import {scp2017RecordOutcomes} from './cih-scp2017-records'
import {carePlanRecords} from './carePlanRecords'
import {chartSession} from './chartSession'
import {SCP2017_MEDICATIONS} from './cih-scp2017-contract'
import {scp2017Pdf} from './cih-scp2017-print'
import {censusInitialEncounterSession} from './cih-census-encounters'
import type {Med,MedSession} from '../screens/medication-model'
import {createStore} from './sessionStore'
import {isScp2017,SCP2017_CHART,SCP2017_GOAL_NAME,SCP2017_SURVEILLANCE_TEXT,SCP2017_HAZARD_TEXT,SCP2017_AROMATASE_TEXT,SCP2017_CONDITION} from './cih-scp2017-contract'
import {goalRecords} from './goalRecords'
import {cihHealthIssueRecords} from './cih-health-issues'
import type {CarePlanRow} from './carePlanRows'
import type {ScreenReport} from '../host/screen-state'
export const scp2017State=createStore<{medications:MedSession|null;printed:string[];copied:string[];printPdfs:string[]}>({medications:null,printed:[],copied:[],printPdfs:[]})
export function projectScp2017Medications(chart:string,session:MedSession){if(isScp2017(chart)&&scp2017State.get().medications!==session)scp2017State.set(state=>({...state,medications:session}))}
export function scp2017Medications(chart:string):Med[]{if(!isScp2017(chart))return[];const session=scp2017State.get().medications;return session?session.ltmAdded.filter(row=>!session.deleted.includes(row.id)).map(row=>session.ltmEnded[row.id]?{...row,end:session.ltmEnded[row.id]}:row):[]}
export function retainScp2017Copy(chart:string,text:string){if(isScp2017(chart)&&text.trim())scp2017State.set(state=>({...state,copied:[...state.copied,text]}))}
export function retainScp2017Print(chart:string,text:string){if(isScp2017(chart)&&text.trim())scp2017State.set(state=>({...state,printed:[...state.printed,text],printPdfs:[...state.printPdfs,scp2017Pdf(text)]}))}
export function scp2017Outcomes(chart:string,rows:CarePlanRow[]=[]):ScreenReport{if(chart!==SCP2017_CHART)return{};const goals=goalRecords(chart).goals,conditions=cihHealthIssueRecords(null,chart),meds=scp2017Medications(chart),state=scp2017State.get();return{
 ...scp2017RecordOutcomes(chart),
 cihScp2017GoalConditionLinked:goals.some(goal=>goal.goal===SCP2017_GOAL_NAME&&conditions.some(condition=>condition.str_problem_code===SCP2017_CONDITION.code&&carePlanRecords(chart).goalLinks.some(link=>link.object==='health_issue'&&link.goalId===goal.id&&link.objectId===condition.id_health_issue))),
 cihScp2017EndedLtmTagged:meds.some(row=>!!row.end&&chartSession(chart).tags.some(tag=>tag.sourceChart===chart&&tag.sourceNode==='ltm'&&tag.sourceRecordId===row.id&&tag.description===row.med&&tag.section==='LONG TERM MEDICATIONS'&&tag.detail.includes(row.office)&&tag.detail.includes('End: '+row.end))),
 cihScp2017MeasuresSaved:(censusInitialEncounterSession(chart)?.measureRows??[]).some(row=>row.chart===chart&&row.encounter==='500001'&&row.code==='1980'&&row.test==='CARDIAC EJECTION FRACTION'&&row.value==='55'&&row.units==='%'),
 cihScp2017SurveillanceGoalSaved:goals.some(goal=>goal.goal===SCP2017_GOAL_NAME&&goal.start==='2026.09.18'&&goal.detail===SCP2017_SURVEILLANCE_TEXT),
 cihScp2017LateralityHazardSaved:conditions.some(row=>row.str_problem_code===SCP2017_CONDITION.code&&row.str_problem_name===SCP2017_CONDITION.description+' LT'&&row.str_code_source_page==='24806890'&&!row.str_icd_system&&row.str_note===SCP2017_HAZARD_TEXT&&row.dtm_start==='2026.09.18'),
 cihScp2017AromataseOfficeSaved:meds.some(row=>row.cdic==='02224135'&&row.med==='ANASTROZOLE 1MG TABLET'&&row.atc==='L02BG03'&&row.office===SCP2017_AROMATASE_TEXT&&row.order==='2026.09.18'),
 cihScp2017ActualSummaryTemplates:rows.some(row=>row.section==='GOALS'&&row.comment===SCP2017_SURVEILLANCE_TEXT)&&rows.some(row=>row.section==='HEALTH ISSUES'&&row.comment===SCP2017_HAZARD_TEXT)&&rows.some(row=>row.section==='LONG TERM MEDICATIONS'&&row.comment===SCP2017_AROMATASE_TEXT),
 cihScp2017Printed:state.printed.some(text=>text.includes(SCP2017_GOAL_NAME)&&text.includes(SCP2017_SURVEILLANCE_TEXT)&&text.includes(SCP2017_HAZARD_TEXT)&&text.includes(SCP2017_AROMATASE_TEXT)),
 cihScp2017Copied:state.copied.some(text=>text.includes(SCP2017_GOAL_NAME)&&text.includes(SCP2017_SURVEILLANCE_TEXT)&&text.includes(SCP2017_HAZARD_TEXT)&&text.includes(SCP2017_AROMATASE_TEXT)),
}}

export function validScp2017Medication(chart:string,record:Med){return !isScp2017(chart)||SCP2017_MEDICATIONS.some(term=>term.code===record.cdic&&term.name===record.med&&term.atc===record.atc&&record.record?.str_scp_source_page==='24806890'&&record.record.str_scp_source_code===term.code&&!record.record.str_scp_source_code_system&&!!record.order)}
