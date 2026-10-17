import {createStore} from './sessionStore'
import {workspaceStore} from './workspaceStore'
import type {EncounterSession} from '../host/encounterArea'
/** Exact code-chart179799110, with checked-in native lab-master units.
 * The source prose's Weight/AST kilograms wording conflicts with AST U/L;
 * no conversion, corrected clinical guidance or uncaptured code is inferred. */
export const CIH_TB_MEASURE_CODES=[
 {code:'21881',quick:'',name:'VISUAL ACUITY (LEFT EYE)',units:''},
 {code:'21877',quick:'',name:'VISUAL ACUITY (RIGHT EYE)',units:''},
 {code:'22732',quick:'WT',name:'WEIGHT',units:'kg'},
 {code:'2010',quick:'TEMP',name:'TEMPERATURE',units:'Deg C'},
 {code:'45505',quick:'',name:'COLOR VISION',units:''},
 {code:'1950',quick:'BP',name:'BLOOD PRESSURE (SYSTOLIC/DIASTOLIC)',units:'mm Hg'},
 {code:'14',quick:'AST',name:'ASPARTATE AMINOTRANSFERASE',units:'U/L'},
 {code:'7',quick:'ALT',name:'ALANINE AMINOTRANSFERASE',units:'U/L'},
].map(row=>({...row,category:'',lower:'',upper:''}))
export const TB_MEASURES_TASK='Enter measurements from Encounter date:2026.09.18'
export const TB_MEASURES_DETAIL='Enter the eight clinician-supplied completed measurements from the saved Encounter2026.09.18 (500001). Retain their original source test codes, values, units and supplied flags. No clinical interpretation, calculated result or new assessment is requested.'
export const cihTbMeasureCommits=createStore<Record<string,Record<string,string>[]>>({})
export function commitTbMeasures(chart:string,session:EncounterSession){if(chart!=='900173')return;cihTbMeasureCommits.set(prior=>({...prior,[chart]:session.measureRows.filter(r=>r.chart===chart&&r.encounter==='500001').map(r=>({...r}))}))}
export function tbMeasureOutcomes(chart:string,rows:Record<string,string>[]):Record<string,boolean|number>{
 if(chart!=='900173')return{}
 const own=rows.filter(r=>r.chart===chart&&r.encounter==='500001'),saved=cihTbMeasureCommits.get()[chart]??[]
 const expected=[['22732','72','kg'],['2010','36.8','Deg C'],['1950','110/70','mm Hg'],['14','20','U/L'],['7','22','U/L'],['21881','20/20','Pass'],['21877','20/20','Pass'],['45505','Pass','']]
 const exact=(r:Record<string,string>,v:string[])=>r.code===v[0]&&r.value===v[1]&&r.units===v[2]&&r.collected==='2026.09.18'&&r.status==='F'&&r.flag==='-'
 const matching=(values:string[][])=>values.every(v=>own.some(r=>exact(r,v)&&saved.some(s=>s.id===r.id&&exact(s,v))))
 const all=own.length===8&&saved.length===8&&matching(expected)
 return {cihTbProvidedPhysicalMeasuresSaved:matching(expected.slice(0,5)),cihTbProvidedVisionMeasuresSaved:matching(expected.slice(5)),cihTbProvidedEightMeasuresSaved:all,cihTbMeasuresTaskSaved:all&&workspaceStore.get().tasks.some(t=>t.chart===chart&&t.linkedTo==='Encounter - record id: 500001'&&!t.user&&t.team==='REGIONAL DATA ENTRY CD'&&t.group==='CD FOLLOW UP'&&t.task===TB_MEASURES_TASK&&t.detail===TB_MEASURES_DETAIL&&t.p==='V'),cihTbNativeMeasureCount:own.length}
}
