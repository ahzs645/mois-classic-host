import {aefiHbigNonVaccineOutcomes} from '../data/cih-aefi-hbig-nonvaccine'
import {usePatient} from '../data/patient-context'
import {usePatientEdits,patientSavedEdits} from '../data/patient-edits'
import {useAllergySession} from '../data/allergySession'
import {useScreenReport} from '../host/screen-state'
import {aefiHistoricalDetailsProfile,isAefiHistoricalDetails,aefiHistoricalDetailsMissing,aefiAgeUnder2} from '../data/cih-aefi-historical-details'
import {cihMarSavedRecords} from '../data/cihMarSaved'
/** Read actual saved AEFI/agents/MAR and committed demographics, never a completion receipt. */
export function CihAefiHistoricalDetailsBridge(){
 const patient=usePatient(),state=useAllergySession(patient.chart);usePatientEdits(patient.chart);aefiHistoricalDetailsProfile.use()
 const enabled=isAefiHistoricalDetails(patient.chart),records=enabled?Object.entries(state.aefi).filter(([,record])=>record['cih:historical-conditional']==='18284655'):[]
 const valid=records.filter(([id,record])=>{const event=state.events.find(row=>row.id===id);return !!event&&record['cih:encounter']===event.input.encounterId&&aefiHistoricalDetailsMissing(record,event.input.agents,record['cih:encounter'],cihMarSavedRecords(patient.chart).map(row=>row.id),aefiAgeUnder2(patient.dob,record.dtm_administered??'')).length===0})
 const has=(key:string)=>valid.some(([,record])=>record[key]==='Y'),saved=patientSavedEdits(patient.chart)
 useScreenReport({...aefiHbigNonVaccineOutcomes(patient.chart),cihAefiHistoricalDetailsSaved:valid.length>0,cihAefiHistoricalDetailsCount:valid.length,cihAefiHistoricalLocalSaved:has('str_local_reaction'),cihAefiHistoricalAllergicSaved:has('str_allergic_event'),cihAefiHistoricalNeurologicalSaved:has('str_neuro_event'),cihAefiHistoricalOtherSaved:has('str_other_event'),cihAefiHistoricalHheSaved:has('str_hypotonic_episode'),cihAefiHistoricalHospitalSaved:valid.some(([,r])=>r['ui:care']==='Resulted in prolongation of existing hospitalization'&&r['ui:admission-date']==='2026.09.17'&&r['ui:discharge-date']==='2026.09.18'),cihAefiHistoricalDeathDemographicsSaved:valid.some(([,r])=>r['ui:outcome']==='Death'&&r['ui:death-date']==='2026.09.18'&&saved.status==='DE'&&saved.statusHistory?.some(row=>row.code==='DE'&&row.effective==='2026.09.18'))})
 return null
}
