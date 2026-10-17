import type {Patient} from './patients'
import type {MoisRecord} from './charts/types'
import type {CihHearingForm} from './cih-dynamic-form-session'
import type {MarSession} from '../screens/MarView'
import type {MedSession} from '../screens/medication-model'
import type {EncounterSession} from '../host/encounterArea'
import {MERGE_PRACTICE_PEOPLE,MERGE_PRACTICE_COMMENTS,MERGE_PRACTICE_REASON,MERGE_PRACTICE_PROBLEM,MERGE_PRACTICE_MAR} from './cih-merge-practice-contract'
export type MergePracticeChart={patient:Patient;conditions:MoisRecord[];mar:MarSession|undefined;meds:MedSession|undefined;forms:CihHearingForm[]|undefined;encounters:EncounterSession|undefined}
export type MergePracticePair={main:MergePracticeChart;archive:MergePracticeChart}
export type MergePracticeFacts={enabled:boolean;created:string[];adopted:boolean;clinicianReconciled:boolean;reason:string}
const same=(a:unknown,b:unknown)=>JSON.stringify(a)===JSON.stringify(b)
const retained=(pair:MergePracticePair)=>({...pair,main:{...pair.main,encounters:pair.main.encounters?{...pair.main.encounters,open:[],activeEnc:null,attachTarget:null,measureSelected:null}:undefined},archive:{...pair.archive,encounters:pair.archive.encounters?{...pair.archive.encounters,open:[],activeEnc:null,attachTarget:null,measureSelected:null}:undefined}})
const idsUnique=(ids:string[])=>ids.every(Boolean)&&new Set(ids).size===ids.length
const marIds=(chart:MergePracticeChart)=>(chart.mar?.added??[]).flatMap(order=>order.events.map(event=>event.id))
const medications=(chart:MergePracticeChart)=>[...(chart.meds?.rxAdded??[]),...(chart.meds?.ltmAdded??[])]
export function mergePracticeIdentity(pair:MergePracticePair,created:string[]):boolean{return created.length===2&&created[0]===pair.main.patient.chart&&created[1]===pair.archive.patient.chart&&created[0]!==created[1]&&[pair.main,pair.archive].every((chart,index)=>Object.entries(MERGE_PRACTICE_PEOPLE[index]!).every(([key,value])=>chart.patient[key as keyof Patient]===value)&&chart.patient.status==='A')}
export function mergePracticePrepared(pair:MergePracticePair,facts:MergePracticeFacts):boolean {
 if(!facts.enabled||facts.adopted||!facts.clinicianReconciled||facts.reason!==MERGE_PRACTICE_REASON||!mergePracticeIdentity(pair,facts.created))return false
 if(pair.main.conditions.length!==0||pair.archive.conditions.length!==1||!pair.archive.conditions[0]?.id_health_issue||!pair.archive.conditions[0].str_problem_name)return false
 const problem=pair.archive.conditions[0]!,given=MERGE_PRACTICE_PROBLEM
 if(problem.str_problem_name!==given.name||problem.str_problem_code!==given.code||problem.dtm_start!==given.start||problem.str_certainty!==given.certainty||problem.str_severity!==given.severity||problem.str_note!==given.comment)return false
 if(marIds(pair.main).length!==0||marIds(pair.archive).length!==1||!idsUnique(marIds(pair.archive)))return false
 const event=pair.archive.mar!.added.flatMap(order=>order.events)[0]!,mar=MERGE_PRACTICE_MAR
 if(event.generic!==mar.generic||event.date!==mar.date||event.dose!==mar.dose||event.units!==mar.units||event.status!==mar.status||event.record?.str_comment!==mar.comment||!pair.archive.encounters?.saved.some(encounter=>encounter.id===event.record?.id_encounter))return false
 // Slide13 supplies no prescription entry. Empty actual Rx/LTM lists are
 // checked rather than introducing a clinical drug or asserting reconciliation.
 if(medications(pair.main).length||medications(pair.archive).length)return false
 if(!pair.main.encounters?.saved.length||!pair.archive.encounters?.saved.length||!idsUnique([...pair.main.encounters.saved,...pair.archive.encounters.saved].map(row=>row.id)))return false
 return [pair.main,pair.archive].every((chart,index)=>chart.forms?.length===1&&chart.forms[0]!.values['screening-type']==='Follow-up'&&Object.values(chart.forms[0]!.values).includes(MERGE_PRACTICE_COMMENTS[index]!)&&chart.encounters!.saved.some(row=>row.id===chart.forms![0]!.encounterId))&&idsUnique([...(pair.main.forms??[]),...(pair.archive.forms??[])].map(form=>form.id))
}
export function planMergePractice(before:MergePracticePair,facts:MergePracticeFacts):MergePracticePair|null {
 if(!mergePracticePrepared(before,facts))return null
 const pair=structuredClone(before),main=pair.main,archive=pair.archive,mainChart=main.patient.chart
 main.conditions=[...main.conditions,...archive.conditions.map(record=>({...record,id_chart:mainChart}))]
 const movedMar=(archive.mar?.added??[]).map(order=>({...order,events:order.events.map(event=>({...event,...(event.record?{record:{...event.record,id_chart:mainChart}}:{})}))}))
 main.mar={...(main.mar??{added:[],deleted:[],cancelled:[]}),added:[...(main.mar?.added??[]),...movedMar]}
 main.forms=[...(main.forms??[]),...(archive.forms??[])]
 const mainEnc=main.encounters!,archiveEnc=archive.encounters!
 main.encounters={...mainEnc,saved:[...mainEnc.saved,...archiveEnc.saved],notes:{...mainEnc.notes,...archiveEnc.notes}}
 archive.conditions=[];archive.mar=archive.mar?{...archive.mar,added:[]}:undefined;archive.forms=[]
 archive.encounters=archive.encounters?{...archive.encounters,saved:[],notes:{},open:[],activeEnc:null}:undefined
 archive.patient.status='AR'
 return pair
}
export function mergePracticeNoDuplicates(pair:MergePracticePair):boolean{return idsUnique(marIds(pair.main))&&idsUnique(medications(pair.main).map(row=>row.id))&&marIds(pair.archive).length===0&&medications(pair.archive).length===0}
export function mergePracticeUnmerge(current:MergePracticePair,before:MergePracticePair,after:MergePracticePair):MergePracticePair|null{return same(retained(current),retained(after))?structuredClone(before):null}
export const mergePracticeSame=(a:MergePracticePair,b:MergePracticePair)=>same(retained(a),retained(b))
