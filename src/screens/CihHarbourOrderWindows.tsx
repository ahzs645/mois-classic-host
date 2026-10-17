import {isHarbourFax} from '../data/cih-harbour-fax-source'
import {useEffect} from 'react'
import {usePatient} from '../data/patient-context'
import {useChartAttachment} from '../data/charts/attachments'
import {cihOrders,useCihOrderSession} from '../data/cih-order-records'
import {documentAttachmentBinding,documentAttachmentKey} from '../data/cih-document-attachments'
import {isHarbourOrder,harbourOrder,harbourOrderSnapshot,harbourOrderPaperUrl,markHarbourOrderPaper} from '../data/cih-harbour-order-source'
import {HARBOUR_ORDER_ID,HARBOUR_ORDER_FILE} from '../data/cih-harbour-order-contract'
import {useCihOrderWorkflowChildren} from '../data/cih-order-workflow'
import {useScreenReport} from '../host/screen-state'
import {AttachmentListWindow} from './AttachmentListWindow'
import {MoisViewerWindow} from './MoisViewerWindow'
import {registerAreaWindow,useOpenWindow,type AreaWindowProps} from './areaWindowRegistry'
export function CihHarbourOrderReporter(){harbourOrder.use();useCihOrderSession();useCihOrderWorkflowChildren();useScreenReport(harbourOrderSnapshot());return null}
function HarbourAttachments({close}:AreaWindowProps){const chart=usePatient().chart,open=useOpenWindow(),record=cihOrders(null,chart).find(r=>r.id_order===HARBOUR_ORDER_ID);if(!isHarbourOrder(chart)||!record)return null;const binding=documentAttachmentBinding(chart,record,undefined,'orders');return <AttachmentListWindow target={documentAttachmentKey(chart,record,'orders')} exported={0} boundFile={{file:binding.file,note:'Previously supplied neutral Harbour referral, no clinical findings or service code.'}} onClose={close} onAddAttachment={()=>{}} onOpenFile={file=>{if(file!==HARBOUR_ORDER_FILE)return false;close();open(isHarbourFax(chart)?'cih-harbour-fax-paper':'cih-harbour-referral-pdf',{file});return true}}/>}
function HarbourPdf({close}:AreaWindowProps){const chart=usePatient().chart,paper=useChartAttachment(chart,HARBOUR_ORDER_FILE);useEffect(()=>{if(isHarbourOrder(chart)&&paper.status==='ready'&&paper.attachment.kind==='pdf')markHarbourOrderPaper(chart,HARBOUR_ORDER_FILE,paper.attachment.url)},[chart,paper.status]);useScreenReport(harbourOrderSnapshot());return <MoisViewerWindow form="Previously supplied neutral Harbour referral" embedded={false} fileName={HARBOUR_ORDER_FILE} onClose={close}/>}
registerAreaWindow('cih-harbour-referral-attachments',HarbourAttachments)
registerAreaWindow('cih-harbour-referral-pdf',HarbourPdf)
