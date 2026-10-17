import {schedulerStore} from './schedulerStore';
import {createStore} from './sessionStore'
import type {EncounterSession} from '../host/encounterArea'
import {cihEncounterMetadata,saveCihEncounterMetadata} from './cihEncounterMetadata'
const sessions=createStore<Record<string,EncounterSession>>({})
export function seedCensusEncounter(chart:string,kind:'contact'|'death'|'source',sourceReason='SUPPLIED MHSU ADMINISTRATIVE DOCUMENTATION'){
 if(kind==='source'&&chart==='900163')schedulerStore.bookMany([{provider:'TECHNICAL SUPPORT',offset:38,draft:{hr:'18',mn:'30',slots:'6',chart,first:'MHSU SOURCE',last:'TRAINING',code:'O',reason:'MHSU INTAKE — SUPPLIED ADMINISTRATIVE DOCUMENTATION',loc:'TRAINING CLINIC',enc:'500001'}}],'supplied-existing-appointment')
 const id=kind==='source'?'500001':kind==='death'?'500010':'500005'
 const session:EncounterSession={saved:[{id,date:kind==='source'?'2026.09.18':kind==='death'?'2026.10.01':'2026.09.10',hr:kind==='death'?'10':'09',mn:'00',code:'',mode:'',nbr:'1',provider:'',reason:kind==='source'?sourceReason:kind==='death'?'Supplied future appointment':'Supplied existing administrative contact record',loc:''}],notes:{},measureLinks:{},orderLinks:{},reviews:{},attachments:{},measureFilter:null,measureRows:[],measureSelected:null,open:[],attachTarget:null,wcbForms:{},alwaysNewNote:false}
 sessions.set(s=>({...s,[chart]:session}))
 if(kind==='death')saveCihEncounterMetadata(chart,id,{str_appt_status:'B'})
}
export const censusInitialEncounterSession=(chart:string)=>sessions.get()[chart]??null
export function recordCensusEncounterSession(chart:string,session:EncounterSession){if(sessions.get()[chart])sessions.set(s=>({...s,[chart]:session}))}
export function censusAppointmentOutcomes(chart:string):Record<string,boolean|number>{if(chart!=='900157')return{};return{censusDeceasedAppointmentCancelled:cihEncounterMetadata(chart,'500010')?.str_appt_status==='C',censusDeceasedAppointmentRetained:!!sessions.get()[chart]?.saved.some(r=>r.id==='500010'&&r.date==='2026.10.01')}}
