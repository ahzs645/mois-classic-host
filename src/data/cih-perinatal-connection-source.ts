import {createStore} from './sessionStore'
import {cihRows,cihGroupSaved,writeCihRows,saveCihDemographics} from '../screens/cih-demographics-session'
export const PERINATAL_CONNECTION_CHART='900225'
export const PERINATAL_CONNECTION_FIXTURE='cih-perinatal-np-connection'
export const PERINATAL_NP_NAME='TRAINING NURSE PRACTITIONER'
export const perinatalConnectionSource=createStore(()=>({enabled:false}))
export const isPerinatalNpConnection=(chart:string)=>perinatalConnectionSource.get().enabled&&chart===PERINATAL_CONNECTION_CHART
export function enablePerinatalNpConnection(fixture:string){if(fixture!==PERINATAL_CONNECTION_FIXTURE)return;perinatalConnectionSource.set({enabled:true});writeCihRows(PERINATAL_CONNECTION_CHART,'connection',[]);saveCihDemographics(PERINATAL_CONNECTION_CHART)}
export function perinatalConnectionSnapshot(chart:string):Record<string,boolean|number>{if(!isPerinatalNpConnection(chart))return{};const rows=cihRows(chart,'connection',[],true);return{cihPerinatalNpConnectionSaved:cihGroupSaved(chart,'connection')&&rows.some(row=>row.str_connection_type==='Nurse Practitioner'&&row.str_provider_source==='Provider (EXT)'&&row.str_provider===PERINATAL_NP_NAME&&row.cih_lookup_selected==='Y'&&row.dtm_start==='2026.09.18'&&row.str_include_demo==='Y'&&!row.dtm_end),cihPerinatalNpConnectionCount:rows.length}}
