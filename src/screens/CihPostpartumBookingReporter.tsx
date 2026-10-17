import {postpartumBooking,postpartumBookingOutcomes} from '../data/cih-postpartum-booking'
import {useSchedulerStore} from '../data/schedulerStore'
import {useEncounterSession} from '../host/encounterArea'
import {useCihEncounterMetadata} from '../data/cihEncounterMetadata'
import {useScreenReport} from '../host/screen-state'
export function CihPostpartumBookingReporter(){postpartumBooking.use();useSchedulerStore();useEncounterSession();useCihEncounterMetadata();useScreenReport(postpartumBookingOutcomes());return null}
