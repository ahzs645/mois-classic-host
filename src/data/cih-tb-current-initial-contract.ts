/** Current179799026 mixed original editions; no clinical interpretation or dictionary invention. */
export const TB_CURRENT_INITIAL_FIXTURES=['cih-tb-current-initial-contact','cih-tb-current-infection-date'] as const
export const TB_CURRENT_INDEX='900249',TB_CURRENT_CONTACT='900270'
export const TB_CURRENT_PAN='TRAINING-PAN-249',TB_CURRENT_INV='TRAINING-INV-249'
export const TB_CURRENT_INDEX_COMMENT='The qualified fictional clinician supplies confirmed active TB, confirmation2026.09.18, and instructs the source-directed ICD-9 fallback because the appropriate primary diagnostic code is unavailable in the supplied dictionary. TUBERCULOSIS OF OTHER ORGANS is a source literal; the source screenshot222201410 explicitly supplies code0178 in ICD-9. This is a literal source transcription, not an independently chosen diagnosis or current coding recommendation.'
export const TB_CURRENT_CONTACT_COMMENT='Supplied last exposure2026.09.17; household contact. Index case Panorama ID TRAINING-PAN-249; investigation TRAINING-INV-249. The qualified fictional clinician independently supplies Moderate exposure severity; it is not calculated from priority or test results.'
export const TB_CURRENT_PRIMARY={code:'010',description:'TUBERCULOSIS - PRIMARY INFECTION',system:'',sourcePageId:'179799026'} as const
export const TB_CURRENT_FALLBACK={code:'0178',description:'TUBERCULOSIS OF OTHER ORGANS',system:'ICD-9',sourcePageId:'179799026'} as const
export const TB_CURRENT_CONTACT_TERM={code:'V011',description:'TUBERCULOSIS - CONTACT OR EXPOSURE',system:'',sourcePageId:'179799026'} as const
export const TB_CURRENT_MANAGEMENT_FILE='TB-CURRENT-MANAGEMENT-TRAINING.pdf'
export const TB_CURRENT_MANAGEMENT_KEYS=['name','dob','phn','address','lastExposure','priority','tst1-prev-pos','tst1-pos','tst1-neg','tst1-date','tst2-na','tst2-pos','tst2-neg','tst2-date','followup-cxr','followup-sputum','followup-lost'] as const
/** Seven complete rows are visible in179799500. The eighth row/lower page is cropped, not reconstructed. */
export const TB_CURRENT_MANAGEMENT_ROWS=7
export const TB_CURRENT_MANAGEMENT_GIVEN:Record<string,string>={infectiousStart:'2026/09/01',indexPhn:'9999990249',indexDob:'1988/03/14','name-0':'CURRENT CONTACT TRAINING','dob-0':'1982/03/14','phn-0':'9999990270','address-0':'100 FICTIONAL TRAINING ROAD','lastExposure-0':'2026/09/17','priority-0':'H','tst1-neg-0':'Y','tst1-date-0':'2026/09/18','tst2-na-0':'Y','followup-cxr-0':'Y'}
export const TB_CURRENT_INITIAL_PATHS=['cihTbCurrentFallbackSaved','cihTbCurrentInfectionDateSaved','cihTbCurrentManagementSaved','cihTbCurrentManagementBound','cihTbCurrentContactConditionSaved','cihTbCurrentIndexContactJoinSaved','cihTbCurrentUnverifiedNumericCodeBlank','cihTbCurrentCapturedFallbackCodeSaved'] as const
