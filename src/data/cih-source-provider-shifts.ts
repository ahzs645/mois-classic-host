import {createStore} from './sessionStore'
import type {ShiftRow} from './schedulerSetup'
import {isKidneySource} from './cih-kidney-source'
import {KIDNEY_PROVIDER} from './cih-kidney-source-contract'
import {isProviderNamingSource} from './cih-provider-naming-source'
/** The 2017 Kidney procedure explicitly limits editing to the current week.
 * Keep its committed local schedule separate from the renderer's working rows.
 * Generic shift behavior and the legacy scheduler's copy semantics are unchanged. */
export const sourceProviderShifts=createStore(()=>({chart:'',weeks:{} as Record<string,ShiftRow[]>,copied:[] as number[]}))
export const leadershipSourceShiftProfile=createStore(false)
export const isSourceProviderShift=(chart:string)=>isKidneySource(chart)||isProviderNamingSource(chart)||(chart==='900248'&&leadershipSourceShiftProfile.get())
export function commitSourceProviderShift(chart:string,week:number,rows:ShiftRow[]){if(!isSourceProviderShift(chart)||isKidneySource(chart)&&week!==-1)return false;sourceProviderShifts.set(state=>({chart,weeks:{...(state.chart===chart?state.weeks:{}),[week]:structuredClone(rows)},copied:state.chart===chart?state.copied:[]}));return true}
export function commitSourceShiftCopies(chart:string,week:number,weeks:number,rows:(week:number)=>ShiftRow[]){if(!isSourceProviderShift(chart))return;sourceProviderShifts.set(state=>{const next={...(state.chart===chart?state.weeks:{})},copied=[...(state.chart===chart?state.copied:[])];for(let i=0;i<weeks;i++){const destination=week+7*i;next[destination]=structuredClone(rows(destination));if(!copied.includes(destination))copied.push(destination)}return{chart,weeks:next,copied}})}
export function sourceProviderShiftOutcomes(chart:string,week:number):Record<string,boolean|number>{if(!isSourceProviderShift(chart))return{};const state=sourceProviderShifts.get(),rows=state.chart===chart?state.weeks[week]??[]:[],provider=isKidneySource(chart)?KIDNEY_PROVIDER:leadershipSourceShiftProfile.get()&&chart==='900248'?'BEARDWOOD, WALTER':'PCIPT1 NURSE 1 PRG',row=rows.find(item=>item.provider===provider),day=row?.days[2],otherEmpty=!!row&&row.days.every((item,index)=>index===2||!item.from1&&!item.to1&&!item.from2&&!item.to2);return{sourceProviderShiftSaved:!!row&&!!day?.from1&&!!day.to1,sourceProviderWednesdayOnly:!!row&&otherEmpty&&day?.from1==='09:00'&&day.to1==='12:00'&&!day.from2&&!day.to2,sourceProviderShiftCopied:state.chart===chart&&state.copied.includes(week)&&!!row,sourceProviderShiftSavedWeekCount:state.chart===chart?Object.keys(state.weeks).length:0,sourceProviderShiftCurrentWeek:week===-1,sourceProviderShiftEditingAllowed:!isKidneySource(chart)||week===-1,sourceProviderShiftNoExternalCalendar:true}}
