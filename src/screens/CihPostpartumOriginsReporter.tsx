import {postpartumOrigins,postpartumOriginOutcomes} from '../data/cih-postpartum-origins'
import {usePatient} from '../data/patient-context'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useCihOrderSession} from '../data/cih-order-records'
import {nhvcGuideSaveAudit} from '../data/cih-nhvc-guides'
import {useScreenReport} from '../host/screen-state'
export function CihPostpartumOriginsReporter(){const chart=usePatient().chart;postpartumOrigins.use();nhvcGuideSaveAudit.use();useCihOrderSession();useWorkspaceStore();useScreenReport(postpartumOriginOutcomes(chart));return null}
