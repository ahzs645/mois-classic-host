import {useWorkspaceStore} from '../data/workspaceStore'
import {usePatient} from '../data/patient-context'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {sourceBehaviour,sourceBehaviourSnapshot} from '../data/cih-source-behaviour'
import {useCihOrderSession} from '../data/cih-order-records'
import {cihReportMove} from '../data/cih-report-move'
import {PBMessageBox} from '../pb'
export function CihSourceBehaviourReporter(){const chart=usePatient().chart;const area=useEncounterSession();sourceBehaviour.use();useWorkspaceStore();useCihOrderSession();cihReportMove.use();useScreenReport(sourceBehaviourSnapshot(chart,area.session));return null}
/** Exact available2020 capture70475586, applicability scoped to supplied2.26 case. */
export function SourceMissingRequiredPrompt({fields,onAnswer}:{fields:string[];onAnswer:(value:string)=>void}){return <PBMessageBox title="Missing Required Information" icon="warn" tutorialId="host.mois.dialog.source-missing-required" buttons={[{value:'yes',label:'Yes',default:true,command:'source-missing-yes'},{value:'no',label:'No',command:'source-missing-no'}]} onClose={onAnswer}><div>One or more required fields are missing...</div><div style={{padding:'12px 40px'}}>{fields.map(text=><div key={text}>{text}</div>)}</div><div>Would you like to add the required information now?</div></PBMessageBox>}
