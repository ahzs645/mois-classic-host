import {PBButton,PBSelect,PBBand} from '../pb'
import {teladoc256,teladoc256Outcomes} from '../data/cih-teladoc256-source'
import {TELADOC256_ORG as ORG,TELADOC256_RESOURCE as RESOURCE,TELADOC256_CHART as CHART,TELADOC256_RESULT as RESULT,TELADOC256_PROVIDER as PROVIDER,TELADOC256_PCA as PCA} from '../data/cih-teladoc256-contract'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useWorkspaceExtras} from '../data/workspaceExtras'
import {useSchedulerStore} from '../data/schedulerStore'
import {useCihEncounterMetadata} from '../data/cihEncounterMetadata'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {useOpenWindow} from './areaWindowRegistry'
export function CihTeladoc256Reporter(){teladoc256.use();useWorkspaceStore();useWorkspaceExtras();useSchedulerStore();useCihEncounterMetadata();useEncounterSession();useScreenReport(teladoc256Outcomes());return null}
export function Teladoc256ResultContext(){const state=teladoc256.use(),open=useOpenWindow();if(state.kind!=='result')return null;return <><PBBand>Desktop For — supplied local training context <PBSelect value={state.role} options={[RESOURCE,ORG]} data-tutorial-id="host.mois.field.teladoc256-result-role" onChange={event=>teladoc256.set(s=>({...s,role:event.target.value}))}/></PBBand>{state.recipient===ORG&&<PBButton command="teladoc256-result-task" onClick={()=>open('create-task',{chart:CHART,patient:'TRAINING, TELADOC SOURCE',linkedTo:'Measurement - record id: '+RESULT,recordId:RESULT,recordType:'Measurement',assigneeOptions:[PROVIDER,PCA],detail:'Provided fictional result follow-up; no clinical interpretation or external notification.'})}>Create Task — actual retained result</PBButton>}</>}
