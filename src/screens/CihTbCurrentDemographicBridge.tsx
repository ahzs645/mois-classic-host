import {usePatient} from '../data/patient-context'
import {usePatientEdits,usePatientSaved} from '../data/patient-edits'
import {useCihRows} from './cih-demographics-session'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {tbCurrentDemographicProfile,tbCurrentDemographicOutcomes} from '../data/cih-tb-current-demographics'
export function CihTbCurrentDemographicBridge(){const p=usePatient();usePatientEdits(p.chart);usePatientSaved(p.chart);useCihRows(p.chart,'connection',[]);useWorkspaceStore();useEncounterSession();tbCurrentDemographicProfile.use();useScreenReport(tbCurrentDemographicOutcomes(p));return null}
