import {usePatient} from '../data/patient-context'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useCihMarSavedRecords} from '../data/cihMarSaved'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {currentImmDocumentaryTask,currentImmDocumentaryTaskOutcomes} from '../data/cih-current-immunization-documentary-task'
export function CihCurrentImmDocumentaryTaskReporter(){const p=usePatient();useWorkspaceStore();useCihMarSavedRecords();useEncounterSession();currentImmDocumentaryTask.use();useScreenReport(currentImmDocumentaryTaskOutcomes(p.chart));return null}
