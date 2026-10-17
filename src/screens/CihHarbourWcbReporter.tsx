import {harbourWcb,harbourWcbSnapshot} from '../data/cih-harbour-wcb-source'
import {usePatientEdits,usePatientSaved} from '../data/patient-edits'
import {HARBOUR_CHART} from '../data/cih-harbour-contract'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
export function CihHarbourWcbReporter(){harbourWcb.use();usePatientEdits(HARBOUR_CHART);usePatientSaved(HARBOUR_CHART);const {session}=useEncounterSession();useScreenReport(harbourWcbSnapshot(session));return null}
