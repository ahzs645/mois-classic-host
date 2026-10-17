import {useEffect} from 'react'
import {harbourIcbc,captureHarbourIcbcBaseline,harbourIcbcSnapshot} from '../data/cih-harbour-icbc-source'
import {usePatientRoster} from '../data/patient-context'
import {useUnsentClaims} from '../data/billingStore'
import {useScreenReport} from '../host/screen-state'
export function CihHarbourIcbcReporter(){const source=harbourIcbc.use(),roster=usePatientRoster(),{rows}=useUnsentClaims(roster);useEffect(()=>captureHarbourIcbcBaseline(rows),[source.enabled,rows]);useScreenReport(harbourIcbcSnapshot(rows));return null}
