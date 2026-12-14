import {useEffect} from 'react'
import {usePatient} from '../data/patient-context'
import {useChartAttachment} from '../data/charts/attachments'
import {cihOrders} from '../data/cih-order-records'
import {documentAttachmentBinding,documentAttachmentKey} from '../data/cih-document-attachments'
import {PROGRAMME_NGC_LAB_ORDER,PROGRAMME_NGC_LAB_FILE,PROGRAMME_NGC_LAB_HEADER} from '../data/cih-programme-lab-contract'
import {programmeLabPaperWitness,cihProgrammeLabSnapshot} from '../data/cih-programme-lab'
import {useScreenReport} from '../host/screen-state'
import {AttachmentListWindow} from './AttachmentListWindow'
import {MoisViewerWindow} from './MoisViewerWindow'
import {registerAreaWindow,useOpenWindow,type AreaWindowProps} from './areaWindowRegistry'
function ProgrammeLabAttachments({close}:AreaWindowProps){const chart=usePatient().chart,open=useOpenWindow(),record=cihOrders(null,chart).find(r=>r.id_order===PROGRAMME_NGC_LAB_ORDER);if(!record)return null;const binding=documentAttachmentBinding(chart,record,undefined,'orders');return <AttachmentListWindow target={documentAttachmentKey(chart,record,'orders')} exported={0} boundFile={{file:binding.file,note:'Previously provided fictional laboratory header; no clinical test selections or approved form body.'}} onClose={close} onAddAttachment={()=>{}} onOpenFile={file=>{if(file!==PROGRAMME_NGC_LAB_FILE)return false;// Replacing the attachment list must not report a learner closing the viewer.
  open('cih-programme-lab-pdf',{file})
  return true}}/>}
function ProgrammeLabPdf({close}:AreaWindowProps){const chart=usePatient().chart,paper=useChartAttachment(chart,PROGRAMME_NGC_LAB_FILE);useEffect(()=>{if(paper.status==='ready'&&paper.attachment.kind==='pdf')programmeLabPaperWitness.set(s=>({...s,[chart]:true}))},[chart,paper.status]);useScreenReport(cihProgrammeLabSnapshot(chart));return <MoisViewerWindow form="Previously provided fictional laboratory header" embedded={false} fileName={PROGRAMME_NGC_LAB_FILE}
  pdfFallback={<pre style={{whiteSpace:'pre-wrap',padding:20}}>{PROGRAMME_NGC_LAB_HEADER}</pre>}
  onClose={close}/>}
registerAreaWindow('cih-programme-lab-attachments',ProgrammeLabAttachments)
registerAreaWindow('cih-programme-lab-pdf',ProgrammeLabPdf)
