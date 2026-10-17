import {harbourScheduling,harbourBookingSnapshot} from '../data/cih-harbour-scheduling-source'
import {useSchedulerStore} from '../data/schedulerStore'
import {useScreenReport} from '../host/screen-state'
import {useCihEncounterMetadata} from '../data/cihEncounterMetadata'
export function CihHarbourBookingReporter(){harbourScheduling.use();useSchedulerStore();useCihEncounterMetadata();useScreenReport(harbourBookingSnapshot());return null}
