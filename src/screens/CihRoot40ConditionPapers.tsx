import type {MoisRecord} from '../data/charts'
import {root40ConditionBoundPaper,root40ConditionPaperOutcomes} from '../data/cih-root40-condition-papers'
import {usePatient} from '../data/patient-context'
import {useScreenReport} from '../host/screen-state'
import {AttachmentListWindow} from './AttachmentListWindow'
import {useOpenWindow} from './areaWindowRegistry'
export function CihRoot40ConditionPapers({record,onClose}:{record:MoisRecord;onClose:()=>void}){const patient=usePatient(),open=useOpenWindow(),id=record.id_health_issue??'',bound=root40ConditionBoundPaper(patient.chart,id);useScreenReport(root40ConditionPaperOutcomes(patient.chart));if(!bound)return null;return <AttachmentListWindow target={bound.target} exported={0} boundFile={{file:bound.file,note:'Provided fictional historical TB source reference; clinical answers unprovided'}} onClose={onClose} onAddAttachment={()=>{}} onOpenFile={file=>{if(file!==bound.file||!root40ConditionBoundPaper(patient.chart,id))return false;onClose();open('root40-source-paper',{file,condition:id});return true}}/>}
