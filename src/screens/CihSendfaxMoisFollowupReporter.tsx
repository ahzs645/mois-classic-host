import {usePatient} from '../data/patient-context'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {sourceFax} from '../data/cih-sendfax-source'
import {sourceFaxMoisFollowup,sourceFaxMoisOutcomes} from '../data/cih-sendfax-mois-followup'
import {useWorkspaceStore} from '../data/workspaceStore'
export function CihSendfaxMoisFollowupReporter(){const chart=usePatient().chart,area=useEncounterSession();sourceFax.use();sourceFaxMoisFollowup.use();useWorkspaceStore();useScreenReport(sourceFaxMoisOutcomes(chart,area.session));return null}
