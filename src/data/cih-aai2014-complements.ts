import {createStore} from './sessionStore'
import {cihRows,cihGroupSaved} from '../screens/cih-demographics-session'
import {cihAai2014Records} from './cihAai2014'
import {cihCurrentRiskRecords} from './cih-current-risk-records'
export const AAI2014_FIXTURES={'cih-aai-2014-reserve':'900116','cih-aai-2014-under19':'900103'} as const
const profile=createStore<string|null>(null)
export const enableAai2014Complement=(fixture:string)=>profile.set(fixture==='cih-birth2014-aai-family'?fixture:AAI2014_FIXTURES[fixture as keyof typeof AAI2014_FIXTURES]??null)
export const BIRTH_AAI2014_FIXTURE='cih-birth2014-aai-family'
export const isBirthAai2014Family=()=>profile.get()===BIRTH_AAI2014_FIXTURE
export const isAai2014Complement=(chart:string)=>profile.get()===chart||isBirthAai2014Family()&&['900101','900102'].includes(chart)
export const aai2014ConnectionStart=(chart:string)=>isBirthAai2014Family()&&['900101','900102'].includes(chart)?'2026.09.14':'2026.09.01'
export const AAI2014_ORGANIZATIONS={FNRESERVE:[{code:'Takla Lake First Nation',description:'Original2014 published First Nations community name; numeric vendor identity unprovided'}],ABORG:[{code:'Takla Landing Nursing Station',description:'Original2014 published health centre name; numeric vendor identity unprovided'}]}
export const AAI2014_RISK='SPECIAL POPULATION-GENERAL-ABORIGINAL ANCESTRY'
export const AAI2014_BODY_RISK='Special Population – Aboriginal (*)'
export function aai2014ComplementOutcomes(chart:string){
 const enabled=isAai2014Complement(chart),record=cihAai2014Records(chart)[0],connections=cihRows(chart,'connection',[],true)
 const has=(role:'FNRESERVE'|'ABORG')=>enabled&&cihGroupSaved(chart,'connection')&&connections.some(row=>row.str_connection_type===role&&row.str_provider_source==='Organization (EXT)'&&row.str_provider===AAI2014_ORGANIZATIONS[role][0].code&&row.cih_lookup_selected==='Y'&&row.cih_aai2014_source==='18284617'&&row.dtm_start===aai2014ConnectionStart(chart)&&row.str_include_demo==='Y'&&!row.dtm_end)
 const risk=enabled&&(chart==='900103'||isBirthAai2014Family()&&chart==='900101')&&cihCurrentRiskRecords(chart).some(row=>row.str_risk_term===AAI2014_RISK&&row.str_risk_code==='RF6'&&row.str_code_system===''&&row.str_code_source_page==='18284617'&&row.str_source_edition==='capture2014-aai-rf6-unverified-system'&&row.dtm_start==='2026.09.18')
 return {cihAai2014ReserveConnectionSaved:has('FNRESERVE'),cihAai2014AborgConnectionSaved:has('ABORG'),cihAai2014IndependentReserveSaved:enabled&&record?.response==='No'&&record.reserve==='Yes'&&record.documentedValue==='asked and not provided'&&has('FNRESERVE')&&has('ABORG'),cihAai2014SuppliedUnder19RiskSaved:risk,cihAai2014Under19CompositionSaved:risk&&record?.response==='Yes'&&record.identification==='Does not specify'&&has('FNRESERVE')&&has('ABORG')}
}
