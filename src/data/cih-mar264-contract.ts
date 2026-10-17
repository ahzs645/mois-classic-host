/** Historical02.26.18 procedure; local selection keys are not canonical product IDs. */
export const MAR264_CHART='900264'
export const MAR264_FIXTURES={'cih-historical-mar-mixed-source':'mixed','cih-historical-mar-risk-recall-source':'risk-recall'} as const
export type Mar264Kind=typeof MAR264_FIXTURES[keyof typeof MAR264_FIXTURES]
export const MAR264_PROVENANCE='CIH18285187 v16 MOIS02.26.18 source-literal product; local training selection only; CDIC/DIN/ATC/canonical identity unverified'
export const MAR264_PRODUCTS=[{generic:'DTaP-IPV',brand:'QUADRACEL',agent:'DTaP-IPV',date:'2015.09.10',series:'5'},{generic:'Tdap',brand:'',agent:'Tdap',date:'2024.09.10',series:'6'},{generic:'TETANUS',brand:'HISTORICAL',agent:'T',date:'2026.09.17',series:'1'}] as const
export const MAR264_MIXED_NOTE='Provided completed outside historical record. Qualified clinician supplies this exact date and series; no series calculation or eligibility decision.'
export const MAR264_RISK_NOTE='Provided completed outside TETANUS record. Qualified clinician separately supplies HIGH RISK and a documented Cystic Fibrosis condition; no risk decision is made here.'
export const MAR264_CONDITION_NOTE='Provided clinician diagnosis of Cystic Fibrosis. Current2024 source-local190905008 lookup adaptation; code system and equivalence to2018 remain unverified.'
export const MAR264_RECALL={code:'TRAINING-IMMUNIZATION-PLAN',description:'IMMUNIZATION PLAN — supplied clinician instruction',due:'2026.10.18',detail:'Qualified clinician independently supplies immunization plan review on2026.10.18. This date and plan are not calculated from the saved vaccine or risk condition.'} as const
export const MAR264_PATHS=['cihMar264MixedSaved','cihMar264RiskMarSaved','cihMar264RiskConditionSaved','cihMar264RecallSaved','cihMar264SameChartComposition','cihMar264CanonicalProductVerified','cihMar264Count'] as const
