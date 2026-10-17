import type {Patient} from './patients'
/** Local identifiers connect actual saved native Benefit entries to the viewer;
 * these are training identifiers, never vendor/provincial billing keys. */
export function sourceWebformBenefitProjection(patient:Patient){return (patient.benefits??[]).map((benefit,index)=>({benefitPayorCoverageId:index+1,payor:{display:benefit.source},benefitPlanCoverages:[{benefitPlanCoverageId:index+1,plan:{display:benefit.service},coverage:benefit.coverage??''}]}))}
