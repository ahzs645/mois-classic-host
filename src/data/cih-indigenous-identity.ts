import {createStore} from './sessionStore'
import {isPatientSaved} from './patient-edits'
import type {Patient} from './patients'
import {cihRows,cihGroupSaved} from '../screens/cih-demographics-session'
/** Source103450552 MOIS02.28.10. Only explicit fictional-source profiles use this vocabulary. */
const profile=createStore<string|null>(null)
export const enableCihIndigenousIdentity=(chart:string)=>profile.set(chart)
export const isCihIndigenousIdentity=(chart:string)=>profile.get()===chart
export const useCihIndigenousIdentityProfile=profile.use
export const CIH_INDIGENOUS_ETHNICITIES=[
 {code:'91',term:'FIRST NATIONS',category:'INDIAN (AAI)',codeSystem:'CDC-RACE'},
 {code:'92',term:'INUIT',category:'INDIAN (AAI)',codeSystem:'CDC-RACE'},
 {code:'93',term:'METIS',category:'INDIAN (AAI)',codeSystem:'CDC-RACE'},
] as const
export const CIH_INDIGENOUS_ORGANIZATIONS={
 FNRESERVE:[{code:'Takla Lake First Nation',description:'First Nations community'}],
 ABORG:[{code:'Takla Landing Nursing Station',description:'First Nations community health centre'}],
}
export function indigenousIdentityOutcomes(patient:Partial<Patient>){
 const chart=patient.chart??'',enabled=isCihIndigenousIdentity(chart),self=patient.ethnicity?.self,saved=enabled&&isPatientSaved(chart)
 const selected=(code:string)=>saved&&self?.code===code&&self.race===CIH_INDIGENOUS_ETHNICITIES.find(term=>term.code===code)?.term&&self.codeSystem==='CDC-RACE'&&self.category==='INDIAN (AAI)'&&self.lookupProvenance==='CDC-RACE'
 const connections=cihRows(chart,'connection',[],true)
 const connection=(role:'FNRESERVE'|'ABORG')=>enabled&&cihGroupSaved(chart,'connection')&&connections.some(row=>row.str_connection_type===role&&row.str_provider_source==='Organization (EXT)'&&row.str_provider===CIH_INDIGENOUS_ORGANIZATIONS[role][0].code&&row.cih_lookup_selected==='Y'&&row.dtm_start==='2026.09.01'&&row.str_include_demo==='Y'&&!row.dtm_end)
 return {cihIndigenousFirstNationsSaved:selected('91'),cihIndigenousInuitSaved:selected('92'),cihIndigenousMetisSaved:selected('93'),cihIndigenousSelfIdentifiedSaved:saved&&self?.selfIdd===true&&self.type==='Self'&&!!self.lookupProvenance,cihIndigenousMotherReportedSaved:saved&&self?.selfIdd!==true&&self?.type==='Mother'&&!!self.lookupProvenance,cihIndigenousStatusSaved:saved&&patient.firstNationStatus==='Status Indian',cihIndigenousDeclinedStatusSaved:saved&&patient.firstNationStatus==='Asked, not provided',cihIndigenousEthnicityUnmappedBlank:saved&&!self?.race&&!self?.code&&!self?.selfIdd,cihIndigenousReserveSaved:connection('FNRESERVE'),cihIndigenousHealthCentreSaved:connection('ABORG')}
}
