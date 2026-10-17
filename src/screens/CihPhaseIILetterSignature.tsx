import {useState} from 'react'
import {PHASEII_LETTER_TEMPLATE,phaseIILetterRecordKey,phaseIILetterAgeLocked} from '../data/cih-phaseii-letter-source'
import {isPhaseIICompositions} from '../data/cih-phaseii-compositions'
import {MOIS_TODAY} from '../data/patients'
import type {AttachedLetter} from '../data/letterDocs'
import {useScreenReport} from '../host/screen-state'
import {RecordHistoryDialog,useRecordSignature} from './ChartBasicsWindows'
import {PBButton} from '../pb'
/** The source blue Signed/Unsigned hyperlink reads actual shared signature
 * history. Merely viewing or opening it never adds an event. */
export function CihPhaseIILetterSignature({letter}:{letter:AttachedLetter}){const [open,setOpen]=useState(false),key=phaseIILetterRecordKey(letter.chart,letter.id),signed=useRecordSignature(key,undefined),source=isPhaseIICompositions(letter.chart)&&letter.template===PHASEII_LETTER_TEMPLATE,aged=phaseIILetterAgeLocked(letter.chart,letter,MOIS_TODAY);useScreenReport(source?{cihPhaseIILetterCurrentlySigned:signed,cihPhaseIILetterAgeReadOnly:aged}:{});if(!source)return null;return <><PBButton bare command='phaseii-letter-record-history' disabled={aged} onClick={()=>setOpen(true)}><span className='pb-link'>{signed?'Signed':'Unsigned'}</span></PBButton>{aged&&<span>Read Only — create a new letter if changes are required.</span>}{open&&<RecordHistoryDialog recordKey={key} signed={signed} onClose={()=>setOpen(false)}/>}</>}
