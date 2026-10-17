import { createStore } from './sessionStore'
/** Source150929771 screenshot156796029/30 exposes these exact identifiers. */
export const cihFacilitySourceProfile=createStore(false)
export const CIH_FACILITY_SOURCE_TERMS=[{code:'25711000087100',description:'ASSISTED LIVING'},{code:'HCC93',description:'DEMENTIA HOUSING'},{code:'',description:'ADMISSION FOR LONG-TERM CARE'}]
export const CIH_FACILITY_TASK_ROLE='COMMUNITY SERVICE MANAGER'

export type Admission = { id: string; admitted: string; discharged: string; by: string; facility: string; desc: string; report: string; attending: string; diag: string; copies: string; clip: string; m: string;code?:string }
export type Entry = { draft: Admission[]; saved: Admission[] }
export const entries = createStore<Record<string, Entry>>({})
export const cihSavedFacilityAdmissions=(chart:string)=>entries.get()[chart]?.saved??[]
export function seedCihFacilityAdmissions(chart: string, kind: 'ltc' | 'al' | 'adh') {
  const rows: Admission[] = [{ id: 'cih-admission-1', admitted: '2026.08.01', discharged: '', by: 'TRAINING CLINIC', facility: 'TRAINING LODGE', desc: kind === 'ltc' ? 'LTC Home Services' : kind === 'al' ? 'ASSISTED LIVING' : 'DEMENTIA HOUSING', report: 'Synthetic admission notification, 2026.08.01.', attending: 'TRAINING NURSE', diag: '', copies: '', clip: '-', m: '' }]
  entries.set(s => ({ ...s, [chart]: { draft: rows, saved: rows } }))
}

export function saveCihFacilityFax(chart:string,record:Omit<Admission,"id"|"clip"|"m"> & {file:string}) {
 const saved=entries.get()[chart]?.saved??[];const next={...record,id:`cih-admission-${saved.length+1}`,clip:record.file,m:""};
 entries.set(state=>({...state,[chart]:{draft:[...saved,next],saved:[...saved,next]}}));return next;
}
