import {useEffect} from 'react'
import {usePatientRoster} from '../data/patient-context'
import {historicalDaybook,recordHistoricalDaybookBaseline,historicalDaybookSnapshot} from '../data/cih-historical-daybook-source'
import {useUnsentClaims,useDefaultLocation} from '../data/billingStore'
import {HISTORICAL_DAYBOOK_PROVIDER} from '../data/cih-historical-daybook-contract'
import {useScreenReport} from '../host/screen-state'
import {useSchedulerStore} from '../data/schedulerStore'
export function CihHistoricalDaybookReporter(){historicalDaybook.use();useSchedulerStore();const store=useUnsentClaims(usePatientRoster()),[location]=useDefaultLocation(HISTORICAL_DAYBOOK_PROVIDER);useEffect(()=>recordHistoricalDaybookBaseline(store.rows),[store.rows]);useScreenReport(historicalDaybookSnapshot(store.rows,location));return null}
