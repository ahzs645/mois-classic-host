import {useEffect} from 'react'
import type {MoisRecord} from '../data/charts'
import {usePatient} from '../data/patient-context'
import {useScreenReport} from '../host/screen-state'
import {cihReportMove} from '../data/cih-report-move'
import {MoisViewerWindow} from './MoisViewerWindow'
import {paperRecovery2023,observePaper2023Viewer,closePaper2023Viewer,paper2023Outcomes} from '../data/cih-paper-recovery2023-source'
export function CihPaperRecovery2023Reporter(){const {chart}=usePatient();paperRecovery2023.use();cihReportMove.use();useScreenReport(paper2023Outcomes(chart));return null}
export function CihPaperRecovery2023Viewer({record,onClose}:{record:MoisRecord;onClose:()=>void}){const {chart}=usePatient();useEffect(()=>{observePaper2023Viewer(chart,record);return closePaper2023Viewer},[chart,record.id_document]);return <MoisViewerWindow form={record.str_note??''} fileName={record.str_link} embedded illustrative readOnly onClose={onClose} neutralPage={()=> <><h3>{record.str_note}</h3><p>{record.str_comment}</p><p>{record.cih_paper2023_payload}</p><p>Administrative training stand-in. The source memo does not supply the complete clinical PDF. Existing clinical payload is not edited here; the course uses the actual Documents Comment field as a disclosed documentary adaptation.</p></>}/>}
