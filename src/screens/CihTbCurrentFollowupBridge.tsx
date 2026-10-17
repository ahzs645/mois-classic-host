import {usePatient} from '../data/patient-context'
import {useCihAllSourceDynamicForms} from '../data/cih-dynamic-form-session'
import {useWorkspaceStore} from '../data/workspaceStore'
import {cihTbPapers} from '../data/cihTbPapers'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {tbCurrentFollowupOutcomes} from '../data/cih-tb-current-followup'
export function CihTbCurrentFollowupBridge(){const p=usePatient(),[forms]=useCihAllSourceDynamicForms(p.chart);useWorkspaceStore();cihTbPapers.use();useEncounterSession();useScreenReport(tbCurrentFollowupOutcomes(p.chart,forms));return null}
