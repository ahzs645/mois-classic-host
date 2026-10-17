import {createStore} from './sessionStore'
import type {OpeningReminder} from './opening-reminders'
export type CihReminderRow=Record<string,string|undefined>
export interface CihReminderSession{draft:CihReminderRow[];saved:CihReminderRow[]}
export const EMPTY_CIH_REMINDER_ROWS:CihReminderRow[]=[]
export const cihSavedReminderStore=createStore<Record<string,CihReminderSession>>({})
export function publishCihSavedReminders(chart:string,rows:CihReminderRow[]):void{cihSavedReminderStore.set(all=>({...all,[chart]:{draft:rows,saved:rows}}))}
export function setCihReminderDraft(chart:string,rows:CihReminderRow[]):void{cihSavedReminderStore.set(all=>({...all,[chart]:{draft:rows,saved:all[chart]?.saved??EMPTY_CIH_REMINDER_ROWS}}))}
export function cihReminderCanTrigger(row:CihReminderRow,event:string,today:string):boolean{return row.saved==='saved'&&row.stop!=='Y'&&!!row.reminder&&!!row.start&&row.start<=today&&(row.triggers??'').split('|').includes(event)}
export function dueCihSavedReminders(chart:string,event:string,today:string):OpeningReminder[]{return(cihSavedReminderStore.get()[chart]?.saved??[]).filter(row=>cihReminderCanTrigger(row,event,today)).map(row=>({code:'',reminder:row.reminder!,level:'PATIENT',due:row.start!,note:row.detail??'',reminderKey:row.key}))}
export function stopCihSavedReminder(chart:string,key:string,value=true):boolean{const session=cihSavedReminderStore.get()[chart];if(!session?.saved.some(row=>row.key===key))return false;publishCihSavedReminders(chart,session.saved.map(row=>row.key===key?{...row,stop:value?'Y':'',saved:'saved'}:row));return true}
