import {postpartumDocumentation,postpartumDocumentationOutcomes,postpartumCssrsOutcomes} from '../data/cih-postpartum-documentation'
import {usePatient} from '../data/patient-context'
import {useEncounterSession} from '../host/encounterArea'
import {useCihRows} from './cih-demographics-session'
import {useScreenReport} from '../host/screen-state'
export function CihPostpartumDocumentationReporter(){const p=usePatient();postpartumDocumentation.use();useEncounterSession();useCihRows(p.chart,'chart_service',[]);useCihRows(p.chart,'service_event',[]);useScreenReport({...postpartumDocumentationOutcomes(p.chart),...postpartumCssrsOutcomes(p.chart)});return null}
