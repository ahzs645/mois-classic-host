import {useEffect} from 'react'
import {usePatient} from '../data/patient-context'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useWorkspaceSettings} from '../data/workspaceSettings'
import {useScreenReport} from '../host/screen-state'
import {phaseI175Sharing,phaseI175SharingOutcomes,recordPhaseI175SharingWorkspace} from '../data/cih-phasei175-sharing'
export function CihPhaseI175SharingReporter(){const p=usePatient(),ws=useWorkspaceStore(),settings=useWorkspaceSettings();phaseI175Sharing.use();useEffect(()=>recordPhaseI175SharingWorkspace(p.chart,ws),[p.chart,ws,settings]);useScreenReport(phaseI175SharingOutcomes(p.chart));return null}
