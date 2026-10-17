import {usePatient} from '../data/patient-context'
import {useScreenReport} from '../host/screen-state'
import {renalSourceReportState,renalSourceReportOutcomes} from '../data/cih-renal-source-reports'
export function CihRenalSourceReportReporter(){renalSourceReportState.use();useScreenReport(renalSourceReportOutcomes(usePatient().chart));return null}
