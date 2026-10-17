import {createStore} from './sessionStore'
import {patientSavedEdits,updatePatient,savePatient} from './patient-edits'
import type {Patient} from './patients'
export const INACTIVATION_DATE='2026.09.18'
export const INACTIVATION_CASES={
 deceased:{status:'DE',note:'Fictional confirmed deceased notification September18.',facts:'Death on September18 is explicitly confirmed by the supplied fictional notification; no real death is verified.'},
 adopted:{status:'IA',note:'Fictional adoption completed; retain this inactive previous identity and history.',facts:'Adoption is explicitly confirmed complete; this is the previous identity, with no other Northern Health programme currently providing services.'},
 verified:{status:'IA',note:'Fictional confirmation: no Northern Health programme is currently providing services.',facts:'No Northern Health programme is providing services; inactivation is explicitly confirmed.'},
 moved:{status:'MOJ',note:'Fictional move out of Northern Health occurred September18; records request received.',facts:'Move outside Northern Health has occurred today and a records request has been received.'},
 unknown:{status:'LU',note:'Fictional returned mail and disconnected phone; move out of Northern Health confirmed.',facts:'Returned mail and disconnected phone; move outside Northern Health is separately confirmed.'},
 restore:{status:'A',note:'Fictional current Northern Health services confirmed; restore Active Patient.',facts:'Client was incorrectly inactivated; a Northern Health programme currently provides services.'},
 other:{status:'IA',note:'',facts:'Another Northern Health programme currently provides services. Do not inactivate.'},
 future:{status:'MOJ',note:'',facts:'Move out of Northern Health is only planned for October18. It has not occurred.'},
 reserve:{status:'MOJ',note:'',facts:'The move occurred to a First Nations reserve within the Northern Health region. Do not inactivate.'},
 uncertain:{status:'LU',note:'',facts:'Returned mail and disconnected phone; whereabouts and a move outside Northern Health are unconfirmed.'},
} as const
export type InactivationCase=keyof typeof INACTIVATION_CASES
export const inactivationSource=createStore<{chart:string;scenario:InactivationCase|null}>({chart:'',scenario:null})
export function enableInactivationSource(scenario:InactivationCase){inactivationSource.set({chart:'900196',scenario});updatePatient('900196',{status:scenario==='restore'?'IA':'A',statusHistory:[{code:scenario==='restore'?'IA':'A',effective:'2026.08.01',note:'Provided retained original status'}]});savePatient('900196')}
export function inactivationActive(chart:string){return inactivationSource.get().chart===chart&&inactivationSource.get().scenario!==null}
export function inactivationPolicy(chart:string,status:string,effective:string):string{
 const p=inactivationSource.get();if(p.chart!==chart||!p.scenario)return''
 if(status==='A')return''
 if(!/^\d{4}\.\d{2}\.\d{2}$/.test(effective))return'Enter the provided effective date before updating status.'
 if(effective>INACTIVATION_DATE)return'Do not inactivate a client in advance of a move.'
 if(p.scenario==='other')return'Another Northern Health programme provides services. Retain Active Patient.'
 if(p.scenario==='future')return'The move has not occurred. Retain Active Patient.'
 if(p.scenario==='reserve')return'A move within Northern Health or to a First Nations reserve does not support inactivation.'
 if(p.scenario==='uncertain')return'Location unknown alone does not confirm a move outside Northern Health. Retain Active Patient.'
 if(p.scenario==='restore')return'Current Northern Health services require Active Patient.'
 if(status!==INACTIVATION_CASES[p.scenario].status)return'Use only the status supported by the explicitly supplied administrative facts.'
 return''
}
export function inactivationOutcomes(patient:Patient):Record<string,string|boolean|number>{if(!inactivationActive(patient.chart))return{};const p=inactivationSource.get(),saved=patientSavedEdits(patient.chart),spec=INACTIVATION_CASES[p.scenario!];return{inactivationScenario:p.scenario!,inactivationStatusSaved:saved.status===spec.status&&!!saved.statusHistory?.some(row=>row.code===spec.status&&row.effective===INACTIVATION_DATE&&row.note===spec.note),inactivationOriginalRetained:!!saved.statusHistory?.some(row=>row.effective==='2026.08.01'&&row.note==='Provided retained original status'),inactivationActiveRetained:saved.status==='A'&&saved.statusHistory?.length===1,inactivationHistoryCount:saved.statusHistory?.length??0,inactivationShortNoteSaved:saved.note==='Deceased Inactive',inactivationAdoptionSaved:saved.adopted===true}}
