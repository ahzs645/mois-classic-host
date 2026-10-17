import {usePatient} from '../data/patient-context'
import {useAllergySession} from '../data/allergySession'
import {useWorkspaceStore} from '../data/workspaceStore'
import {aefiAnalystProfile,aefiAnalystOutcomes} from '../data/cih-aefi-analyst-handoff'
import {useScreenReport} from '../host/screen-state'
export function CihAefiAnalystBridge(){const {chart}=usePatient();useAllergySession(chart);useWorkspaceStore();aefiAnalystProfile.use();useScreenReport(aefiAnalystOutcomes(chart));return null}
