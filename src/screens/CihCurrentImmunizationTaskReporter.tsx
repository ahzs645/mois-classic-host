import {usePatient} from '../data/patient-context'
import {useWorkspaceExtras} from '../data/workspaceExtras'
import {useEncounterSession} from '../host/encounterArea'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useCihWorkspaceSession} from '../data/cih-workspace-session'
import {useScreenReport} from '../host/screen-state'
import {currentImmunizationTasks,currentImmunizationTaskOutcomes} from '../data/cih-current-immunization-tasks'
export function CihCurrentImmunizationTaskReporter(){const p=usePatient();useWorkspaceStore();useCihWorkspaceSession();useWorkspaceExtras();useEncounterSession();currentImmunizationTasks.use();useScreenReport(currentImmunizationTaskOutcomes(p.chart));return null}
