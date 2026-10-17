/** Pure source/fixture identities. No session store may enter the server manifest graph. */
export const ICY_OPS_FIXTURE='cih-icy-operational-three-reports'
export const ICY_OPS_TARGET='900332'
export const ICY_OPS_PEER='900333'
export const ICY_OPS_DATE='2026.09.18'
export const ICY_OPS_START='2026.09.01'
export const ICY_OPS_IDS=['unresulted-orders','patient-connections','service-episodes-mrp'] as const
export type IcyOpsReportId=typeof ICY_OPS_IDS[number]
export const ICY_OPS_SITES={
 [ICY_OPS_TARGET]:{team:'ICY 1 DAW',clinician:'ICY MHSUC 1 DAW',kind:'icy-dawson'},
 // Exact operations-edition spelling. This is not an alias for the workflow caption.
 [ICY_OPS_PEER]:{team:'ICY 1 HAZ',clinician:'ICY 1 MHSUC 1 HAZ',kind:'icy-hazelton'},
} as const
export const icyOpsRecordIds=(chart:string)=>({order:'icy-ops-order-'+chart,team:'icy-ops-team-'+chart,clinician:'icy-ops-clinician-'+chart,episode:'icy-ops-episode-'+chart})
export const ICY_OPS_SOURCES=[{pageId:'239404135',attachmentId:'273055843',sha256:'47e6319f4cf47563dfa40a6f537b0200de1466c87148334d9766b5dd01b2adb1'},{pageId:'226624903',attachmentId:'273055845',sha256:'c34ffed054438687a4609ce05077a75cf0247ad92c052344bb87a31524d27559'}] as const

export const ICY_OPS_PARAMETER_PATHS=["icyOpsParamTypes", "icyOpsParamDatesFrom", "icyOpsParamDatesTo", "icyOpsParamStatuses", "icyOpsParamOrderedTo1", "icyOpsParamAssignedTo", "icyOpsParamLastContact", "icyOpsParamRole1", "icyOpsParamResource1", "icyOpsParamConn1", "icyOpsParamRole2", "icyOpsParamResource2", "icyOpsParamConn2", "icyOpsParamConnectionDefaults", "icyOpsParamEpisode", "icyOpsParamProvidedBy", "icyOpsParamEpisodeDefaults", "icyOpsParamOrderExcel", "icyOpsParamConnectionExcel", "icyOpsParamEpisodeExcel"] as const
