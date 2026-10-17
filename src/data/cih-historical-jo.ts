import type {EncounterSession} from '../host/encounterArea'
import type {SchedulerState} from './schedulerStore'
import {HISTORICAL_JO_CHART as CHART,HISTORICAL_JO_CASE as C} from './cih-historical-jo-contract'
export function historicalJoSnapshot(chart:string,session:EncounterSession,sched:SchedulerState):Record<string,boolean> {
 if(chart!==CHART)return {}
 const own=sched.added.filter(a=>a.row.chart===CHART||a.row.first===C.first&&a.row.last===C.last)
 const first=own.filter(a=>a.provider===C.firstProvider&&a.row.chart===CHART)
 const second=own.filter(a=>a.provider===C.secondProvider&&a.row.chart==='')
 const details=(a:SchedulerState['added'][number],reason:string)=>a.offset===0&&a.row.hr===C.hour&&a.row.mn===C.minute&&a.row.n===C.slots&&a.row.code==='JO'&&a.row.mode==='DE'&&a.row.loc===C.location&&a.row.first===C.first&&a.row.last===C.last&&a.row.reason===reason
 const firstRow=first[0],secondRow=second[0]
 const linked=Boolean(first.length===1&&firstRow&&details(firstRow,C.firstReason)&&firstRow.row.enc)
 const unlinked=Boolean(second.length===1&&secondRow&&details(secondRow,C.secondReason)&&!secondRow.row.enc)
 const id=firstRow?.row.enc,enc=id?session.saved.find(e=>e.id===id):undefined
 const one=linked&&session.saved.length===1&&!!enc&&enc.code==='JO'&&enc.provider===C.firstProvider&&enc.date===C.date&&enc.hr===C.hour&&enc.mn===C.minute&&enc.nbr===C.slots
 const notes=id?session.notes[id]??[]:[]
 const authors=one&&notes.length===2&&new Set(notes.map(n=>n.key)).size===2&&notes.some(n=>n.complete&&n.author===C.firstProvider&&n.text===C.firstNote)&&notes.some(n=>n.complete&&n.author===C.secondProvider&&n.text===C.secondNote)
 return {historicalJoFirstAppointmentLinked:linked,historicalJoSecondAppointmentUnlinked:unlinked,historicalJoSingleEncounter:one,historicalJoDistinctAuthorsSaved:authors,historicalJoComplete:own.length===2&&linked&&unlinked&&one&&authors}
}
