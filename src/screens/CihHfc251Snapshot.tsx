import {usePatient} from '../data/patient-context'
import {useCihOrderSession} from '../data/cih-order-records'
import {useChartSession} from '../data/chartSession'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {hfc251SnapshotOutcomes} from '../data/cih-programme251-hfc-snapshot-source'
export function CihHfc251SnapshotReporter(){const chart=usePatient().chart;useCihOrderSession();useChartSession(chart);useEncounterSession();useScreenReport(hfc251SnapshotOutcomes(chart));return null}
