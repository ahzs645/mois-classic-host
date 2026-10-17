export const POSTPARTUM_DOC_FIXTURES={'cih-nhvc-postpartum-own-documentation':'900205','cih-nhvc-newborn-own-documentation':'900206'} as const
export const POSTPARTUM_DOC_DATE='2026.09.18',POSTPARTUM_DOC_PROVIDER='TRAINING CLINICIAN',POSTPARTUM_DOC_ENCOUNTER='500001'
export const POSTPARTUM_DOC_CASES={
 '900205':{kind:'postpartum',window:'3800',section:'3801',time:'10:00',method:'Telephone/Virtual',preset:'dynamic-postpartum-assessment-birth-to-12-months-postpartum',title:'Postpartum Assessment: Birth to 12 Months Postpartum',event:'ACT138',eventDescription:'Postpartum Assessment',issue:'Postpartum Routine Follow Up',reason:'Initial Postpartum Assessment',hr:'10',mn:'00'},
 '900206':{kind:'newborn',window:'4000',section:'4001',time:'10:20',method:'Telephone/Virtual',preset:'dynamic-newborn-assessment-birth-to-7-weeks-6-days-old',title:'Newborn Assessment: Birth to 7 Weeks 6 Days Old',event:'ACT141',eventDescription:'Newborn Assessment',issue:'Healthy Newborn Care',reason:'Initial Newborn Assessment',hr:'10',mn:'20'},
} as const
export type PostpartumDocChart=keyof typeof POSTPARTUM_DOC_CASES
export function postpartumDocCase(chart:string){return Object.prototype.hasOwnProperty.call(POSTPARTUM_DOC_CASES,chart)?POSTPARTUM_DOC_CASES[chart as PostpartumDocChart]:undefined}
export const POSTPARTUM_DOC_COMMENT='Supplied fictional documentary contact metadata only. All clinical findings and responses remain unassessed; this is an incomplete draft, not a completed assessment.'
export const postpartumDocServiceNote=(chart:string)=>'Qualified fictional clinician independently supplies already completed '+(postpartumDocCase(chart)?.eventDescription??'')+' service documentation. PC07/'+(postpartumDocCase(chart)?.event??'')+' and named uncoded health issue only; no clinical findings, certainty, diagnosis or assessment answers are inferred.'
export const POSTPARTUM_DOC_PATHS=['postpartumOwnEncounterRetained','postpartumOwnF4DraftSaved','postpartumOwnNativeFormDraftSaved','postpartumOwnServiceSaved','postpartumDocPriorRecordsRetained','postpartumOwnDocumentaryJoinComplete','postpartumClinicalAssessmentCompleted']

export const POSTPARTUM_CSSRS_FIXTURE='cih-postpartum-cssrs-draft'
export const POSTPARTUM_CSSRS_PATHS=['postpartumCssrsActualDraftSaved','postpartumCssrsNoRiskAssessment','postpartumCssrsPriorRecordsRetained'] as const
