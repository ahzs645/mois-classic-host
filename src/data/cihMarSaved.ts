import type { MarEvent } from './marOrders'
import { createStore } from './sessionStore'
/** Read-only projection of actual committed native MAR session records. */
const records=createStore<Record<string,MarEvent[]>>({})
export const useCihMarSavedRecords=records.use
export function projectCihMarSaved(chart:string,entries:MarEvent[]){records.set(previous=>({...previous,[chart]:entries}))}
export const cihMarSavedRecords=(chart:string)=>records.get()[chart]??[]
