import {useEffect} from 'react'
import {harbourFinance,captureHarbourFinanceBaseline,harbourFinanceSnapshot} from '../data/cih-harbour-finance-source'
import {usePatientRoster} from '../data/patient-context'
import {useInvoices,useUnsentClaims} from '../data/billingStore'
import {useScreenReport} from '../host/screen-state'
export function CihHarbourFinanceReporter(){const source=harbourFinance.use(),{state}=useInvoices(),roster=usePatientRoster(),{rows}=useUnsentClaims(roster);useEffect(()=>{captureHarbourFinanceBaseline(state,rows)},[source.enabled,state,rows]);useScreenReport(harbourFinanceSnapshot(state,rows));return null}
