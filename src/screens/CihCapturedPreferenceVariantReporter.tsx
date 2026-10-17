import {usePatient} from '../data/patient-context'
import {useCarePlanRecords} from '../data/carePlanRecords'
import {capturedPreferenceVariant,capturedPreferenceOutcomes} from '../data/cih-captured-preference-variants'
import {useScreenReport} from '../host/screen-state'
export function CihCapturedPreferenceVariantReporter(){const patient=usePatient();useCarePlanRecords(patient.chart);capturedPreferenceVariant.use();useScreenReport(capturedPreferenceOutcomes(patient.chart));return null}
