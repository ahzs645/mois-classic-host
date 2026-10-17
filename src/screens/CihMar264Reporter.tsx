import {usePatient} from '../data/patient-context'
import {useCihMarSavedRecords,cihMarSavedRecords} from '../data/cihMarSaved'
import {cihHealthIssueRecords,useCihHealthIssueState} from '../data/cih-health-issues'
import {cihSavedRecallStore} from '../data/cih-saved-recalls'
import {mar264,mar264Outcomes} from '../data/cih-mar264-source'
import {useScreenReport} from '../host/screen-state'
/** Reads committed native stores; does not create or infer any clinical record. */
export function CihMar264Reporter(){const {chart}=usePatient();mar264.use();useCihMarSavedRecords();useCihHealthIssueState();cihSavedRecallStore.use();useScreenReport(mar264Outcomes(chart,cihMarSavedRecords(chart),cihHealthIssueRecords(null,chart),cihSavedRecallStore.get()[chart]?.saved??[]));return null}
