import type {ScreenReport} from '../host/screen-state'
import {cihEncounterMetadata} from './cihEncounterMetadata'
import {createStore} from './sessionStore'
import type {EncounterSession,SessionNote} from '../host/encounterArea'
import {DESKTOP_PROVIDER_DEFAULT} from './session'
import {cihDocuments} from './cih-document-session'
/** Source108494873. Fictional original documentation is retained on its own
 * chart; corrections create new local records and never move/delete notes. */
export const CIH_WRONG_NOTE_ENCOUNTER='500010'
export const CIH_WRONG_NOTE_TEXT='Fictional completed follow-up documentation. No clinical findings or treatment decisions supplied.'
export const CIH_WRONG_NOTE_FILE='wrong-chart-document_TRAINING.pdf'
export type CihWrongNoteState={wrongChart:string;correctChart:string;originalAuthor:'original'|'other';canRemoveAttachment:boolean;sessions:Record<string,EncounterSession>;clipboard:string;attachmentLinks:{chart:string;encounter:string;file:string}[];attachmentRemoved:boolean}
const store=createStore<CihWrongNoteState|null>(null)
export const useCihWrongNotes=store.use
export const cihWrongNotesSnapshot=store.get
export function seedCihWrongNotes(wrongChart='900130',correctChart='900131',options:{author?:'original'|'other';canRemoveAttachment?:boolean}={}){
 const author=options.author??'original'
 const initialNote:SessionNote={key:'wrong-original-note',author:author==='original'?DESKTOP_PROVIDER_DEFAULT:'TRAINING ORIGINAL AUTHOR',createdBy:author==='original'?DESKTOP_PROVIDER_DEFAULT:'TRAINING ORIGINAL AUTHOR',created:'2026.09.18 09:00',text:CIH_WRONG_NOTE_TEXT,complete:true,exported:true,lockedByAuthor:true}
 const initial:EncounterSession={saved:[{id:CIH_WRONG_NOTE_ENCOUNTER,date:'2026.09.18',hr:'09',mn:'00',code:'R',mode:'DE',nbr:'1',provider:DESKTOP_PROVIDER_DEFAULT,reason:'FOLLOW-UP — fictional supplied record',loc:'TRAINING CLINIC'}],notes:{[CIH_WRONG_NOTE_ENCOUNTER]:[initialNote]},measureLinks:{},orderLinks:{},reviews:{},attachments:{['encounter:'+CIH_WRONG_NOTE_ENCOUNTER]:1},measureFilter:null,measureRows:[],measureSelected:null,open:[],attachTarget:null,wcbForms:{},alwaysNewNote:false}
 store.set({wrongChart,correctChart,originalAuthor:author,canRemoveAttachment:options.canRemoveAttachment??true,sessions:{[wrongChart]:initial},clipboard:'',attachmentLinks:[{chart:wrongChart,encounter:CIH_WRONG_NOTE_ENCOUNTER,file:CIH_WRONG_NOTE_FILE}],attachmentRemoved:false})
 // The supplied secure fictional copy is available locally before detaching.
 // Its name/identity is opaque; no source PDF bytes or real chart facts ship.
 cihDocuments.set(state=>({...state,files:[{name:CIH_WRONG_NOTE_FILE,folder:'OneDrive',pages:1,owner:'TRAINING',rotation:0,attached:false},...state.files.filter(file=>file.name!==CIH_WRONG_NOTE_FILE)]}))
}
export function cihWrongNoteInitialSession(chart:string){return store.get()?.sessions[chart]}
export function isCihWrongNoteChart(chart:string){const state=store.get();return !!state&&(chart===state.wrongChart||chart===state.correctChart)}
export function recordCihWrongNoteSession(chart:string,session:EncounterSession){store.set(state=>state&&isCihWrongNoteChart(chart)?{...state,sessions:{...state.sessions,[chart]:session}}:state)}
export function copyCihWrongNoteText(text:string){store.set(state=>state?{...state,clipboard:text}:state)}
export function detachCihWrongNoteAttachment(chart:string,encounter:string,file:string){let allowed=false;store.set(state=>{if(!state?.canRemoveAttachment)return state;const existing=state.attachmentLinks.some(link=>link.chart===chart&&link.encounter===encounter&&link.file===file);if(!existing)return state;allowed=true;return {...state,attachmentRemoved:true,attachmentLinks:state.attachmentLinks.filter(link=>!(link.chart===chart&&link.encounter===encounter&&link.file===file))}});return allowed}
export function attachCihWrongNoteFile(chart:string,encounter:string,file:string){store.set(state=>state&&isCihWrongNoteChart(chart)&&file===CIH_WRONG_NOTE_FILE?{...state,attachmentLinks:[...state.attachmentLinks.filter(link=>!(link.chart===chart&&link.encounter===encounter&&link.file===file)),{chart,encounter,file}]}:state)}
export function cihWrongNoteOutcomes():ScreenReport{const state=store.get();if(!state)return{};const original=state.sessions[state.wrongChart]?.notes[CIH_WRONG_NOTE_ENCOUNTER]??[],correct=state.sessions[state.correctChart];return {cihWrongEncounterCancelled:cihEncounterMetadata(state.wrongChart,CIH_WRONG_NOTE_ENCOUNTER)?.str_appt_status==='C',cihWrongOriginalPreserved:original.some(note=>note.key==='wrong-original-note'&&note.text===CIH_WRONG_NOTE_TEXT),cihWrongErrorNoteSaved:original.some(note=>note.key!=='wrong-original-note'&&note.complete&&note.createdBy===DESKTOP_PROVIDER_DEFAULT&&note.text.includes('entered in error')),cihWrongCorrectedNoteSaved:!!correct?.saved.some(encounter=>(correct.notes[encounter.id]??[]).some(note=>note.key!=='wrong-original-note'&&note.complete&&note.text===CIH_WRONG_NOTE_TEXT)),cihWrongAttachmentRemoved:state.attachmentRemoved&&!state.attachmentLinks.some(link=>link.chart===state.wrongChart),cihWrongAttachmentReattached:state.attachmentLinks.some(link=>link.chart===state.correctChart&&link.file===CIH_WRONG_NOTE_FILE)&&!state.attachmentLinks.some(link=>link.chart===state.wrongChart)}}
