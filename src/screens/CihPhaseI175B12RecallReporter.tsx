import {usePatient} from '../data/patient-context'
import {useCihOrderSession} from '../data/cih-order-records'
import {cihSavedRecallStore} from '../data/cih-saved-recalls'
import {phaseI175B12Recall,phaseI175B12RecallOutcomes} from '../data/cih-phasei175-b12-recall'
import {useScreenReport} from '../host/screen-state'
export function CihPhaseI175B12RecallReporter(){const chart=usePatient().chart;useCihOrderSession();cihSavedRecallStore.use();phaseI175B12Recall.use();useScreenReport(phaseI175B12RecallOutcomes(chart));return null}
