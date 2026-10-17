import {createStore} from './sessionStore'
import {patientSavedEdits,isPatientSaved} from './patient-edits'
import type {Patient} from './patients'
import type {ScreenReport} from '../host/screen-state'
import {cihRows,cihGroupSaved} from '../screens/cih-demographics-session'
import {indigenousIdentityOutcomes} from './cih-indigenous-identity'
import {censusInitialEncounterSession} from './cih-census-encounters'
import {workspaceStore} from './workspaceStore'
import {TB_CURRENT_DEMOGRAPHIC_FIXTURE,TB_CURRENT_DEMOGRAPHIC_PCP,TB_CURRENT_DEMOGRAPHIC_PCP_NOTE,TB_CURRENT_DEMOGRAPHIC_TASK,TB_CURRENT_DEMOGRAPHIC_DETAIL,TB_CURRENT_NO_SIDE_EFFECT_NOTE} from './cih-tb-current-demographics-contract'
export const tbCurrentDemographicProfile=createStore(false)
export const enableTbCurrentDemographics=(fixture:string)=>tbCurrentDemographicProfile.set(fixture===TB_CURRENT_DEMOGRAPHIC_FIXTURE)
export const isTbCurrentDemographics=(chart:string)=>chart==='900249'&&tbCurrentDemographicProfile.get()
export function tbCurrentDemographicOutcomes(patient:Partial<Patient>):ScreenReport{
 const chart=patient.chart??'';if(!isTbCurrentDemographics(chart))return{};
 const saved=patientSavedEdits(chart),current={...patient,...saved,chart},identity=indigenousIdentityOutcomes(current),rows=cihRows(chart,'connection',[],true);
 const demo=isPatientSaved(chart)&&current.insurance==='9999990249'&&saved.address==='2 TRAINING WAY'&&saved.home==='2505550249'&&saved.addressHistory?.length===1&&saved.addressHistory.some(r=>r.address==='1 TRAINING WAY'&&r.home==='2505550149'&&r.expiry==='2026.09.18');
 const aai=identity.cihIndigenousFirstNationsSaved&&identity.cihIndigenousSelfIdentifiedSaved&&identity.cihIndigenousStatusSaved&&identity.cihIndigenousReserveSaved&&identity.cihIndigenousHealthCentreSaved;
 const pcp=cihGroupSaved(chart,'connection')&&rows.length===3&&rows.some(r=>!!r.id_connection&&r.str_connection_type==='PRIMARY'&&r.str_provider_source==='individual (EXT)'&&r.str_provider===TB_CURRENT_DEMOGRAPHIC_PCP&&r.str_note===TB_CURRENT_DEMOGRAPHIC_PCP_NOTE&&r.dtm_start==='2026.09.18'&&!r.dtm_end&&r.cih_lookup_selected!=='Y'&&!r.str_provider_id&&!r.str_provider_code&&!r.str_provider_system);
 const session=censusInitialEncounterSession(chart),enc=session?.saved.find(r=>r.id==='500001'&&r.date==='2026.09.18'&&r.code==='R'&&r.reason==='TB — PROVIDED CURRENT DEMOGRAPHIC UPDATE'),note=!!enc&&session?.notes[enc.id]?.some(n=>n.complete&&!!n.created&&n.text===TB_CURRENT_NO_SIDE_EFFECT_NOTE);
 const tasks=workspaceStore.get().tasks.filter(t=>t.chart===chart),task=tasks[0],request=tasks.length===1&&task?.team==='REGIONAL DATA ENTRY CD'&&!task.user&&task.group==='INFO UPDATE'&&task.task===TB_CURRENT_DEMOGRAPHIC_TASK&&task.detail===TB_CURRENT_DEMOGRAPHIC_DETAIL&&task.due==='2026.09.18'&&task.p==='V';
 const sideTask=tasks.some(t=>t.group==='MED SIDE EFFECT'||typeof t.task==='string'&&/^Enter side effects|^Update side effects/i.test(t.task));
 return{cihTbCurrentDemographicsSaved:!!demo,cihTbCurrentIdentityConnectionsSaved:!!aai,cihTbCurrentPcpSaved:pcp,cihTbCurrentDemographicTaskSaved:!!demo&&!!aai&&pcp&&request,cihTbCurrentNoSideEffectsNoteSaved:!!note,cihTbCurrentNoSideEffectsTask:sideTask,cihTbCurrentDemographicWorkflowSaved:!!demo&&!!aai&&pcp&&request&&!!note&&!sideTask}
}
