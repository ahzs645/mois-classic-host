import {usePatient} from '../data/patient-context'
import {useSchedulerStore} from '../data/schedulerStore'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {phaseI175JointProfile,phaseI175JointSnapshot} from '../data/cih-phasei175-joint'
export function CihPhaseI175JointReporter(){const patient=usePatient(),sched=useSchedulerStore(),area=useEncounterSession();phaseI175JointProfile.use();useScreenReport(phaseI175JointSnapshot(patient.chart,area.session,sched));return null}
