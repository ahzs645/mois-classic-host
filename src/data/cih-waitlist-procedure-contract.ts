/** Source18285668 describes a Procedure List and priority ranking, without a
 * production tuple or a clinical priority decision. These rows are supplied
 * fictional administrative facts only. */
export interface HistoricalWaitProcedure {description:string;rank:string}
export const HISTORICAL_WAIT_PROCEDURES:HistoricalWaitProcedure[]=[
 {description:'TRAINING ADMINISTRATIVE APPOINTMENT A',rank:'2'},
 {description:'TRAINING ADMINISTRATIVE APPOINTMENT B',rank:'1'},
]
export const validHistoricalWaitProcedures=(rows:HistoricalWaitProcedure[]|undefined)=>!rows||rows.every(row=>!!row.description.trim()&&/^[1-9]\d*$/.test(row.rank))
export const historicalWaitProcedureMatch=(rows:HistoricalWaitProcedure[]|undefined)=>!!rows&&rows.length===HISTORICAL_WAIT_PROCEDURES.length&&HISTORICAL_WAIT_PROCEDURES.every(given=>rows.some(row=>row.description===given.description&&row.rank===given.rank))
