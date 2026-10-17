import type { Appointment } from './daybook'
import { findPatient, type Patient } from './patients'
import type { PrintParams } from './printPages'

/** Source32278445: Home location supplies address, blank location omits contact. */
export function cihDailyAppointmentRows(rows:Appointment[],params:PrintParams,people:(chart:string)=>Patient|undefined=findPatient,risks:Record<string,string>={}){
 return rows.map(row=>{
  const patient=people(row.chart)
  const home=/^home$/i.test(row.loc.trim())
  const endMinutes=Number(row.hr)*60+Number(row.mn)+Number(row.n)*5
  const end=`${String(Math.floor(endMinutes/60)%24).padStart(2,'0')}:${String(endMinutes%60).padStart(2,'0')}`
  return {time:`${row.hr}:${row.mn}`,end,code:row.code,location:row.loc,address:home?(patient?.address??''):'',city:home?(patient?.city??''):'',phone:row.loc?(patient?.home??''):'',name:params.patientName?`${row.first} ${row.last}`:'',reason:params.visitReason?row.reason:'',risk:params.homeRisk?(risks[row.chart]??''):''}
 })
}
