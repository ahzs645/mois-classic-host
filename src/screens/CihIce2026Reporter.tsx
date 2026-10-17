import {useMdi} from '../pb/mdi'
import {usePatient} from '../data/patient-context'
import {usePatientEdits} from '../data/patient-edits'
import {useCarePlanRecords} from '../data/carePlanRecords'
import {useSchedulerStore} from '../data/schedulerStore'
import {ice2026,ice2026Outcomes,ice2026EncounterForeground} from '../data/cih-ice2026-source'
import {ICE2026_CONTROL_CHART} from '../data/cih-ice2026-contract'
import {useScreenReport} from '../host/screen-state'
export function CihIce2026Reporter(){const p=usePatient(),mdi=useMdi();useCarePlanRecords(p.chart);useCarePlanRecords(ICE2026_CONTROL_CHART);usePatientEdits(p.chart);useSchedulerStore();ice2026.use();useScreenReport({...ice2026Outcomes(p.chart),ice2026AppointmentForeground:ice2026EncounterForeground(p.chart,mdi.instances)});return null}
