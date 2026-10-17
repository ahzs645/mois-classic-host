import {useEffect} from 'react'
import {harbourNoCharge,captureHarbourNoChargeBaseline,harbourNoChargeSnapshot} from '../data/cih-harbour-nocharge-source'
import {useCihOrderSession} from '../data/cih-order-records'
import {usePatientRoster} from '../data/patient-context'
import {useUnsentClaims} from '../data/billingStore'
import {useScreenReport} from '../host/screen-state'
export function CihHarbourNoChargeReporter(){const source=harbourNoCharge.use();useCihOrderSession();const roster=usePatientRoster(),{rows}=useUnsentClaims(roster);useEffect(()=>{captureHarbourNoChargeBaseline(rows)},[rows,source.enabled]);useScreenReport(harbourNoChargeSnapshot(rows));return null}
