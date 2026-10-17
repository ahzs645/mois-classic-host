import {usePatient} from '../data/patient-context'
import {useCarePlanRecords} from '../data/carePlanRecords'
import {careContactRoiBindings,careContactRoiSnapshot} from '../data/cih-care-contact-roi'
import {useScreenReport} from '../host/screen-state'
export function CihCareContactRoiReporter(){const {chart}=usePatient();useCarePlanRecords(chart);careContactRoiBindings.use();useScreenReport(careContactRoiSnapshot(chart));return null}
