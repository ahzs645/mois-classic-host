import {usePatient} from '../data/patient-context'
import {cihFamilyStore} from '../data/cih-family-history'
import {useCihOrderSession} from '../data/cih-order-records'
import {useScreenReport} from '../host/screen-state'
import {hfc251FamilyOutcomes} from '../data/cih-programme251-hfc-family-source'
export function CihHfc251FamilyReporter(){const chart=usePatient().chart;cihFamilyStore.use();useCihOrderSession();useScreenReport(hfc251FamilyOutcomes(chart));return null}
