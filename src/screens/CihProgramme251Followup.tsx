import {PBBand,PBSelect,PBButton} from '../pb'
import {programme251Followup,programme251FollowupRole,programme251FollowupSnapshot} from '../data/cih-programme251-followup-source'
import {PROGRAMME251_RESULT_ID,PROGRAMME251_RESULT_TEXT} from '../data/cih-programme251-followup-contract'
import {PROGRAMME251_CHART} from '../data/cih-programme251-contract'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useWorkspaceExtras} from '../data/workspaceExtras'
import {useCihRows} from './cih-demographics-session'
import {useScreenReport} from '../host/screen-state'
import {useOpenWindow} from './areaWindowRegistry'
export function CihProgramme251FollowupReporter(){programme251Followup.use();useWorkspaceStore();useWorkspaceExtras();useCihRows(PROGRAMME251_CHART,'connection',[]);useScreenReport(programme251FollowupSnapshot());return null}
export function Programme251ResultContext(){const s=programme251Followup.use(),open=useOpenWindow();if(s.kind!=='witset-result')return null;return <><PBBand>Desktop For / Workspace — explicitly supplied training context <PBSelect value={s.role} options={['PCC UNATTACHED','VST 1 WIT']} data-tutorial-id="host.mois.field.programme251-result-role" onChange={event=>programme251FollowupRole(event.target.value)}/></PBBand>{s.complete&&<div style={{padding:6,border:'1px solid #999'}} data-tutorial-id="host.mois.field.programme251-retained-result"><b>Retained original result {PROGRAMME251_RESULT_ID}</b><div>{PROGRAMME251_RESULT_TEXT}</div><div>Original requisition copy: PCC UNATTACHED. Actual local review marked complete; no clinical values/interpretation supplied.</div><PBButton command="programme251-result-create-task" onClick={()=>open('create-task',{chart:PROGRAMME251_CHART,patient:'TRAINING, WITSET SOURCE',linkedTo:'Measurement - record id: '+PROGRAMME251_RESULT_ID,recordId:PROGRAMME251_RESULT_ID,recordType:'Measurement',detail:'Supplied completed administrative review; book the provided follow-up request. No clinical decision is inferred.'})}>Create Task — retained result</PBButton></div>}</>}
