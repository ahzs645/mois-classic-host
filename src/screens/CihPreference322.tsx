import type {MoisRecord} from '../data/charts'
import {usePatient} from '../data/patient-context'
import {useCarePlanRecords} from '../data/carePlanRecords'
import {usePatientEdits} from '../data/patient-edits'
import {useCihRows} from './cih-demographics-session'
import {useScreenReport} from '../host/screen-state'
import {preference322,isPreference322,preference322Outcomes} from '../data/cih-preference322-source'
import * as C from '../data/cih-preference322-contract'
const empty:MoisRecord[]=[]
export function CihPreference322Reporter(){const chart=usePatient().chart;preference322.use();return isPreference322(chart)?<ActualPreference322Reporter/>:null}
function ActualPreference322Reporter(){const chart=usePatient().chart;preference322.use();useCarePlanRecords(C.PREF322_CHART);useCarePlanRecords(C.PREF322_PEER);usePatientEdits(C.PREF322_CHART);usePatientEdits(C.PREF322_PEER);useCihRows(C.PREF322_CHART,'connection',empty);useCihRows(C.PREF322_CHART,'chart_service',empty);useCihRows(C.PREF322_PEER,'connection',empty);useCihRows(C.PREF322_PEER,'chart_service',empty);useScreenReport(preference322Outcomes(chart));return null}
