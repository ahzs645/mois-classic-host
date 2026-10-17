/** Source20972997 v11, archived February2017 workflow; original20973004
 *supplies witnessed RIFAMPIN150MG CAPSULE shape. Product identifiers unpictured. */
export const TB2017_DOT_FIXTURES=['cih-tb2017-dot-single','cih-tb2017-dot-multiple'] as const
export const TB2017_DOT_ITEMS=[
 {id:'tb2017-dot-rifampin',name:'RIFAMPIN 150 MG CAPSULE',generic:'RIFAMPIN',dose:'2',units:'CAPSULE',lot:'TRAINING-RIF-LOT-1',time:'09:30'},
 {id:'tb2017-dot-isoniazid',name:'ISONIAZID — SUPPLIED HISTORICAL LITERAL; STRENGTH UNPROVIDED',generic:'ISONIAZID',dose:'1',units:'TABLET',lot:'TRAINING-ISO-LOT-1',time:'09:35'}
] as const
export const TB2017_DOT_PROVENANCE='CIH20972997 archived2017 DOT documentary lookup; historical literal only, product/CDIC/DIN/ATC/system unverified; supplied prior LTM identity, no inferred regimen'
export const TB2017_DOT_NOTE='TB — Supplied fictional authorized clinician confirms completed witnessed administrationSeptember18, actual Encounter500002. Products, pill counts, lots, times, dose-series1, Oral route, Mouth site, HighRisk and ConsentOnFile/InPerson/Client are separately supplied completed facts; no medication is administered or selected clinically here.'
export const TB2017_DOT_ADMIN_NOTE='Provided fictional completed witness documentation only. Source2017 site caption ORAL is represented by independently inspected native MO=MOUTH; no historical site-code identity is inferred.'
export const TB2017_DOT_TASK='Enter Adherence Information'
export const tb2017DotTaskDetail=(name:string)=>'Enter Adherence Information for: Date:2026.09.18; Medication:'+name+'. Actual saved same-medication adherence paper has separately supplied period2026.09.18–2026.09.18,1day taken. Actual witnessed MAR belongs to Encounter500002. No count, percentage, adherence conclusion or product-code equivalence is calculated.'
export const TB2017_DOT_PATHS=['cihTb2017DotContactSaved','cihTb2017DotMarCount','cihTb2017DotWitnessesSaved','cihTb2017DotLtmIdentityRetained','cihTb2017DotSeparatePapersSaved','cihTb2017DotSpecificTasksSaved','cihTb2017DotNoPrescription','cihTb2017DotWorkflowSaved'] as const
