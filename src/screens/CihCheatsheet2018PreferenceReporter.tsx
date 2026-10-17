import {usePatient} from '../data/patient-context'
import {useCarePlanRecords} from '../data/carePlanRecords'
import {cheat2018Preference,cheat2018Outcomes} from '../data/cih-cheatsheet2018-preference-source'
import {useScreenReport} from '../host/screen-state'
export function CihCheatsheet2018PreferenceReporter(){const patient=usePatient();useCarePlanRecords(patient.chart);useCarePlanRecords('900355');cheat2018Preference.use();useScreenReport(cheat2018Outcomes(patient.chart));return null}
