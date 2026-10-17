import type {MoisRecord} from './charts'
export const CHEAT265_RESIDUAL_FIXTURES={
 'cih-cheatsites265-massett-connections':'massett',
 'cih-cheatsites265-massett-no-pcp-connections':'massett-no-pcp',
 'cih-cheatsites265-dease-oop-pcp':'dease-oop',
 'cih-cheatsites265-aadtp-tl-request':'aadtp',
 'cih-cheatsites265-pg-oat-counselling':'pg-oat',
 'cih-cheatsites265-fjn-oat-confirmed-receipt':'fjn-oat',
} as const
export const CHEAT265_MASSETT_CONNECTIONS=[
 {role:'UNIVERSITY',resource:'Organization (EXT)',name:'University of Northern British Columbia'},
 {role:'PCIPT',resource:'Organization (INT)',name:'PCIPT 1 MAS'},
 {role:'PSYCH',resource:'Provider (INT)',name:'GRIFFITHS, Brenda Lee'},
 {role:'PRIMARY',resource:'Provider (INT)',name:'DASKAREV, Albena Marinova'},
 {role:'FNRESERVE',resource:'Organization (EXT)',name:'Old Masset Village Council'},
 {role:'ABORG',resource:'Organization (EXT)',name:'Old Masset Village Council'},
] as const
export const CHEAT265_OOP_PCP='TRAINING OUT-OF-PROVINCE PCP'
export const CHEAT265_OOP_COMMENT='Expressly supplied fictional out-of-province primary provider: TRAINING OUT-OF-PROVINCE PCP; 1 TRAINING WAY, Alberta; telephone2025550190. Provider numeric identity, code and system unprovided.'
export const CHEAT265_RESIDUAL_NOTE='INCOMPLETE — Qualified fictional staff expressly supply the administrative routing facts for this dated source exercise. Clinical referral need, diagnosis, eligibility, urgency, service delivery, signatures and external transmission are not inferred.'
export const CHEAT265_PG_OAT_NOTE='INCOMPLETE — Qualified fictional staff supply a pre-program counselling referral to OAT 1 PRG. The client is not attached to the program; the prerequisite Case Manager and six counselling sessions have not both been met. Order For is the source Counselling ACT26. Do not infer eligibility, provide counselling or create a Service Episode.'
export const CHEAT265_FJN_ORDER='cheatsites265-fjn-original-outgoing-request'
export const CHEAT265_FJN_CONFIRMATION='SUPPLIED FICTIONAL OFFLINE CONFIRMATION — The receiving team has received this exact original referral and will follow up. Both facts are expressly supplied for source186024165 training. This local OfficeNote records the provided case facts; it is not a real receipt, message or external contact.'
export const CHEAT265_RESIDUAL_PATHS=['cheatsites265MassettConnectionsSaved','cheatsites265OopPcpSaved','cheatsites265AadtpTlOrderSaved','cheatsites265PgOatCounsellingOrderSaved','cheatsites265FjnGivenReceiptRetained','cheatsites265FjnCompletedAfterReceipt','cheatsites265ResidualNoServiceEpisode'] as const

export function cheat265ResidualValidConnection(row:MoisRecord){return row.cih_source_cheatsites265==='186024165'&&!!row.id_connection&&row.dtm_start==='2026.09.18'&&!row.dtm_end&&!row.str_provider_id&&!row.str_provider_code&&!row.str_provider_system&&((row.str_provider===CHEAT265_OOP_PCP&&row.str_connection_type==='PRIMARY'&&row.str_provider_source==='Provider (EXT)'&&row.str_note===CHEAT265_OOP_COMMENT&&row.cih_lookup_selected!=='Y'&&!row.str_provider_id&&!row.str_provider_code&&!row.str_provider_system)||[...CHEAT265_MASSETT_CONNECTIONS,{role:'PRIMARY',resource:'Provider (EXT)',name:'NO PRIMARY CARE PROVIDER'}].some(r=>r.role===row.str_connection_type&&r.resource===row.str_provider_source&&r.name===row.str_provider&&row.cih_lookup_selected==='Y'))}
