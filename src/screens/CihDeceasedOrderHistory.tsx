import {useState} from 'react'
import {PBButton,PBInput,PBTextArea,PBSelect} from '../pb'
import {ModalWindow} from './dialogKit'
import {useScreenReport} from '../host/screen-state'
import {SESSION_USER} from '../data/session'
import {MOIS_TODAY} from '../data/patients'
export function CihDeceasedOrderHistory({status,onClose,onConfirm}:{status:string;onClose:()=>void;onConfirm:(reason:string,note:string)=>void}){
 const [reason,setReason]=useState(''),[note,setNote]=useState('')
 useScreenReport({dialog:'census-deceased-order-history'})
 return <ModalWindow id="census-deceased-order-history" title="History" onClose={onClose} zIndex={100} windowStyle={{width:360,height:242}}><div className="pb-form" style={{padding:14,gridTemplateColumns:'90px 1fr'}}><span>User Name:</span><span>{SESSION_USER}</span><span>Date/Time:</span><span>{MOIS_TODAY} — local training time</span><span>Status:</span><PBInput value={status} readOnly/><span>Reason:</span><PBSelect options={['','DECEASED']} value={reason} onChange={e=>setReason(e.target.value)} data-tutorial-id="host.mois.field.census-deceased-order-reason"/><span>Comment:<br/>(optional)</span><PBTextArea value={note} onChange={e=>setNote(e.target.value)} rows={3} data-tutorial-id="host.mois.field.census-deceased-order-comment"/></div><div className="pb-row" style={{justifyContent:'center',gap:16}}><PBButton command="census-deceased-order-continue" disabled={reason!=='DECEASED'} onClick={()=>onConfirm(reason,note)}>Continue</PBButton><PBButton command="census-deceased-order-cancel" onClick={onClose}>Cancel</PBButton></div></ModalWindow>
}
