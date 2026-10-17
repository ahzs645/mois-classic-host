import {usePatient} from '../data/patient-context'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {phaseI175MessageProfile,phaseI175MessageOutcomes} from '../data/cih-phasei175-message'
export function CihPhaseI175MessageReporter(){const patient=usePatient();useWorkspaceStore();useEncounterSession();phaseI175MessageProfile.use();useScreenReport(phaseI175MessageOutcomes(patient.chart));return null}
