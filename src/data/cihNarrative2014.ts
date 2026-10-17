import type {ScreenReport} from '../host/screen-state'
import {createStore} from './sessionStore'
import type {EncounterSession,SessionNote} from '../host/encounterArea'
import {DESKTOP_PROVIDER_DEFAULT} from './session'
import {MOIS_TODAY} from './patients'
/** CIH18284878 January2014 MOIS2.14.14 edition only. The newer wrong-chart
 * standard retains originals; this distinct historical correction/delete
 * rule is never projected onto that newer workflow. */
export const CIH_NARRATIVE_2014_ENCOUNTER='500020'
export const CIH_NARRATIVE_2014_TEXT='Fictional supplied direct client contact documentation. No diagnostic findings, treatment or immunization recommendation supplied.'
export type CihNarrative2014Profile={chart:string;created:string;author:'self'|'other';original?:SessionNote;sessions:Record<string,EncounterSession>}
const store=createStore<CihNarrative2014Profile|null>(null)
export const useCihNarrative2014=store.use
export const cihNarrative2014Snapshot=store.get
export function seedCihNarrative2014(chart='900143',options:{created?:string;author?:'self'|'other';existing?:boolean}={}){
 const created=options.created??MOIS_TODAY,author=options.author??'self'
 const original:SessionNote={key:'narrative2014-original',author:author==='self'?DESKTOP_PROVIDER_DEFAULT:'TRAINING OTHER AUTHOR',createdBy:author==='self'?DESKTOP_PROVIDER_DEFAULT:'TRAINING OTHER AUTHOR',created:created+' 09:00',text:CIH_NARRATIVE_2014_TEXT,complete:true,exported:true,lockedByAuthor:true}
 const session:EncounterSession={saved:options.existing?[{id:CIH_NARRATIVE_2014_ENCOUNTER,date:created,hr:'09',mn:'00',code:'R',mode:'',nbr:'1',provider:original.createdBy,reason:'SUPPLIED DIRECT CONTACT DOCUMENTATION',loc:''}]:[],notes:options.existing?{[CIH_NARRATIVE_2014_ENCOUNTER]:[original]}:{},measureLinks:{},orderLinks:{},reviews:{},attachments:{},measureFilter:null,measureRows:[],measureSelected:null,open:[],attachTarget:null,wcbForms:{},alwaysNewNote:false}
 store.set({chart,created,author,...(options.existing?{original}:{}),sessions:{[chart]:session}})
}
export function cihNarrative2014InitialSession(chart:string){const profile=store.get();return profile?.chart===chart?profile.sessions[chart]:undefined}
export function recordCihNarrative2014Session(chart:string,session:EncounterSession){store.set(profile=>profile?.chart===chart?{...profile,sessions:{...profile.sessions,[chart]:session}}:profile)}
export function narrative2014AgeDays(note:SessionNote,today=MOIS_TODAY){const parsed=Date.parse(note.created.slice(0,10).replaceAll('.','-').replaceAll('/','-')+'T00:00:00Z'),now=Date.parse(today.replaceAll('.','-').replaceAll('/','-')+'T00:00:00Z');return Number.isFinite(parsed)&&Number.isFinite(now)?Math.floor((now-parsed)/86400000):Infinity}
export function canEditNarrative2014(note:SessionNote,actor=DESKTOP_PROVIDER_DEFAULT,today=MOIS_TODAY){const days=narrative2014AgeDays(note,today);return note.createdBy===actor&&days>=0&&days<=7}
export function cihNarrative2014Outcomes(chart:string,encounter?:string,note?:SessionNote):ScreenReport{const profile=store.get();if(profile?.chart!==chart)return{};const session=profile.sessions[chart],all=Object.values(session?.notes??{}).flat(),original=profile.original,shown=note??(encounter?session?.notes[encounter]?.at(-1):undefined);return {cihNarrative2014Active:true,cihNarrative2014Saved:all.some(value=>value.complete&&value.createdBy===DESKTOP_PROVIDER_DEFAULT),cihNarrative2014Editable:!!shown&&canEditNarrative2014(shown),cihNarrative2014AgeDays:shown&&Number.isFinite(narrative2014AgeDays(shown))?narrative2014AgeDays(shown):null,cihNarrative2014OriginalPreserved:!!original&&all.some(value=>value.key===original.key&&value.text===original.text),cihNarrative2014Corrected:!!original&&all.some(value=>value.key===original.key&&value.text!==original.text&&!!value.modified),cihNarrative2014Deleted:!!original&&!all.some(value=>value.key===original.key),cihNarrative2014OtherLocked:!!shown&&shown.createdBy!==DESKTOP_PROVIDER_DEFAULT&&!canEditNarrative2014(shown)}}
