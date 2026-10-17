import {usePatient} from '../data/patient-context'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {wellnessSource,wellnessOutcomes} from '../data/cih-wellness-source'
import {useCihOrderSession} from '../data/cih-order-records'
import {useCihRows} from './cih-demographics-session'
import {useSchedulerStore} from '../data/schedulerStore'
export function CihWellnessSourceReporter(){const chart=usePatient().chart,area=useEncounterSession();wellnessSource.use();useCihOrderSession();useCihRows(chart,'chart_service',[]);useCihRows(chart,'service_event',[]);useSchedulerStore();useScreenReport(wellnessOutcomes(chart,area.session));return null}
