import {usePatient} from '../data/patient-context'
import {useCarePlanRecords} from '../data/carePlanRecords'
import {tbCurrentConsentPaper,tbCurrentConsentPaperOutcomes} from '../data/cih-tb-current-consent-paper'
import {useScreenReport} from '../host/screen-state'
export function CihTbCurrentConsentPaperBridge(){const p=usePatient();useCarePlanRecords(p.chart);tbCurrentConsentPaper.use();useScreenReport(tbCurrentConsentPaperOutcomes(p.chart));return null}
