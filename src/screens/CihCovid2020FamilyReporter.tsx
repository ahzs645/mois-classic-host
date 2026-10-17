import {family2020,family2020Outcomes} from '../data/cih-covid2020-family-source'
import {useEncounterSession} from '../host/encounterArea'
import {useSchedulerStore} from '../data/schedulerStore'
import {useScreenReport} from '../host/screen-state'
import {PBBand} from '../pb'
export function CihCovid2020FamilyReporter(){family2020.use();useEncounterSession();useSchedulerStore();useScreenReport(family2020Outcomes());return <PBBand>Historical2020 family-call registration — separate patient records; assessment unperformed</PBBand>}
