import {usePatient} from '../data/patient-context'
import {useSchedulerStore} from '../data/schedulerStore'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {historicalJoSnapshot} from '../data/cih-historical-jo'
export function CihHistoricalJoReporter(){const chart=usePatient().chart,sched=useSchedulerStore(),area=useEncounterSession();useScreenReport(historicalJoSnapshot(chart,area.session,sched));return null}
