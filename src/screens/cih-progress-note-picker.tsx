import { useState } from 'react'
import type { SessionNote } from '../host/encounterArea'
import { useScreenReport } from '../host/screen-state'
import { PBButton,PBDataWindow } from '../pb'
import { ModalWindow } from './dialogKit'

/** Source70454056: both notes from this encounter are offered, never another chart-wide newest note. */
export function CihProgressNotePicker({notes,onPick,onClose}:{notes:SessionNote[];onPick:(note:SessionNote)=>void;onClose:()=>void}){
 const [selected,setSelected]=useState(0)
 useScreenReport({progressNoteChoices:notes.length,progressNoteChoice:selected+1})
 return <ModalWindow id="cih-progress-note-picker" title="Select Progress Note" onClose={onClose} zIndex={108} windowStyle={{width:820,height:390,maxWidth:'100%'}}><div style={{padding:8,display:'flex',flex:1,minHeight:0}}><PBDataWindow rows={notes.map((note,index)=>({number:index+1,date:note.created,author:note.author,note:note.text}))} current={selected} onCurrentChange={setSelected} rowTutorialId={(_,index)=>`host.mois.row.cih-progress-note-${index+1}`} columns={[{key:'number',header:'Note',width:45},{key:'date',header:'Created',width:130},{key:'author',header:'Author',width:150},{key:'note',header:'Progress Note'}]}/></div><div className="pb-row" style={{justifyContent:'center',gap:10,padding:8}}><PBButton command="cih-progress-note-ok" disabled={!notes[selected]} onClick={()=>{if(notes[selected])onPick(notes[selected]!);onClose()}}>Ok</PBButton><PBButton command="cih-progress-note-cancel" onClick={onClose}>Cancel</PBButton></div></ModalWindow>
}
