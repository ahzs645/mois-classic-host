import {usePatientSaved} from '../data/patient-edits'
import {useEffect} from 'react'
import {usePatient} from '../data/patient-context'
import {admin110,isAdmin110,admin110ProvidedLetter,admin110Outcomes,markAdmin110Document,markAdmin110Email} from '../data/cih-admin110-source'
import * as C from '../data/cih-admin110-contract'
import {useAttachedLetters} from '../data/letterDocs'
import {setLetterFlow,useLetterFlow} from '../data/letterFlow'
import {useCihOrderSession} from '../data/cih-order-records'
import {useCihDocumentAttachments} from '../data/cih-document-attachments'
import {useCihDocuments} from '../data/cih-document-session'
import {useCihWorkspaceSession} from '../data/cih-workspace-session'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useScreenReport} from '../host/screen-state'
import {PBBand,PBDataWindow} from '../pb'
import {registerAreaWindow,useOpenWindow,type AreaWindowProps} from './areaWindowRegistry'
import {LetterWriterWindow} from './LetterWriterWindow'
export function CihAdmin110Reporter(){const patient=usePatient(),s=admin110.use(),[letters,setLetters]=useAttachedLetters();usePatientSaved(patient.chart);useCihOrderSession();useCihDocumentAttachments();useCihDocuments();useCihWorkspaceSession();useWorkspaceStore();useEffect(()=>{if(isAdmin110(patient.chart)&&s.kind==='fax'&&!letters.some(l=>l.id===C.ADMIN110_DOC))setLetters(all=>[admin110ProvidedLetter(),...all])},[patient.chart,s.kind,letters]);useScreenReport(admin110Outcomes(patient.chart,letters,patient.emailHome??'',patient));return null}
export function CihAdmin110EmailMarker(){const patient=usePatient();useEffect(()=>markAdmin110Email(patient.chart),[patient.chart]);return null}
export function CihAdmin110Documents(){const chart=usePatient().chart,[letters]=useAttachedLetters(),open=useOpenWindow();const rows=isAdmin110(chart)?letters.filter(l=>l.chart===chart):[];const show=(id:string)=>{const record=rows.find(l=>l.id===id);if(!record||!markAdmin110Document(chart,record))return;setLetterFlow({doc:'consult',template:record.template,orderId:null,letterId:record.id,author:record.author,recipient:record.recipient??'',distributed:false,selected:{},recordSelections:{}});open('cih-admin110-writer')};return <div style={{display:'flex',flexDirection:'column',height:'100%'}}><PBBand>Documents</PBBand><PBDataWindow rows={rows} current={0} rowTutorialId={r=>'host.mois.row.admin110-document-'+r.id} columns={[{key:'date',header:'Date',width:110},{key:'template',header:'Description',width:400},{key:'status',header:'Status',width:130},{key:'id',header:'📎',width:35,render:r=><span data-tutorial-id={'host.mois.row.admin110-paperclip-'+r.id} style={{display:'block',textAlign:'center'}} onDoubleClick={()=>show(r.id)}>1</span>}]} onActivate={r=>show(r.id)}/><p style={{padding:8}}>Provided neutral local document. Its approved clinical body is unprovided. Print remains local; actual fax transmission is external.</p></div>}
function Admin110Writer({close}:AreaWindowProps){const chart=usePatient().chart,[letters]=useAttachedLetters(),flow=useLetterFlow();const letter=letters.find(l=>l.id===flow.letterId&&l.chart===chart);if(!isAdmin110(chart)||!letter)return null;return <LetterWriterWindow documentType="consult" suppressDefaultBody initialTextBlocks={letter.sourceTextBlocks} supplementalTextBlocks={letter.sourceTextBlocks} onClose={close}/>}
registerAreaWindow('cih-admin110-writer',Admin110Writer)
