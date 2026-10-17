import {useState} from 'react'
import type {ChartPatient} from '../data/patient-context'
import type {AttachedLetter} from '../data/letterDocs'
import {e2e267,e2e267Candidates,e2e267SetFilter,e2e267SelectRecipient,e2e267Recipient,e2e267DefaultMethod,e2e267Attach,e2e267Snapshot,isE2e267} from '../data/cih-e2e267-source'
import {useSessionDocDistributions,useAttachedLetters} from '../data/letterDocs'
import {usePatient} from '../data/patient-context'
import {useCihOrderSession} from '../data/cih-order-records'
import {cihReportMove} from '../data/cih-report-move'
import {useCihDocumentAttachments} from '../data/cih-document-attachments'
import {setLetterFlow} from '../data/letterFlow'
import {useScreenReport} from '../host/screen-state'
import {PBButton,PBCheckbox,PBDataWindow} from '../pb'
import {WorkspaceDialogFrame} from './WorkspaceDialogFrame'
import {DialogFooter} from './formKit'
import {AddAttachmentDialog} from './AddAttachmentDialog'
export function CihE2e267Reporter(){const patient=usePatient(),[letters]=useAttachedLetters(),[distributions]=useSessionDocDistributions();e2e267.use();useCihOrderSession();cihReportMove.use();useCihDocumentAttachments();useScreenReport(e2e267Snapshot(patient,letters,distributions));return null}
export function CihE2e267DistributionTools({patient,letters,letterId,onRecipient}:{patient:ChartPatient;letters:AttachedLetter[];letterId:string|null;onRecipient:(name:string,reference:string,method:string)=>void}){
 const source=e2e267.use(),[lookup,setLookup]=useState(false),[attach,setAttach]=useState(false),[current,setCurrent]=useState(0),[error,setError]=useState('');
 if(!isE2e267(patient.chart))return null;
 const rows=e2e267Candidates();
 const choose=()=>{const row=rows[current];if(!row||!e2e267SelectRecipient(row.key))return;const actual=e2e267Recipient();setLetterFlow({recipient:actual.name});onRecipient(actual.name,actual.referenceId,e2e267DefaultMethod());setLookup(false)};
 return <>
  <div className="pb-row" style={{padding:'5px 8px',gap:8}}>
   <PBButton command="e2e267-recipient-lookup" onClick={()=>{setCurrent(0);setLookup(true)}}>Recipient…</PBButton>
   <PBButton command="e2e267-attachments" disabled={!letterId} onClick={()=>{setError('');setAttach(true)}}>Attachments…</PBButton>
   <span>Local saved-document queue; recipient download/receipt is unverified.</span>
  </div>
  {error&&<div role="alert" style={{padding:6}}>{error}</div>}
  {lookup&&<WorkspaceDialogFrame id="e2e267-recipient-lookup" title="Universal Search — Recipient" width={760} height={380} zIndex={130} onClose={()=>setLookup(false)}>
   <div className="pb-row" style={{padding:8,gap:16}}>
    <PBCheckbox checked={source.providerFilter} tutorialId="host.mois.field.e2e267-provider-filter" label="CDX provider group" onChange={value=>{e2e267SetFilter('providerFilter',value);setCurrent(0)}}/>
    <PBCheckbox checked={source.locationFilter} tutorialId="host.mois.field.e2e267-location-filter" label="CDX location list" onChange={value=>{e2e267SetFilter('locationFilter',value);setCurrent(0)}}/>
   </div>
   <div style={{display:'flex',flex:1,minHeight:0}}><PBDataWindow rows={rows} current={current} onCurrentChange={setCurrent} rowTutorialId={row=>'host.mois.row.e2e267-recipient-'+row.key} columns={[{key:'name',header:'Recipient',width:250},{key:'referenceId',header:'Reference ID',width:155},{key:'providerGroup',header:'Provider Group',width:160},{key:'location',header:'Location'}]}/></div>
   <DialogFooter><PBButton command="e2e267-recipient-select" disabled={!rows[current]} onClick={choose}>OK</PBButton><PBButton command="e2e267-recipient-cancel" onClick={()=>setLookup(false)}>Cancel</PBButton></DialogFooter>
  </WorkspaceDialogFrame>}
  {attach&&letterId&&<AddAttachmentDialog zIndex={130} target={patient.chart+':documents:'+letterId} fileLocation="Temp" onClose={()=>setAttach(false)} onOk={()=>setAttach(false)} onFilesAttached={(files,move)=>{if(files.length!==1||!e2e267Attach(patient,letterId,letters,files[0]!.file,move))setError('The local queue requires a supported provided PDF/JPG/PNG file with actual bytes no greater than 2 MB. No document was queued.')}}/>}
 </>
}
