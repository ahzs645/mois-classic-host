import {createStore} from './sessionStore'
import {schedulerStore,stampOf} from './schedulerStore'
import {isCihFallsSource} from './cih-source-measure-panels'
/** Literal source appointment details, explicitly supplied fictional provider/initials. */
export function cihFallsAppointmentOutcomes(chart:string){const found=schedulerStore.get().added.filter(entry=>isCihFallsSource(chart)&&entry.row.chart===chart&&entry.provider==='TRAINING VIRTUAL CLINICIAN'&&entry.row.resource==='VC1NHA'&&stampOf(entry.offset)==='2026.09.18'&&entry.row.hr==='18'&&entry.row.mn==='00'&&entry.row.n==='18'&&entry.row.reason==='FALLS PREVENTION');return {cihFallsTelephoneAppointmentSaved:found.some(entry=>entry.row.code==='LA'&&entry.row.mode==='TL'&&entry.row.loc==='URGENT VIRTUAL CLINIC NHA'),cihFallsVideoAppointmentSaved:found.some(entry=>entry.row.code==='V'&&entry.row.mode==='TM'&&entry.row.loc==='URGENT VIRTUAL CLINIC NHA - AC'),cihFallsAppointmentRoomSaved:found.some(entry=>entry.row.room==='TC')}}

export const cihFallsRoomDrafts=createStore<Record<string,string>>({})
export const cihFallsRoomValue=(key:string,saved:string)=>cihFallsRoomDrafts.get()[key]??saved
export function setCihFallsRoomDraft(key:string,value:string){if(schedulerStore.get().added.some(entry=>entry.key===key&&isCihFallsSource(entry.row.chart)))cihFallsRoomDrafts.set(rows=>({...rows,[key]:value}))}
export function commitCihFallsRooms(chart:string,provider:string,offset:number){if(!isCihFallsSource(chart))return;for(const entry of schedulerStore.get().added.filter(entry=>entry.row.chart===chart&&entry.provider===provider&&entry.offset===offset)){const room=cihFallsRoomDrafts.get()[entry.key];if(room!==undefined){schedulerStore.updateAppointment(entry.key,{row:{room}});cihFallsRoomDrafts.set(rows=>Object.fromEntries(Object.entries(rows).filter(([key])=>key!==entry.key)))}}}
