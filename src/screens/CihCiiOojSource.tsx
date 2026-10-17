import {useCihRows} from './cih-demographics-session'
import {usePatient} from '../data/patient-context'
import {useScreenReport} from '../host/screen-state'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useEncounterSession} from '../host/encounterArea'
import {PBButton} from '../pb'
import {useOpenWindow} from './areaWindowRegistry'
import {ciiOojSource,ciiOojOutcomes,isCiiOoj,ciiOojTaskArgs} from '../data/cih-cii-ooj-source'
export function CihCiiOojBridge(){const chart=usePatient().chart;ciiOojSource.use();useCihRows(chart,'connection',[]);useWorkspaceStore();useEncounterSession();useScreenReport(ciiOojOutcomes(chart));return null}
export function CihCiiOojAdminHandoff({encounter}:{encounter:string}){const chart=usePatient().chart,open=useOpenWindow();ciiOojSource.use();if(!isCiiOoj(chart))return null;const args=ciiOojTaskArgs(chart,encounter);return <PBButton command="cii-ooj-admin-handoff" disabled={!args} onClick={()=>{if(args)open('create-task',args)}}>Create local CD Admin handoff</PBButton>}
