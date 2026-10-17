import {usePatient} from '../data/patient-context'
import {useAllergySession} from '../data/allergySession'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {currentPreviousAefi,currentPreviousAefiOutcomes} from '../data/cih-current-aefi-previous-documentary'
export function CihCurrentPreviousAefiReporter(){const p=usePatient();useAllergySession(p.chart);useWorkspaceStore();useEncounterSession();currentPreviousAefi.use();useScreenReport(currentPreviousAefiOutcomes(p.chart));return null}
