import {ctaFinal,ctaFinalSnapshot} from '../data/cih-cta-final-source'
import {useScreenReport} from '../host/screen-state'
import {useEncounterSession} from '../host/encounterArea'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useCihDocuments} from '../data/cih-document-session'
import {useCihRows} from './cih-demographics-session'
export function CihCtaFinalReporter(){const state=ctaFinal.use();useEncounterSession();useWorkspaceStore();useCihDocuments();useCihRows(state.chart,'chart_service',[]);useCihRows(state.chart,'service_event',[]);useScreenReport(ctaFinalSnapshot());return null}
