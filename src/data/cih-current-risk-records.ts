import type {MoisRecord} from './charts'
import {createStore} from './sessionStore'
/** Separate2024 Risks for Conditions. Old2013 Care Plan RF records stay separate. */
const store=createStore<Record<string,MoisRecord[]>>({})
export const useCihCurrentRisks=store.use
export const cihCurrentRiskRecords=(chart:string)=>store.get()[chart]??[]
export const saveCihCurrentRisk=(chart:string,record:MoisRecord)=>store.set(s=>({...s,[chart]:[record,...(s[chart]??[]).filter(r=>r.id_risk!==record.id_risk)]}))
