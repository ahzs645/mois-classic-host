import {schedulerStore} from './schedulerStore'
export const OAT_SCHEDULE_PROVIDER='PCIPT 1 NURSE 1 TER'
export const OAT_SCHEDULE_RESOURCE='TEROAT'
export const OAT_SCHEDULE_LOCATION='TER HEALTH UNIT'
export const OAT_BOOKING_CASES=[{code:'LA',mode:'DE',slots:'3',hour:'14',minute:'00',reason:'OAT INTAKE - NURSE'},{code:'SA',mode:'TL',slots:'6',hour:'15',minute:'00',reason:'OAT FOLLOW UP – NURSE'},{code:'N',mode:'',slots:'12',hour:'16',minute:'00',reason:'OAT FOLLOW UP – NURSE/GP'}] as const
export function oatAppointmentOutcomes(chart:string):Record<string,boolean|number>{if(chart!=='900174')return{};const records=schedulerStore.get().added.filter(a=>a.row.chart===chart),matches=(resource:boolean)=>records.some(a=>a.provider===OAT_SCHEDULE_PROVIDER&&a.row.resource===(resource?OAT_SCHEDULE_RESOURCE:'')&&a.row.loc===OAT_SCHEDULE_LOCATION&&!!a.row.enc&&OAT_BOOKING_CASES.some(g=>a.row.hr===g.hour&&a.row.mn===g.minute&&a.row.code===g.code&&a.row.mode===g.mode&&a.row.n===g.slots&&a.row.reason===g.reason));return{cihOatProviderAppointmentSaved:matches(false),cihOatResourceAppointmentSaved:matches(true),cihOatAppointmentCount:records.length}}
