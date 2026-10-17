import type {MoisRecord} from './charts'
/** Source186024165 PGPCIPT urgent branches; all clinical availability/recommendations below are explicitly supplied fictional scenario facts. */
export const CHEAT265_URGENT_FIXTURES={'cih-cheatsites265-urgent-available':'available','cih-cheatsites265-urgent-unavailable':'unavailable'} as const
export const CHEAT265_URGENT_ORDER='cheatsites265-original-urgent-referral'
export const CHEAT265_URGENT_TEAM='PCIPT 2 PRG'
export const CHEAT265_URGENT_CLINICIAN='TRAINING PCIPT 2 CLINICIAN ROLE'
export const CHEAT265_URGENT_PCA='TRAINING PCIPT PCA ROLE'
export const CHEAT265_URGENT_DESCRIPTION='SUPPLIED URGENT REFERRAL — CLINICAL CODE UNPROVIDED'
export const CHEAT265_URGENT_AVAILABLE_NOTE='The responsible fictional team lead expressly supplies that this referral is urgent and this fictional clinician role is available. Assign the original referral to TRAINING PCIPT 2 CLINICIAN ROLE, retain PCIPT 2 PRG as recipient, and acknowledge it in the actual team Workspace. No clinical urgency, eligibility, staffing availability or production role membership is determined by the learner.'
export const CHEAT265_URGENT_TASK_SUBJECT='PROVIDED URGENT REFERRAL — TEAM LEAD RECOMMENDATIONS'
export const CHEAT265_URGENT_UNAVAILABLE_NOTE='The responsible fictional team lead expressly supplies that no clinician is available and gives the recommendation: return this original referral to the fictional PCA for local administrative follow-up with the referring source. Leave its original recipient, assignment, priority and clinical code unchanged. This does not choose clinical care, discharge the client or send anything externally.'
export const CHEAT265_URGENT_PATHS=['cheatsites265UrgentGivenAssignmentSaved','cheatsites265UrgentSameOrderAcknowledged','cheatsites265UrgentRecommendationTaskSaved','cheatsites265UrgentOriginalRetained'] as const

/** Administrative acknowledgement applies only to this actual explicitly supplied source referral; no production role permission is inferred. */
export function canAckCheat265UrgentRecord(chart:string,r:MoisRecord){return chart==='900265'&&r.id_chart===chart&&r.id_order===CHEAT265_URGENT_ORDER&&r.id_encounter==='500001'&&r.cih_source_page==='186024165'&&r.cih_cheatsites265==='Y'&&r.cih_cheatsites265_kind==='urgent-available'&&r.str_order_type==='CONSULTATION'&&r.str_order_by==='TRAINING REFERRING CLINICIAN'&&r.str_performed_by===CHEAT265_URGENT_TEAM&&r.str_assignedto===CHEAT265_URGENT_CLINICIAN&&r.str_description===CHEAT265_URGENT_DESCRIPTION&&r.str_code===''&&r.str_status==='IP'&&r.str_priority_code==='URGENT'}
