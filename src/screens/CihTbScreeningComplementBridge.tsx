import {usePatient} from '../data/patient-context'
import {usePatientEdits,usePatientSaved} from '../data/patient-edits'
import {useCihAllSourceDynamicForms} from '../data/cih-dynamic-form-session'
import {cihSavedRecallStore} from '../data/cih-saved-recalls'
import {useCihRows} from './cih-demographics-session'
import {useWorkspaceStore} from '../data/workspaceStore'
import {tbScreeningComplementProfile,tbScreeningComplementOutcomes} from '../data/cih-tb-screening-complements'
import {useScreenReport} from '../host/screen-state'
export function CihTbScreeningComplementBridge(){const p=usePatient(),[forms]=useCihAllSourceDynamicForms(p.chart);usePatientEdits(p.chart);usePatientSaved(p.chart);useCihRows(p.chart,'connection',[]);useWorkspaceStore();cihSavedRecallStore.use();tbScreeningComplementProfile.use();useScreenReport(tbScreeningComplementOutcomes(p.chart,forms,p));return null}
