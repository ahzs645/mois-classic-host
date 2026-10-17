import {isPhaseIICompositions} from './cih-phaseii-compositions'
import {goalRecords,type SessionGoal} from './goalRecords'
import {createStore} from './sessionStore'
import {carePlanRecords} from './carePlanRecords'
/** Native Goals Save commits the exact source218 record revision. Later edits
 * invalidate that revision without changing generic Goals behavior. */
export const phaseIIScriptGoalCommits=createStore(()=>({} as Record<string,Record<string,string>>))
export function commitPhaseIIScriptGoals(chart:string){if(!isPhaseIICompositions(chart))return false;const records=goalRecords(chart).goals;phaseIIScriptGoalCommits.set(s=>({...s,[chart]:Object.fromEntries(records.map(goal=>[goal.id,JSON.stringify(goal)]))}));return true}
const committed=(chart:string,goal:SessionGoal)=>phaseIIScriptGoalCommits.get()[chart]?.[goal.id]===JSON.stringify(goal)
export const PHASEII_DIE_HOME_GOAL='Die at home'
export const PHASEII_DIE_HOME_EXPECTED='Symptoms are managed well and client and family are supported enough for client to die at home'
export const PHASEII_GAD_TARGET_DETAIL='Decrease GAD-7 score to 15'
export const PHASEII_GAD_TARGET_EXPECTED='Moderate anxiety'
export const PHASEII_GAD_ACTION='Evaluate GAD-7 scores for changes'
export const PHASEII_GAD_PARTICIPANTS='IPT and NHA001 Adult 2'
export const PHASEII_GAD_ACTION_DETAIL='Evaluate level of anxiety every 4 weeks using GAD-7'
/** The numeric40032 current-master identifier is separately evidenced by
 * source126418966. The2016 script names GAD-7 but no code. The target is NOT
 * an assessed score, computed questionnaire, severity or current finding. */
export function phaseIIScriptPlanOutcomes(chart:string):Record<string,boolean>{if(!isPhaseIICompositions(chart))return{};const goals=goalRecords(chart).goals.filter(goal=>committed(chart,goal)),care=carePlanRecords(chart),qualitative=goals.find(g=>g.goal===PHASEII_DIE_HOME_GOAL&&g.start==='2026.09.18'&&!g.end&&!g.phase&&!g.quantitative&&g.expectedOutcome===PHASEII_DIE_HOME_EXPECTED),target=goals.find(g=>g.quantitative&&g.start==='2026.09.18'&&!g.end&&!g.phase&&g.subject==='MEASURE'&&g.identifiedBy==='Code'&&g.concept==='40032'&&g.operator==='<'&&g.target==='20'&&!g.target2&&g.every==='1'&&g.units==='MONTHS'&&g.detail===PHASEII_GAD_TARGET_DETAIL&&g.expectedOutcome===PHASEII_GAD_TARGET_EXPECTED&&g.confidence==='9'&&!g.commitment&&!g.importance),action=care.actions.find(a=>a.action===PHASEII_GAD_ACTION&&a.start==='2026.09.18'&&!a.end&&!a.completed&&a.participants===PHASEII_GAD_PARTICIPANTS&&a.comment===PHASEII_GAD_ACTION_DETAIL);return{cihPhaseIIScriptQualitativeGoalSaved:!!qualitative,cihPhaseIIScriptTargetMetadataSaved:!!target,cihPhaseIIScriptPlannedActionSaved:!!action,cihPhaseIIScriptTargetActionLinked:!!target&&!!action&&action.goalIds.includes(target.id),cihPhaseIIScriptGadAssessmentCompleted:false}}

export const PHASEII_BARRIER='Adult 2 does not have a vehicle and uses the bus schedule accordingly'
export const PHASEII_RESOURCE='Adult 2 has internet access and a computer at home to access Anxiety BC'
export function phaseIIScriptSupportOutcomes(chart:string):Record<string,boolean>{if(!isPhaseIICompositions(chart))return{};const care=carePlanRecords(chart),barrier=(care.records.barriers??[]).find(r=>r.str_barrier===PHASEII_BARRIER.toUpperCase()&&!r.dtm_start&&!r.dtm_end&&r.str_sensitive!=='Y'),resource=(care.records.resources??[]).find(r=>r.str_resource===PHASEII_RESOURCE.toUpperCase()&&!r.dtm_start&&!r.dtm_end&&r.str_sensitive!=='Y');return{cihPhaseIIScriptBarrierSaved:!!barrier?.id_chart_barrier,cihPhaseIIScriptResourceSaved:!!resource?.id_chart_resource}}
