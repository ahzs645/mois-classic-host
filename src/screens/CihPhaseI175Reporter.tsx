import {useEffect} from 'react'
import {phaseI175Notes,phaseI175NoteOutcomes,syncPhaseI175NoteStatus} from '../data/cih-phasei175-notes'
import {usePatient} from '../data/patient-context'
import {useSchedulerStore} from '../data/schedulerStore'
import {useCarePlanRecords} from '../data/carePlanRecords'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {phaseI175Profile,phaseI175ActionOutcomes,phaseI175SchedulingOutcomes} from '../data/cih-phasei175-source'
export function CihPhaseI175Reporter(){const chart=usePatient().chart,sched=useSchedulerStore(),area=useEncounterSession();useCarePlanRecords(chart);phaseI175Profile.use();phaseI175Notes.use();useEffect(()=>syncPhaseI175NoteStatus(chart,area.session),[chart,area.session,sched]);useScreenReport({...phaseI175NoteOutcomes(chart,area.session),...phaseI175ActionOutcomes(chart),...phaseI175SchedulingOutcomes(chart,area.session,sched)});return null}
