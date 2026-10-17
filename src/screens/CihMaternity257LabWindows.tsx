import {useEffect} from 'react'
import {usePatient} from '../data/patient-context'
import {useChartAttachment} from '../data/charts/attachments'
import {cihOrders} from '../data/cih-order-records'
import {documentAttachmentBinding,documentAttachmentKey} from '../data/cih-document-attachments'
import {MATERNITY257_LAB_ORDER,maternity257LabProfile,maternity257LabFile,maternity257LabUrl,maternity257LabWitness,maternity257LabSnapshot,isMaternity257Lab} from '../data/cih-maternity257-lab'
import {useScreenReport} from '../host/screen-state'
import {AttachmentListWindow} from './AttachmentListWindow'
import {MoisViewerWindow} from './MoisViewerWindow'
import {registerAreaWindow,useOpenWindow,type AreaWindowProps} from './areaWindowRegistry'
function MaternityLabAttachments({close}:AreaWindowProps){const chart=usePatient().chart,open=useOpenWindow(),profile=maternity257LabProfile(chart),record=cihOrders(null,chart).find(r=>r.id_order===MATERNITY257_LAB_ORDER);if(!profile||!record||!isMaternity257Lab(chart,record.id_order))return null;const binding=documentAttachmentBinding(chart,record,undefined,'orders');return <AttachmentListWindow target={documentAttachmentKey(chart,record,'orders')} exported={0} boundFile={{file:binding.file,note:'Previously provided fictional laboratory header; clinical test selections and approved form body are not supplied.'}} onClose={close} onAddAttachment={()=>{}} onOpenFile={file=>{if(file!==maternity257LabFile(profile.key))return false;close();open('cih-maternity257-lab-pdf',{file});return true}}/>}
function MaternityLabPdf({close}:AreaWindowProps){const chart=usePatient().chart,profile=maternity257LabProfile(chart),site=profile?.key,file=site?maternity257LabFile(site):'',paper=useChartAttachment(chart,file);useEffect(()=>{if(isMaternity257Lab(chart)&&file&&site&&paper.status==='ready'&&paper.attachment.kind==='pdf'&&paper.attachment.url===maternity257LabUrl(site))maternity257LabWitness.set(s=>({...s,[chart]:file}))},[chart,file,site,paper.status]);useScreenReport(maternity257LabSnapshot(chart));return <MoisViewerWindow form="Previously provided fictional laboratory header" embedded={false} fileName={file} onClose={close}/>}
registerAreaWindow('cih-maternity257-lab-attachments',MaternityLabAttachments)
registerAreaWindow('cih-maternity257-lab-pdf',MaternityLabPdf)
