import {cihHealthIssueRecords} from './cih-health-issues'
import {carePlanRecords} from './carePlanRecords'
/** Literal 2016 training-script example, not a current coding equivalence. */
export const PHASEII_CONDITION={code:'50B',description:'ANXIETY/DEPRESSION',system:'',sourcePageId:'17538410'} as const
export function phaseIIOutcomes(chart:string):Record<string,boolean|number>{
 const conditions=cihHealthIssueRecords(null,chart),risks=carePlanRecords(chart).records.risks
 return {
  cihPhaseIIConditionSaved:chart==='900217'&&conditions.some(r=>r.str_problem_code==='50B'&&r.str_problem_name==='ANXIETY/DEPRESSION'&&r.str_certainty==='Tentative'&&!r.str_severity&&!r.str_icd_system&&r.str_code_source_page==='17538410'&&r.dtm_start==='2026.09.18'),
  cihPhaseIIFallsRiskSaved:chart==='900217'&&risks.some(r=>r.str_description==='FALLS RISK'&&!r.str_code&&!r.str_source&&!r.num_rank&&r.num_risk==='5'&&r.str_comment==='Average 15 falls per month'&&r.dtm_start==='2026/09/18'&&r.str_negation!=='Y'),
  cihPhaseIIConditionCount:conditions.length,cihPhaseIIRiskCount:risks.length,
 }
}
