import {usePatient} from '../data/patient-context'
import {cihReportMove} from '../data/cih-report-move'
import {cihDocuments} from '../data/cih-document-session'
import {cihDocumentAttachments} from '../data/cih-document-attachments'
import {intake157Profile,intake157PlanOutcomes} from '../data/cih-intake157-plan'
import {useScreenReport} from '../host/screen-state'
export function CihIntake157PlanReporter(){const patient=usePatient();intake157Profile.use();cihReportMove.use();cihDocuments.use();cihDocumentAttachments.use();useScreenReport(intake157PlanOutcomes(patient));return null}
