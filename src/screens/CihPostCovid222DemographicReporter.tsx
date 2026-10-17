import {usePatient} from '../data/patient-context'
import {usePatientSaved} from '../data/patient-edits'
import {useDeterminants} from '../data/determinants'
import {useCihRows} from './cih-demographics-session'
import {useCihOrderSession} from '../data/cih-order-records'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {postCovid222Demographic,postCovid222DemographicOutcomes} from '../data/cih-postcovid222-demographic'
export function CihPostCovid222DemographicReporter(){const patient=usePatient();postCovid222Demographic.use();usePatientSaved(patient.chart);useDeterminants(patient.chart);useCihRows(patient.chart,'connection',[]);useCihOrderSession();useEncounterSession();useScreenReport(postCovid222DemographicOutcomes(patient));return null}
