import {useCihDocuments}from '../data/cih-document-session'
import {historicalResource286} from '../data/cih-historical-resource286-session'
import {historicalResource286Outcomes,historicalResource286ScanOutcomes} from '../data/cih-historical-resource286-source'
import {useSchedulerStore} from '../data/schedulerStore'
import {useScreenReport} from '../host/screen-state'
export function CihHistoricalResource286Reporter(){historicalResource286.use();useSchedulerStore();useCihDocuments();useScreenReport({...historicalResource286Outcomes(),...historicalResource286ScanOutcomes()});return null}
