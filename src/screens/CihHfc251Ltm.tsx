import {useEffect} from 'react'
import {usePatient} from '../data/patient-context'
import {useMedSession} from './medication-model'
import {useCihOrderSession} from '../data/cih-order-records'
import {useScreenReport} from '../host/screen-state'
import {hfc251LtmState,projectHfc251Ltm,hfc251LtmOutcomes} from '../data/cih-programme251-hfc-ltm-source'
export function CihHfc251LtmReporter(){const chart=usePatient().chart,[session]=useMedSession();hfc251LtmState.use();useCihOrderSession();useEffect(()=>projectHfc251Ltm(chart,session),[chart,session]);useScreenReport(hfc251LtmOutcomes(chart));return null}
