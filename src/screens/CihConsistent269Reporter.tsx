import {useCarePlanRecords} from '../data/carePlanRecords'
import {useCihRows} from './cih-demographics-session'
import {CONSISTENT269_CHART as CHART} from '../data/cih-consistent269-contract'
import {consistent269,consistent269Snapshot} from '../data/cih-consistent269-source'
import {useScreenReport} from '../host/screen-state'
import {cihReportMove} from '../data/cih-report-move'
import {cihDocumentAttachments} from '../data/cih-document-attachments'
export function CihConsistent269Reporter(){consistent269.use();useCarePlanRecords(CHART);useCihRows(CHART,'chart_service',[]);cihReportMove.use();cihDocumentAttachments.use();useScreenReport(consistent269Snapshot());return null}
