import {useEffect} from 'react'
import {usePatient} from '../data/patient-context'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {phaseI175Measures,publishPhaseI175Measures,phaseI175MeasureOutcomes} from '../data/cih-phasei175-measures'
export function CihPhaseI175MeasureReporter(){const chart=usePatient().chart,area=useEncounterSession();phaseI175Measures.use();useEffect(()=>publishPhaseI175Measures(chart,area.session),[chart,area.session]);useScreenReport(phaseI175MeasureOutcomes(chart,area.session));return null}
