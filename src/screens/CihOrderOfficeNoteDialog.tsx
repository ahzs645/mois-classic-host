import {programme251TextSnippet} from '../data/cih-programme251-source-snippets'
import {usePatient} from '../data/patient-context'
import { useState } from 'react'
import { PBButton, PBTextArea, usePBInstrumentation } from '../pb'
import { useScreenReport } from '../host/screen-state'
import { MOIS_TODAY } from '../data/patients'
import { CIH_ORDER_WORKFLOW_AUTHOR, type CihOrderOfficeNote } from '../data/cih-order-workflow'
import { ModalWindow } from './dialogKit'

/** CIH18284890 capture70455851: Edit Note caption/group, one note editor,
 * Ok(F2)/Cancel. Date and author are recorded on the parent Office Notes row;
 * the supplied capture does not expose them as editable dialog fields. */
export function CihOrderOfficeNoteDialog({ count, onOk, onClose }: {
  count: number; onOk: (note: CihOrderOfficeNote) => void; onClose: () => void
}) {
  const chart=usePatient().chart
  const [note, setNote] = useState('')
  const host=usePBInstrumentation()
  const commit=()=>onOk({id:`cih-office-note-${count+1}`,date:MOIS_TODAY,author:CIH_ORDER_WORKFLOW_AUTHOR,note})
  useScreenReport({ dialog: 'cih-order-office-note' })
  return <ModalWindow id="cih-order-office-note" title="Edit Note" onClose={onClose} windowStyle={{ width: 664, height: 498 }}>
    <div style={{display:'flex',flexDirection:'column',flex:1,minHeight:0}} onKeyDownCapture={event=>{if(event.key==='F2'){event.preventDefault();event.stopPropagation();if(note.trim()){host?.report('key',{key:'F2',field:'cih-workflow-office-note'});commit()}}}}>
    <fieldset className="pb-fieldset" style={{ margin: '8px 8px 0', padding: '10px 12px 24px', flex: 1, minHeight: 0, display: 'flex' }}>
      <legend className="pb-fieldset__legend" style={{ color: '#000', fontWeight: 700 }}>Edit Note</legend>
      <PBTextArea value={note} onChange={event => setNote(event.target.value)} onKeyDown={event=>{if(event.key==='Tab'||event.key==='Enter'){const text=programme251TextSnippet(chart,'office-note',event.currentTarget.value);if(text!==undefined){event.preventDefault();event.stopPropagation();setNote(text)}}}} data-tutorial-id="host.mois.field.cih-workflow-office-note" style={{ flex: 1, minHeight: 0 }} />
    </fieldset>
    <div className="pb-row" style={{ justifyContent: 'center', padding: 12, gap: 8 }}>
      <PBButton command="cih-workflow-note-ok" disabled={!note.trim()} style={{ width: 82 }} onClick={commit}>Ok (F2)</PBButton>
      <PBButton command="cih-workflow-note-cancel" style={{ width: 75 }} onClick={onClose}>Cancel</PBButton>
    </div>
    </div>
  </ModalWindow>
}
