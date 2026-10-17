import {useEffect} from 'react'
import {usePatient} from '../data/patient-context'
import {useScreenReport} from '../host/screen-state'
import {hccLocalSubmit,hccLocalSubmitOutcomes} from '../data/cih-hcc-local-submit'
export function CihHccLocalSubmitReporter(){const chart=usePatient().chart;hccLocalSubmit.use();useEffect(()=>{hccLocalSubmit.set(s=>s.enabled&&s.activeChart!==chart?{...s,activeChart:chart,formId:'',encounter:''}:s)},[chart]);useScreenReport(hccLocalSubmitOutcomes(chart));return null}
