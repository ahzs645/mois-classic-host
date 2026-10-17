import {usePatient} from '../data/patient-context'
import {useCarePlanRecords} from '../data/carePlanRecords'
import {mha2023Captured,mha2023Outcomes} from '../data/cih-mha2023-captured-source'
import {useScreenReport} from '../host/screen-state'
export function CihMha2023CapturedReporter(){const patient=usePatient();useCarePlanRecords(patient.chart);mha2023Captured.use();useScreenReport(mha2023Outcomes(patient.chart));return null}
