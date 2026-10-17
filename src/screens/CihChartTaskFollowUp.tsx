import {PBBand,PBButton,PBDataWindow} from '../pb'
import {useWorkspaceExtras} from '../data/workspaceExtras'
import {cihTaskRowKey} from '../data/cih-workspace-session'
import type {TaskRow} from '../data/tasks'
import {useOpenWindow} from './areaWindowRegistry'
export function CihChartTaskFollowUp({task}:{task?:TaskRow}){const extras=useWorkspaceExtras(),open=useOpenWindow(),key=task?cihTaskRowKey(task):'',notes=extras.followUps[key]??[];return <><PBBand right={<PBButton command="follow-up-new" disabled={!task} onClick={()=>{if(task)open('follow-up-note',{task:key,note:'',subject:String(task.task??'')})}}>New</PBButton>}>Follow Up Notes</PBBand><PBDataWindow rows={notes} columns={[{key:'date',header:'Date',width:95},{key:'author',header:'Author',width:145},{key:'note',header:'Note'}]} rowTutorialId={r=>'host.mois.row.census-follow-up-'+r.id} onActivate={r=>open('follow-up-note',{task:key,note:r.id,subject:String(task?.task??'')})}/></>}
