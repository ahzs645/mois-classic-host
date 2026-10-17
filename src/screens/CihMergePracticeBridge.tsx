import {useCihRegisteredPatients,cihRegistrationStore} from '../data/cih-registration-session'
import {usePatientEdits,patientSavedEdits,isPatientSaved,commitPatientFields} from '../data/patient-edits'
import {cihHealthIssueRecords,useCihHealthIssueState,replaceCihHealthIssues} from '../data/cih-health-issues'
import {useSessionState,useNativeSessionTransfer} from '../host/screen-windows'
import {useScreenReport} from '../host/screen-state'
import {mergePracticeSource} from '../data/cih-merge-practice-source'
import {mergePracticeIdentity,mergePracticePrepared,planMergePractice,mergePracticeUnmerge,mergePracticeSame,mergePracticeNoDuplicates,type MergePracticePair} from '../data/cih-merge-practice-model'
import {MERGE_PRACTICE_REASON} from '../data/cih-merge-practice-contract'
import {readMergeLog,useMergeLog} from '../data/chart-basics-state'
import type {MarSession} from './MarView'
import type {MedSession} from './medication-model'
import type {EncounterSession} from '../host/encounterArea'
import type {CihHearingForm} from '../data/cih-dynamic-form-session'
/** Native frame-owned stores are transferred together. Ordinary fixtures never
 * invoke these writes. Originals remain in a transaction snapshot for rollback. */
export function useMergePracticeTransaction(){
 const transfer=useNativeSessionTransfer()
 const profile=mergePracticeSource.use(),registered=useCihRegisteredPatients(),created=profile.enabled?registered.slice(0,2):[],mainId=created[0]?.chart??'',archiveId=created[1]?.chart??''
 usePatientEdits(mainId);usePatientEdits(archiveId)
 const health=useCihHealthIssueState()
 const [mainMar]=useSessionState<MarSession|undefined>(`mar:${mainId}`,undefined),[archiveMar]=useSessionState<MarSession|undefined>(`mar:${archiveId}`,undefined)
 const [mainMeds]=useSessionState<MedSession|undefined>(`meds:${mainId}`,undefined),[archiveMeds]=useSessionState<MedSession|undefined>(`meds:${archiveId}`,undefined)
 const [mainForms]=useSessionState<CihHearingForm[]|undefined>(`cih-source-dynamic-forms:${mainId}`,undefined),[archiveForms]=useSessionState<CihHearingForm[]|undefined>(`cih-source-dynamic-forms:${archiveId}`,undefined)
 const [mainEncounters]=useSessionState<EncounterSession|undefined>(`encounters:${mainId}`,undefined),[archiveEncounters]=useSessionState<EncounterSession|undefined>(`encounters:${archiveId}`,undefined)
 const pair:MergePracticePair|null=created.length===2?{main:{patient:{...created[0]!,...patientSavedEdits(mainId)},conditions:cihHealthIssueRecords(null,mainId,health),mar:mainMar,meds:mainMeds,forms:mainForms,encounters:mainEncounters},archive:{patient:{...created[1]!,...patientSavedEdits(archiveId)},conditions:cihHealthIssueRecords(null,archiveId,health),mar:archiveMar,meds:archiveMeds,forms:archiveForms,encounters:archiveEncounters}}:null
 const facts={enabled:profile.enabled,created:created.map(row=>row.chart),adopted:profile.adopted,clinicianReconciled:profile.clinicianReconciled,reason:MERGE_PRACTICE_REASON}
 const saved=!!pair&&isPatientSaved(mainId)&&isPatientSaved(archiveId)
 const write=(next:MergePracticePair)=>{transfer([[`mar:${mainId}`,next.main.mar],[`mar:${archiveId}`,next.archive.mar],[`meds:${mainId}`,next.main.meds],[`meds:${archiveId}`,next.archive.meds],[`cih-source-dynamic-forms:${mainId}`,next.main.forms],[`cih-source-dynamic-forms:${archiveId}`,next.archive.forms],[`encounters:${mainId}`,next.main.encounters],[`encounters:${archiveId}`,next.archive.encounters]]);replaceCihHealthIssues(mainId,next.main.conditions);replaceCihHealthIssues(archiveId,next.archive.conditions);commitPatientFields(mainId,{status:next.main.patient.status});commitPatientFields(archiveId,{status:next.archive.patient.status});cihRegistrationStore.set(rows=>rows.map(row=>row.chart===mainId?{...row,status:next.main.patient.status}:row.chart===archiveId?{...row,status:next.archive.patient.status}:row))}
 const canMerge=(main:string,archive:string,reason:string)=>profile.enabled&&profile.phase==='preparing'&&saved&&!!pair&&main===mainId&&archive===archiveId&&mergePracticePrepared(pair,{...facts,reason})
 const merge=(main:string,archive:string,reason:string)=>{if(!profile.enabled)return true;if(!pair||!canMerge(main,archive,reason)){mergePracticeSource.set(s=>({...s,error:'Use the supplied main/archive charts and saved practice records, with documented prerequisites and the exact supplied reason.'}));return false}const after=planMergePractice(pair,{...facts,reason});if(!after)return false;const before=structuredClone(pair);write(after);mergePracticeSource.set(s=>({...s,before,after,phase:'merged',error:''}));return true}
 const unmerge=(main:string,archive:string)=>{if(!profile.enabled)return true;const next=pair&&profile.before&&profile.after&&main===mainId&&archive===archiveId?mergePracticeUnmerge(pair,profile.before,profile.after):null;if(!next){mergePracticeSource.set(s=>({...s,error:'The saved merged contents have changed or the chart pair does not match. Preserve them for authorized review; do not overwrite new edits.'}));return false}write(next);mergePracticeSource.set(s=>({...s,phase:'rolled-back',error:''}));return true}
 useMergeLog(mainId)
 const activeLog=readMergeLog(mainId).some(row=>row.chart===archiveId&&row.status==='ACTIVE'&&row.reason===MERGE_PRACTICE_REASON),rolledLog=readMergeLog(mainId).some(row=>row.chart===archiveId&&row.status==='ROLLED BACK'&&row.reason===MERGE_PRACTICE_REASON)
 const prepared=saved&&!!pair&&mergePracticePrepared(pair,facts),merged=!!pair&&!!profile.after&&profile.phase==='merged'&&mergePracticeSame(pair,profile.after)&&activeLog,restored=!!pair&&!!profile.before&&profile.phase==='rolled-back'&&mergePracticeSame(pair,profile.before)&&rolledLog
 const outcomes:Record<string,boolean>=profile.enabled?{cihMergePracticeCreatedBoth:!!pair&&mergePracticeIdentity(pair,created.map(row=>row.chart)),cihMergePracticePrepared:prepared,cihMergePracticeCommitted:merged,cihMergePracticeNoDuplicateMarMeds:merged&&mergePracticeNoDuplicates(pair!),cihMergePracticeLogViewed:profile.logViewed&&activeLog,cihMergePracticeRolledBack:restored,cihMergePracticeOriginalsRestored:restored,cihMergePracticePolicyBlocked:profile.adopted||!profile.clinicianReconciled}: {}
 return {enabled:profile.enabled,canMerge,merge,unmerge,outcomes,error:profile.error}
}
export function CihMergePracticeBridge(){const transaction=useMergePracticeTransaction();useScreenReport(transaction.outcomes);return null}
