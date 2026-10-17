import {recordRoot40ConditionPaperOpened,root40ConditionPaperOutcomes} from '../data/cih-root40-condition-papers'
import {useEffect} from 'react'
import {MoisViewerWindow} from './MoisViewerWindow'
import {registerAreaWindow,type AreaWindowProps} from './areaWindowRegistry'
import {usePatient} from '../data/patient-context'
import {useChartAttachment} from '../data/charts/attachments'
import {root40KnownPaper,recordRoot40PaperOpened,root40PaperOutcomes} from '../data/cih-root40-handoff-papers'
import {useScreenReport} from '../host/screen-state'
function CihRoot40PaperViewer({args,close}:AreaWindowProps){const patient=usePatient(),file=typeof args.file==='string'?args.file:'',paper=root40KnownPaper(patient.chart,file),attachment=useChartAttachment(patient.chart,file);useEffect(()=>{if(paper&&attachment.status==='ready'&&attachment.attachment?.kind==='pdf'){recordRoot40PaperOpened(patient.chart,file,attachment.attachment.url);if(typeof args.condition==='string')recordRoot40ConditionPaperOpened(patient.chart,args.condition,file,attachment.attachment.url)}},[patient.chart,file,paper,attachment,args.condition]);useScreenReport({...root40PaperOutcomes(patient.chart),...root40ConditionPaperOutcomes(patient.chart)});return <MoisViewerWindow form={paper?.title??'Provided source document unavailable'} fileName={paper?.filename} onClose={close}/>}
registerAreaWindow('root40-source-paper',CihRoot40PaperViewer)
