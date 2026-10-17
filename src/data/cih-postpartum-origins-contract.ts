export const POSTPARTUM_ORIGIN_FIXTURES={'cih-postpartum-origin-assigned':'assigned','cih-postpartum-origin-direct':'direct','cih-postpartum-origin-other':'other','cih-postpartum-origin-self':'clinical'} as const
export const POSTPARTUM_ORIGIN_COORDINATOR='NHVC 1 COORD 1 NHA'
export const POSTPARTUM_ORIGIN_SUBJECT='POSTPARTUM / NEWBORN — PROVIDED ORDER DISTRIBUTION'
export const postpartumOriginDescription=(chart:string)=>chart==='900205'?'SUPPLIED POSTPARTUM ASSESSMENT — FICTIONAL CLINICIAN ORDER':'SUPPLIED NEWBORN ASSESSMENT — FICTIONAL CLINICIAN ORDER'
export const postpartumOriginDetail=(chart:string)=>'Supplied fictional qualified-clinician administrative instruction: prepare this actual '+(chart==='900205'?'birthing-parent':'newborn')+' Order for local distribution review. Clinical assessment body and findings are unprovided. No FAX/CDX/Internal sending or receipt has occurred.'
export const POSTPARTUM_ORIGIN_PATHS=['postpartumOriginOwnRequestSaved','postpartumOriginOriginalRetained','postpartumOriginCoordinatorTaskSaved','postpartumOriginBothRequestsSaved','postpartumOriginBothCoordinatorTasksSaved','postpartumOriginExternalDeliveryPerformed'] as const
