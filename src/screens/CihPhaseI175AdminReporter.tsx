import {usePatient} from '../data/patient-context'
import {phaseI175Admin,phaseI175AdminOutcomes} from '../data/cih-phasei175-admin'
import {useScreenReport} from '../host/screen-state'
export function CihPhaseI175AdminReporter(){const chart=usePatient().chart;phaseI175Admin.use();useScreenReport(phaseI175AdminOutcomes(chart));return null}
