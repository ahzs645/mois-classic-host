import {usePatient} from '../data/patient-context'
import {useScreenReport} from '../host/screen-state'
import {cihReportMove} from '../data/cih-report-move'
import {useCihDocumentAttachments} from '../data/cih-document-attachments'
import {measures70457124,measures70457124Outcomes} from '../data/cih-measures-70457124-source'
export function CihMeasures70457124Reporter(){const patient=usePatient();measures70457124.use();cihReportMove.use();useCihDocumentAttachments();useScreenReport(measures70457124Outcomes(patient.chart));return null}
