import {PBButton,PBRadio} from '../pb'
import {ModalWindow} from './dialogKit'

export type CihAppointmentChangedChoice='double'|'overwrite'|'cancel'
export type CihAppointmentChangedRecord={date:string;time:string;chart:string;first:string;last:string;changedBy?:string;changedAt?:string}
/** Captured83264009/83263713 fields; every displayed identity comes from the actual occupied row. */
export function CihAppointmentChangedWarning({record,choice,onChoice,onContinue,onClose,tutorialPrefix,dialogId,continueCommand,allowDouble=false,allowOverwrite=false}:{
 record:CihAppointmentChangedRecord;choice:CihAppointmentChangedChoice;onChoice:(choice:CihAppointmentChangedChoice)=>void;onContinue:(choice:CihAppointmentChangedChoice)=>void;onClose:()=>void;tutorialPrefix:string;dialogId?:string;continueCommand?:string;allowDouble?:boolean;allowOverwrite?:boolean
}){
 const allowed=choice==='cancel'||choice==='double'&&allowDouble||choice==='overwrite'&&allowOverwrite
 return <ModalWindow id={dialogId??tutorialPrefix} title="Warning: Appointment Changed" icon={<span aria-hidden="true" style={{color:'#a57a00',fontSize:14}}>⚠</span>} onClose={onClose} windowStyle={{width:550,height:380}}>
  <div style={{padding:'16px 18px 10px',fontFamily:'Tahoma, Arial, sans-serif',fontSize:11,display:'flex',flexDirection:'column',flex:1}}>
   <p style={{margin:'0 0 8px'}}>The following patient is currently booked for the selected time slot:</p>
   <fieldset style={{margin:0,padding:'9px 9px 12px',border:'1px solid #aaa',borderLeft:0,borderRight:0}}><legend style={{padding:0}}>Appointment Date / Time and Patient</legend>
    <dl style={{display:'grid',gridTemplateColumns:'80px 1fr',rowGap:8,margin:'0 0 12px 2px'}}><dt>Appt:</dt><dd style={{margin:0}}>{record.date} {record.time}</dd><dt>Chart Num.:</dt><dd style={{margin:0}}>{record.chart}</dd><dt>First Name:</dt><dd style={{margin:0}}>{record.first}</dd><dt>Last Name:</dt><dd style={{margin:0}}>{record.last}</dd></dl>
    <p style={{margin:'0 0 8px'}}>Appointment last changed:</p><dl style={{display:'grid',gridTemplateColumns:'72px 1fr',rowGap:5,margin:'0 0 0 12px'}}><dt>User Name:</dt><dd style={{margin:0}}>{record.changedBy??''}</dd><dt>Date / Time:</dt><dd style={{margin:0}}>{record.changedAt??''}</dd></dl>
   </fieldset>
   <p style={{margin:'12px 0 8px'}}>What would you like to do?</p><div style={{display:'flex',flexDirection:'column',gap:5}}>
    <PBRadio name={tutorialPrefix+'-choice'} label="Create a new appointment at the same time (double-book)" checked={choice==='double'} disabled={!allowDouble} tutorialId={'host.mois.field.'+tutorialPrefix+'-choice-double'} onChange={()=>onChoice('double')}/>
    <PBRadio name={tutorialPrefix+'-choice'} label="Overwrite current appointment with my appointment" checked={choice==='overwrite'} disabled={!allowOverwrite} tutorialId={'host.mois.field.'+tutorialPrefix+'-choice-overwrite'} onChange={()=>onChoice('overwrite')}/>
    <PBRadio name={tutorialPrefix+'-choice'} label="Cancel my appointment" checked={choice==='cancel'} tutorialId={'host.mois.field.'+tutorialPrefix+'-choice-cancel'} onChange={()=>onChoice('cancel')}/>
   </div><div style={{display:'flex',justifyContent:'center',marginTop:'auto'}}><PBButton command={continueCommand??tutorialPrefix+'-continue'} disabled={!allowed} onClick={()=>onContinue(choice)} style={{width:120}}>Continue</PBButton></div>
  </div>
 </ModalWindow>
}
