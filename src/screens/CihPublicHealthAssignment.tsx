import {useState} from 'react'
import {hhmm} from '../data/clock'
import {MOIS_TODAY} from '../data/patients'
import {SESSION_USER} from '../data/session'
import {PBButton,PBCheckbox,PBInput,PBTextArea} from '../pb'
import {ModalWindow} from './dialogKit'
/** Source105252328 attachment110297723: assignment History confirmation. */
export function CihPublicHealthAssignment({target,requested,onConfirm,onClose}:{target:string;requested:boolean;onConfirm:(ack:boolean,reason:string,comment:string,time:string)=>void;onClose:()=>void}){
 const [openedTime]=useState(hhmm)
 const [ack,setAck]=useState(requested),[reason,setReason]=useState(''),[comment,setComment]=useState('')
 return <ModalWindow id="cih-publichealth-assignment" title="History" onClose={onClose} zIndex={100} windowStyle={{width:340,height:252}}>
  <div style={{display:'grid',gridTemplateColumns:'76px 1fr',padding:'18px 16px 8px',gap:4}}>
   <span style={{color:'#777'}}>User Name:</span><span>{SESSION_USER}</span><span style={{color:'#777'}}>Date/Time:</span><span className="pb-row" style={{gap:6}}><PBInput w={74} value={MOIS_TODAY} readOnly/><PBInput w={45} value={openedTime} readOnly/></span>
   <span style={{color:'#777'}}>Assigned To:</span><b>{target}</b>
   <span>Reason:</span><PBInput value={reason} onChange={e=>setReason(e.target.value)} data-tutorial-id="host.mois.field.cih-publichealth-assignment-reason"/>
   <span>Comment:<br/>(optional)</span><PBTextArea value={comment} onChange={e=>setComment(e.target.value)} style={{height:43}} data-tutorial-id="host.mois.field.cih-publichealth-assignment-comment"/>
  </div>
  <div style={{padding:'4px 84px'}}><PBCheckbox label="Add acknowledge to Basket" checked={ack} onChange={setAck} tutorialId="host.mois.field.cih-publichealth-order-ack"/></div>
  <div className="pb-row" style={{justifyContent:'center',padding:10,gap:18}}><PBButton command="cih-publichealth-assignment-continue" onClick={()=>onConfirm(ack,reason,comment,openedTime)}>Continue</PBButton><PBButton command="cih-publichealth-assignment-cancel" onClick={onClose}>Cancel</PBButton></div>
 </ModalWindow>
}
