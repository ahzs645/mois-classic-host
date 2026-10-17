import {createStore} from './sessionStore'
import {isWellnessSource} from './cih-wellness-source'
import {schedulerStore,stampOf} from './schedulerStore'
import {SCHEDULER_TODAY} from './clock'
import {WELLNESS_PROVIDER,WELLNESS_RESOURCE,WELLNESS_LOCATIONS} from './cih-wellness-contract'
export const wellnessRoomDrafts=createStore<Record<string,string>>({})
export const wellnessRoomValue=(key:string,saved:string)=>wellnessRoomDrafts.get()[key]??saved
export function setWellnessRoomDraft(key:string,value:string){if(schedulerStore.get().added.some(row=>row.key===key&&isWellnessSource(row.row.chart)))wellnessRoomDrafts.set(rows=>({...rows,[key]:value}))}
/** Both actual Resource and Provider Save commit the same saved native appointment row. */
export function commitWellnessRooms(chart:string){if(!isWellnessSource(chart))return;for(const row of schedulerStore.get().added.filter(row=>row.row.chart===chart)){const value=wellnessRoomDrafts.get()[row.key];if(value!==undefined){schedulerStore.updateAppointment(row.key,{row:{room:value}});wellnessRoomDrafts.set(rows=>Object.fromEntries(Object.entries(rows).filter(([key])=>key!==row.key)))}}}
export function wellnessSchedulingOutcomes(chart:string):Record<string,boolean|number>{if(!isWellnessSource(chart))return{};const rows=schedulerStore.get().added.filter(row=>row.kind==='booked'&&row.row.chart===chart&&row.provider===WELLNESS_PROVIDER&&row.row.resource===WELLNESS_RESOURCE&&row.row.hr==='10'&&row.row.mn==='15'&&row.row.reason==='WELLNESS CHECK ALCOHOL SCREENER 1'&&row.row.loc===WELLNESS_LOCATIONS[0]&&stampOf(row.offset)===SCHEDULER_TODAY);return{wellnessTodayBookingSaved:rows.length===1,wellnessTodayRoomSaved:rows.length===1&&rows[0]!.row.room==='SC',wellnessRoomDraftCount:Object.keys(wellnessRoomDrafts.get()).length}}
