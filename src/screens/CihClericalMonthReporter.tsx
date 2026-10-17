import {usePatient} from '../data/patient-context'
import {useSchedulerStore} from '../data/schedulerStore'
import {useEncounterSession} from '../host/encounterArea'
import {useCihEncounterMetadata} from '../data/cihEncounterMetadata'
import {useScreenReport} from '../host/screen-state'
import {clericalMonth,clericalMonthOutcomes} from '../data/cih-clerical2016-month-source'
export function CihClericalMonthReporter(){const chart=usePatient().chart;useSchedulerStore();useEncounterSession();useCihEncounterMetadata();clericalMonth.use();useScreenReport(clericalMonthOutcomes(chart));return null}
