import type {ScreenReport} from '../host/screen-state'
import type {EncounterSession} from '../host/encounterArea'
import type {SchedulerState} from './schedulerStore'
import {stampOf,dayRows} from './schedulerStore'
import {createStore} from './sessionStore'
import {PHASEI175_JOINT_FIXTURE,PHASEI175_JOINT_CHART as CHART,PHASEI175_JOINT_CASE as C} from './cih-phasei175-joint-contract'
export const phaseI175JointProfile=createStore(false)
export const enablePhaseI175Joint=(fixture:string)=>phaseI175JointProfile.set(fixture===PHASEI175_JOINT_FIXTURE)
export const isPhaseI175Joint=(chart:string)=>chart===CHART&&phaseI175JointProfile.get()
/** Grade actual persisted rows only. No linked chart/Encounter is allowed on
 * second-provider JO or either TR; removing/deleting a row withdraws credit. */
export function phaseI175JointSnapshot(chart:string,session:EncounterSession,sched:SchedulerState):ScreenReport{
 if(!isPhaseI175Joint(chart))return{}
 const rows=sched.added.filter(a=>!sched.removed.includes(a.key)&&[C.firstProvider,C.secondProvider].some(p=>p===a.provider)).map(a=>({...a,row:dayRows(sched,a.provider,a.offset).find(r=>r.key===a.key)??a.row}))
 const find=(provider:string,code:string)=>rows.filter(a=>a.provider===provider&&a.row.code===code)
 const [first]=find(C.firstProvider,'JO'),[second]=find(C.secondProvider,'JO'),[travel1]=find(C.firstProvider,'TR'),[travel2]=find(C.secondProvider,'TR')
 const common=(a:typeof first,hr:string,mn:string,reason:string)=>!!a&&stampOf(a.offset)===C.date&&a.row.hr===hr&&a.row.mn===mn&&a.row.n===C.slots&&a.row.mode==='DE'&&a.row.loc===C.location&&a.row.reason===reason&&!a.row.resource
 const linked=find(C.firstProvider,'JO').length===1&&common(first,C.time,C.minute,C.firstReason)&&first!.row.chart===CHART&&first!.row.first===C.first&&first!.row.last===C.last&&!!first!.row.enc
 const unlinked=find(C.secondProvider,'JO').length===1&&common(second,C.time,C.minute,C.secondReason)&&!second!.row.chart&&!second!.row.enc&&!second!.row.first&&!second!.row.last
 const enc=linked?session.saved.find(e=>e.id===first!.row.enc):undefined
 const single=linked&&session.saved.length===1&&!!enc&&enc.date===C.date&&enc.hr===C.time&&enc.mn===C.minute&&enc.nbr===C.slots&&enc.code==='JO'&&enc.mode==='DE'&&enc.loc===C.location&&enc.provider===C.firstProvider&&enc.reason===C.firstReason
 const travel=(a:typeof first,provider:string)=>find(provider,'TR').length===1&&common(a,C.travelHour,C.travelMinute,C.travelReason)&&!a!.row.chart&&!a!.row.enc&&!a!.row.first&&!a!.row.last
 const secondTravel=travel(travel2,C.secondProvider),bothTravel=secondTravel&&travel(travel1,C.firstProvider)
 return{phaseI175JointFirstLinked:linked,phaseI175JointSecondUnlinked:unlinked,phaseI175JointOneEncounter:single,phaseI175JointSecondTravelUnlinked:secondTravel,phaseI175JointBothTravelUnlinked:bothTravel,phaseI175JointTravelComplete:rows.length===4&&new Set(rows.map(a=>a.key)).size===4&&linked&&unlinked&&single&&bothTravel}
}
