import {usePatient} from '../data/patient-context'
import {nhvsuc132Paper,isNhvsuc132Paper,nhvsuc132PaperOutcomes,NHVSUC132_MISSING,NHVSUC132_MISSING_DETAIL} from '../data/cih-nhvsuc132-paper'
import {NHVSUC132_COORD} from '../data/cih-nhvsuc132-contract'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useCihWorkspaceSession} from '../data/cih-workspace-session'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {PBButton,PBBand} from '../pb'
import {useOpenWindow} from './areaWindowRegistry'
export function CihNhvsuc132PaperReporter(){const chart=usePatient().chart;nhvsuc132Paper.use();useWorkspaceStore();useCihWorkspaceSession();useEncounterSession();useScreenReport(nhvsuc132PaperOutcomes(chart));return null}
export function CihNhvsuc132Paper(){const patient=usePatient(),open=useOpenWindow();nhvsuc132Paper.use();if(!isNhvsuc132Paper(patient.chart))return null;return <div style={{padding:8}}><PBBand>NHVSUC original-copy tracking — administrative metadata only</PBBand><p>This supplied neutral PDF contains only actual local parent identities. Product, dose, issued prescription, physical signature and mailing are unprovided.</p><PBButton command="nhvsuc132-missing-original" onClick={()=>open('create-task',{chart:patient.chart,patient:patient.full,linkedTo:'Encounter - record id: 500001',assigneeOptions:[NHVSUC132_COORD],task:NHVSUC132_MISSING,detail:NHVSUC132_MISSING_DETAIL})}>Track missing original on same Encounter</PBButton></div>}
