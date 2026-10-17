import {harbourNoShow,harbourNoShowSnapshot} from '../data/cih-harbour-noshow-source'
import {useInvoices} from '../data/billingStore'
import {useSchedulerStore} from '../data/schedulerStore'
import {useEncounterSession} from '../host/encounterArea'
import {useCihEncounterMetadata} from '../data/cihEncounterMetadata'
import {useCihRows} from './cih-demographics-session'
import {useScreenReport} from '../host/screen-state'
import {HARBOUR_CHART} from '../data/cih-harbour-contract'
export function CihHarbourNoShowReporter(){harbourNoShow.use();useSchedulerStore();useEncounterSession();useCihEncounterMetadata();useCihRows(HARBOUR_CHART,'connection',[]);const {state}=useInvoices();useScreenReport(harbourNoShowSnapshot(state));return null}
