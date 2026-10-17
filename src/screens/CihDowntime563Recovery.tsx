import {useEffect} from 'react'
import {usePatient} from '../data/patient-context'
import {usePatientEdits} from '../data/patient-edits'
import {useCihEncounterMetadata} from '../data/cihEncounterMetadata'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {useChartAttachment} from '../data/charts/attachments'
import {MoisViewerWindow} from './MoisViewerWindow'
import {registerAreaWindow,type AreaWindowProps} from './areaWindowRegistry'
import {recovery563,isRecovery563,projectRecovery563Encounter,recovery563Outcomes,observeRecovery563Paper} from '../data/cih-downtime563-recovery'
import * as C from '../data/cih-downtime563-recovery-contract'
export function CihDowntime563RecoveryReporter(){const chart=usePatient().chart;recovery563.use();return isRecovery563(chart)?<ActualRecoveryReporter/>:null}
function ActualRecoveryReporter(){const chart=usePatient().chart,{session}=useEncounterSession();recovery563.use();useCihEncounterMetadata();usePatientEdits(C.REC563_CHART);usePatientEdits(C.REC563_PEER);useEffect(()=>projectRecovery563Encounter(chart,session),[chart,session]);useScreenReport(recovery563Outcomes(chart));return null}
function Recovery563Paper({args,close}:AreaWindowProps){const chart=usePatient().chart,file=typeof args.file==='string'?args.file:'',attachment=useChartAttachment(chart,file);recovery563.use();useEffect(()=>{if(attachment.status==='ready'&&attachment.attachment.kind==='pdf')observeRecovery563Paper(chart,file,attachment.attachment.url)},[chart,file,attachment]);useScreenReport(recovery563Outcomes(chart));return <MoisViewerWindow form="Provided neutral downtime supporting paper" embedded={false} fileName={file} onClose={close}/>}
registerAreaWindow('cih-downtime563-recovery-paper',Recovery563Paper)
