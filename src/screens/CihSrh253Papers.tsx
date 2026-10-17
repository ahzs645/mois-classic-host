import {useEncounterSession} from '../host/encounterArea'
import {useLayoutEffect,useState} from 'react'
import {usePatient} from '../data/patient-context'
import {srh253,isSrh253,srh253Outcomes,saveSrh253Paper,projectSrh253AttachmentLog} from '../data/cih-srh253-source'
import {SRH253_FILES} from '../data/cih-srh253-contract'
import {useScreenReport} from '../host/screen-state'
import {AttachmentListWindow,useAttachmentLog} from './AttachmentListWindow'
import {AddAttachmentDialog} from './AddAttachmentDialog'
import {MoisViewerWindow} from './MoisViewerWindow'
import {ModalWindow} from './dialogKit'
import {PBButton,PBDataWindow,PBInput} from '../pb'
/** The source gives an episode upload instruction, not a pictured paper manager.
 * This disclosed local wrapper reuses the actual native file chooser/viewer. */
export function CihSrh253Papers({episode,encounter,onClose}:{episode:string;encounter:string;onClose:()=>void}){
 const area=useEncounterSession(),patient=usePatient(),state=srh253.use(),target='service:'+episode,[log,setLog]=useAttachmentLog(target)
 const [uploaded,setUploaded]=useState(''),[attach,setAttach]=useState(false),[list,setList]=useState(false),[file,setFile]=useState(''),[error,setError]=useState('')
 useLayoutEffect(()=>{projectSrh253AttachmentLog(patient.chart,target,log)},[patient.chart,target,log])
 useScreenReport({...srh253Outcomes(patient.chart),cihSrh253PaperWindowOpen:isSrh253(patient.chart),cihSrh253ActualEpisode:episode,cihSrh253PaperViewerOpen:!!file})
 if(!isSrh253(patient.chart))return null
 const records=state.uploads.filter(row=>row.chart===patient.chart&&row.episode===episode&&log.some(r=>r.file===row.file))
 return <>
  <ModalWindow id="cih-srh253-papers" title="Service Episode — supplied SRH papers" onClose={onClose} windowStyle={{width:850,height:540}}>
   <div style={{padding:12,display:'flex',flexDirection:'column',gap:10,height:'100%'}}>
    <p>Sexual and Reproductive Health — actual episode {episode}; actual Encounter {encounter}</p>
    <p>Source103449056 v11: PAGE UNDER DEVELOPMENT / Yellow In Progress. These provided files contain neutral administrative placeholders. The page does not export clinical questions or answers; no assessment, examination or completed clinical form is reconstructed.</p>
    <label>Supplied documentary upload timestamp<PBInput w={200} value={uploaded} onChange={e=>setUploaded(e.target.value)} data-tutorial-id="host.mois.field.cih-srh253-uploaded"/></label>
    <PBButton command="cih-srh253-attach-file" onClick={()=>{if(!/^2026\.09\.(18|19) (?:[01]\d|2[0-3]):[0-5]\d$/.test(uploaded)){setError('Enter the supplied valid documentary timestamp first.');return}setError('');setAttach(true)}}>Attach File(s)</PBButton>
    {error&&<p role="alert">{error}</p>}
    <PBDataWindow rows={records} columns={[{key:'side',header:'Side',width:100},{key:'file',header:'Actual supplied file',width:330},{key:'uploaded',header:'Documented upload',width:160}]} rowTutorialId={row=>'host.mois.row.cih-srh253-paper-'+row.side}/>
    <div style={{display:'flex',gap:10}}>{(['admission','front','back'] as const).map((side,i)=><PBButton key={side} command={'cih-srh253-open-'+side} disabled={!records.some(row=>row.file===SRH253_FILES[i])} onClick={()=>setFile(SRH253_FILES[i])}>Open {side}</PBButton>)}<PBButton command="cih-srh253-attachment-list" onClick={()=>setList(true)}>Document / Attachment List</PBButton><PBButton command="cih-srh253-papers-close" onClick={onClose}>Close</PBButton></div>
   </div>
  </ModalWindow>
  {attach&&<AddAttachmentDialog target={target} onClose={()=>setAttach(false)} onFilesAttached={files=>{for(const chosen of files)if(!saveSrh253Paper(patient.chart,episode,encounter,chosen.file,uploaded))setError('The actual saved episode, supplied paper file and documentary timestamp must match.')}} onOk={()=>setAttach(false)}/>}
  {list&&<AttachmentListWindow target={target} exported={0} onClose={()=>setList(false)} onAddAttachment={()=>{setList(false);setAttach(true)}} onOpenFile={chosen=>{if(!records.some(r=>r.file===chosen))return false;setFile(chosen);return true}} onSourceFileRemovals={removed=>{setLog(rows=>rows.filter(r=>!removed.includes(r.file)));area.update(s=>({...s,attachments:{...s.attachments,[target]:Math.max(0,(s.attachments[target]??0)-removed.length)}}))}}/>}
  {file&&<MoisViewerWindow form="Supplied neutral SRH administrative paper" fileName={file} onClose={()=>setFile('')}/>}
 </>
}
