import {harbourClinical,harbourClinicalSnapshot} from '../data/cih-harbour-clinical-source'
import {useSchedulerStore} from '../data/schedulerStore'
import {useCihEncounterMetadata} from '../data/cihEncounterMetadata'
import {useScreenReport} from '../host/screen-state'
import {useEncounterSession} from '../host/encounterArea'
export function CihHarbourClinicalReporter(){harbourClinical.use();useSchedulerStore();useCihEncounterMetadata();useEncounterSession();useScreenReport(harbourClinicalSnapshot());return null}
