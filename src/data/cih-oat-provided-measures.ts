import type {MeasureSlot} from './measures'
import {censusInitialEncounterSession} from './cih-census-encounters'
export const OAT_PROVIDED_MEASURES=[{code:'42762',quick:'CSSRS',name:'CSSRS',category:'',lower:'',upper:'',value:''},{code:'83610',quick:'HONOS-A',name:'HEALTH OF NATIONS OUTCOME SCORE -ADULT',category:'',lower:'',upper:'',value:'7'},{code:'43894',quick:'PHQ9',name:'PHQ-9 TOTAL SCORE',category:'',lower:'',upper:'',value:'4'},{code:'40032',quick:'GAD-7',name:'GENERALIZED ANXIETY DISORDER 7',category:'',lower:'',upper:'',value:'3'}] as const
/** Exact source body84710 is handled by the separate complete11-item COWS form.
 * The current1823/UDRG master is used only as a documentary panel adaptation;
 * individual POC analyte codes and source panel geometry remain unprovided. */
export const OAT_UDS_SLOTS:MeasureSlot[]=[{code:'1823',name:'URINE DRUG SCREEN',units:''}]
export const OAT_UDS_POSITIVE='PROVIDED POSITIVE: MOP'
export function oatProvidedMeasureOutcomes(chart:string):Record<string,boolean>{if(chart!=='900174')return{};const rows=censusInitialEncounterSession(chart)?.measureRows??[];return{cihOatProvidedMeasuresSaved:OAT_PROVIDED_MEASURES.every(given=>rows.some(row=>row.chart===chart&&row.encounter==='500001'&&row.code===given.code&&row.value===given.value)),cihOatPositiveOnlyUdsSaved:rows.filter(row=>row.chart===chart&&row.encounter==='500001'&&row.code==='1823').length===1&&rows.some(row=>row.chart===chart&&row.encounter==='500001'&&row.code==='1823'&&row.value===OAT_UDS_POSITIVE)}}
