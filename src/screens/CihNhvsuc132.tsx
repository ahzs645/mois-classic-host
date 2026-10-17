import {usePatient} from '../data/patient-context'
import {useCihOrderSession} from '../data/cih-order-records'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useSchedulerStore} from '../data/schedulerStore'
import {useCihOrderWorkflowChildren} from '../data/cih-order-workflow'
import {useCihEncounterMetadata} from '../data/cihEncounterMetadata'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {nhvsuc132,isNhvsuc132,nhvsuc132Outcomes,actualNhvsuc132Order,beginNhvsuc132Handoff,nhvsuc132Chat} from '../data/cih-nhvsuc132-source'
import * as C from '../data/cih-nhvsuc132-contract'
import {PBButton,PBBand} from '../pb'
import {useOpenWindow} from './areaWindowRegistry'
export function CihNhvsuc132Reporter(){const chart=usePatient().chart;nhvsuc132.use();useCihOrderSession();useWorkspaceStore();useSchedulerStore();useCihOrderWorkflowChildren();useCihEncounterMetadata();useEncounterSession();useScreenReport(nhvsuc132Outcomes(chart));return null}
export function CihNhvsuc132(){const patient=usePatient(),open=useOpenWindow();nhvsuc132.use();useCihOrderSession();useWorkspaceStore();if(!isNhvsuc132(patient.chart))return null;const order=actualNhvsuc132Order(patient.chart),kind=nhvsuc132.get().kind,flags=nhvsuc132Outcomes(patient.chart);const task=(distribution=false)=>{if(!order)return;open('create-task',{chart:patient.chart,patient:patient.full,linkedTo:'Order - record id: '+order.id_order,assigneeOptions:[C.NHVSUC132_COORD],...(distribution?{}:{})})};
return <div style={{padding:8}}><PBBand>NHVSUC Standard Operating Procedure — local documentation</PBBand><p>Recent UDS {kind==='uds-present'?'presence is independently supplied; skip the UDS Task.':'absence is independently supplied for the UDS-absence branch; create its Coordinator Task before handoff.'} Clinical results and eligibility remain unassessed.</p><PBButton command="nhvsuc132-uds-task" disabled={!order||kind==='uds-present'} onClick={()=>task()}>Task Coordinator — UDS request</PBButton><PBButton command="nhvsuc132-handoff" disabled={!order||kind==='uds-absent'&&!flags.nhvsuc132UdsTaskSaved} onClick={()=>{if(beginNhvsuc132Handoff(patient.chart))open('create-message',{sendTo:'TRAINING COORDINATION CHAT',subject:'transferring substance use appointment',detail:nhvsuc132Chat(kind)})}}>Prepare local coordination chat — no patient identifiers</PBButton><PBButton command="nhvsuc132-distribution" disabled={!order} onClick={()=>task(true)}>Task Coordinator — distribution instructions</PBButton><PBButton command="nhvsuc132-followup" disabled={!order} onClick={()=>{if(order)open('create-message',{chart:patient.chart,patient:patient.full,linkedTo:'Order '+order.id_order,recordId:order.id_order,sendTo:'OAT 1 DAW'})}}>Prepare OAT 1 DAW local follow-up message</PBButton></div>}
