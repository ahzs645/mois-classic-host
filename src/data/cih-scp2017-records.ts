import type {MoisRecord} from './charts'
import {isScp2017} from './cih-scp2017-contract'
import {cihReportMove,reportScope} from './cih-report-move'
import {cihRows} from '../screens/cih-demographics-session'
import type {ScreenReport} from '../host/screen-state'
/** Exact original24806898 Code/Description columns; no pictured system. */
export const SCP2017_PROCEDURES=[
 {code:'18305008',description:'REMOVAL OF IMPLANTABLE VENOUS ACCESS PORT'},
 {code:'80402001',description:'INSERTION OF IMPLANTABLE VENOUS ACCESS PORT'},
 {code:'69960004',description:'ANTINEOPLASTIC CHEMOTHERAPY REGIMEN'},
 {code:'396487001',description:'SENTINEL LYMPH NODE BIOPSY RIGHT'},
 {code:'64368001',description:'PARTIAL MASTECTOMY RIGHT'},
 {code:'432550005',description:'CORE NEEDLE BIOPSY OF BREAST USING ULTRASOUND GUIDANCE'},
] as const
export const SCP2017_OUTSIDE_RADIATION={code:'',description:'RADIATION THERAPY'} as const
export const SCP2017_OUTSIDE_REPORT='Supplied outside-NHA radiation therapy. Performed by TRAINING EXTERNAL RADIATION CLINICIAN. Start2026.09.01; completion2026.09.17. Documentary facts only; no regimen or dose inferred.'
export const SCP2017_INTERVENTION={code:'',description:'RADIATION THERAPY CARE MANAGEMENT'} as const
export const SCP2017_CHEMO_REPORT='Supplied completed chemotherapy regimen. End date:2026.09.17. Fictional source documentation only.'
export const SCP2017_RADIATION_COMMENT='Supplied completed radiation intervention. End date:2026.09.17. Fictional source documentation only.'
export const scp2017ReportProfile=(chart:string,node:string)=>isScp2017(chart)&&['procedures','interventions'].includes(node)
export function scp2017Reports(chart:string,node:string){if(!scp2017ReportProfile(chart,node))return[];const scope=cihReportMove.get().folders[reportScope(chart,node)];return scope?Object.entries(scope.records).filter(([id])=>!scope.removed.includes(id)).map(([,row])=>row):[]}
export function validScp2017Report(chart:string,node:string,row:MoisRecord){if(!scp2017ReportProfile(chart,node))return true;const terms=node==='procedures'?[...SCP2017_PROCEDURES,SCP2017_OUTSIDE_RADIATION]:[SCP2017_INTERVENTION];return row.id_chart===chart&&row.cih_scp_source==='24806890'&&!row.str_code_system&&terms.some(term=>term.code===(row.str_code??'')&&term.description===row.str_description)&&!!row.str_performed_by&&!!(node==='procedures'?row.dtm_finish_date:row.dtm_date)}
export function scp2017Directory(role:string){return role==='GPO'?[{code:'TRAINING GPO',description:'Supplied fictional internal General Practitioner Oncologist; vendor numeric ID unprovided'}]:role==='PRIMARY'?[{code:'TRAINING PCH',description:'Supplied fictional external Primary Care Home provider; vendor numeric ID unprovided'}]:[]}
export function scp2017RecordOutcomes(chart:string):ScreenReport{if(!isScp2017(chart))return{};const procedures=scp2017Reports(chart,'procedures'),interventions=scp2017Reports(chart,'interventions'),connections=cihRows(chart,'connection',[],true);const gpo=connections.find(row=>row.str_connection_type==='GPO'),pch=connections.find(row=>row.str_connection_type==='PRIMARY');const linked=!!gpo&&!!pch&&gpo.cih_scp_source==='24806890'&&pch.cih_scp_source==='24806890'&&gpo.cih_lookup_selected==='Y'&&pch.cih_lookup_selected==='Y'&&gpo.str_provider==='TRAINING GPO'&&pch.str_provider==='TRAINING PCH'&&gpo.str_provider_source==='INDIVIDUAL (INT)'&&pch.str_provider_source==='INDIVIDUAL (EXT)'&&gpo.dtm_start==='2026.09.01'&&pch.dtm_start==='2026.09.18'&&gpo.str_member_care_team!=='Y';return{
 cihScp2017OutsideNhaRadiationProcedureSaved:procedures.some(row=>validScp2017Report(chart,'procedures',row)&&row.str_description===SCP2017_OUTSIDE_RADIATION.description&&!row.str_code&&!row.str_code_system&&row.dtm_finish_date==='2026.09.01'&&row.str_performed_by==='TRAINING EXTERNAL RADIATION CLINICIAN'&&row.str_report===SCP2017_OUTSIDE_REPORT&&!row.dtm_end)&&interventions.length===0,
 cihScp2017ChemoProcedureSaved:procedures.some(row=>validScp2017Report(chart,'procedures',row)&&row.str_code==='69960004'&&row.dtm_finish_date==='2026.09.01'&&row.str_performed_by==='TRAINING ONCOLOGY CLINICIAN'&&row.str_report===SCP2017_CHEMO_REPORT&&!row.dtm_end),
 cihScp2017RadiationInterventionSaved:interventions.some(row=>validScp2017Report(chart,'interventions',row)&&row.dtm_date==='2026.09.01'&&row.str_performed_by==='TRAINING RADIATION CLINICIAN'&&row.str_comment===SCP2017_RADIATION_COMMENT&&!row.str_code&&!row.dtm_end),
 cihScp2017ProviderConnectionsSaved:linked,
 cihScp2017GpoTransitionEnded:linked&&gpo?.dtm_end==='2026.09.18'&&!pch?.dtm_end&&connections.length===2,
}}
