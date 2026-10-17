import {useState} from 'react'
import {usePatient} from '../data/patient-context'
import {localMeasureRecord} from '../data/cih-moved-measures'
import {documentAttachmentBinding} from '../data/cih-document-attachments'
import {MoisViewerWindow} from './MoisViewerWindow'
import {DocumentAttachmentFrame,AttachmentToolbar} from './AttachmentListWindow'
import {PBDataWindow} from '../pb'
export function CihRncResultAttachments({close}:{close:()=>void}){const p=usePatient(),row=localMeasureRecord(p.chart,'source-sti-result-1'),file=row?documentAttachmentBinding(p.chart,row,undefined,'measures').file:null,[view,setView]=useState(false);if(view&&file)return <MoisViewerWindow form="Supplied fictional RN(C) result report" fileName={file} onClose={()=>setView(false)}/>;return <DocumentAttachmentFrame id="basket-attachments" onClose={close} controls windowStyle={{width:1000,height:700}} toolbar={<AttachmentToolbar prefix="attach-" height={30} on={{'open-attachment':()=>{if(file)setView(true)},close}}/>}><PBDataWindow rows={row&&file?[{date:'2026.09.18',type:'REPORT',note:row.str_description??'',file}]:[]} rowTutorialId={()=>'host.mois.row.rnc-result-attachment'} columns={[{key:'date',header:'Date',width:120},{key:'type',header:'Doc Type',width:140},{key:'note',header:'Note'},{key:'file',header:'File Name'}]} onActivate={()=>{if(file)setView(true)}}/></DocumentAttachmentFrame>}
