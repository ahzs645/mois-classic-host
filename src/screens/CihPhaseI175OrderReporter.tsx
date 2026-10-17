import {usePatient} from '../data/patient-context'
import {useCihOrderSession} from '../data/cih-order-records'
import {useCihOrderWorkflowChildren} from '../data/cih-order-workflow'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useCihDocumentAttachments} from '../data/cih-document-attachments'
import {useScreenReport} from '../host/screen-state'
import {phaseI175Orders,phaseI175OrderOutcomes} from '../data/cih-phasei175-orders'
export function CihPhaseI175OrderReporter(){const p=usePatient();useCihOrderSession();useCihOrderWorkflowChildren();useWorkspaceStore();useCihDocumentAttachments();phaseI175Orders.use();useScreenReport(phaseI175OrderOutcomes(p.chart));return null}
