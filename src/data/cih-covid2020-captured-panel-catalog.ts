import type {MoisRecord} from './charts'
import {isCovid2020SourceProfile,cihStiCovidProfiles} from './cih-sti-covid-source'
import type {MeasureTemplate} from './measures'
/** Visible Name/Description metadata only:70476114v1 frame193 and70476465v1 frame225.
 * Other panel bodies/types were not supplied. Only the given PH COVID panel can open.
 * The RAI outcome Name remains the actually visible clipped prefix, not an inferred expansion. */
export const COVID2020_CAPTURED_PANEL_METADATA:ReadonlyArray<Pick<MeasureTemplate,'name'|'description'>>=[
 {name:'CARDIAC REHAB',description:'Initial assessment required reporting'},
 {name:'COPD INTAKE QUESTIONS',description:'RN/RT ASSESSMENT'},
 {name:'CPRP PRG',description:'CARDIO PULMONARY REHABILITATION PROGRAM'},
 {name:'DEC MEASURES',description:''},
 {name:'DENTAL COVID PRE SCREEN',description:'Pre-screening tool for the regional dental team'},
 {name:'DIABETES INTAKE QUESTIONS',description:''},
 {name:'ENCOUNTER WINDOW',description:'List of standard measures for the encounter window'},
 {name:'FALL PREVENTION LIST',description:'Set of Fall Prevention Measures'},
 {name:'HFC DIURETIC',description:'Heart function Diuretic Assessment'},
 {name:'HFC PHYSICAL EXAM',description:'Heart Function Clinic Physical Exam'},
 {name:'HFC SYMPTOM ASSESSMENT',description:'Heart Function Clinic'},
 {name:'HOP 6MW',description:'Measures for 6 minute walking test'},
 {name:'INTER RAI CA',description:'InterRAI Contact Assessment outcome scores'},
 {name:'MEDICATION ASSESSMENT TB',description:'Assessment for clients on TB medications Latent and Active'},
 {name:'METABOLIC MONITORING',description:''},
 {name:'MHSU MEASURES',description:'Mental Health and Substance Use Measures'},
 {name:'PH COVID DAILY MONITORING',description:'Active Daily Monitoring form for COVID-19'},
 {name:'PRENATAL CLINIC',description:'Antenatal Form Measures'},
 {name:'RAI HC CAP',description:'CLINICAL ASSESSMENT PROTOCOLS'},
 {name:'RAI HC OUTCOME SCALES AND RU',description:'OUTCOME SCALES AND RESOURCE UTILIZATION GROUPING (RUG)'},
 {name:'RHOGAM TESTS',description:'Measurements that contain RHOGAM'},
]
/** Internal view adapter; type is not displayed/claimed for metadata-only rows. */
export const covid2020CapturedPanelChoices=():MeasureTemplate[]=>COVID2020_CAPTURED_PANEL_METADATA.map(row=>({...row,type:'TEMPLATE'}))
export const covid2020CapturedPanelCanOpen=(name:string)=>name==='PH COVID DAILY MONITORING'

/** Display witnesses only: source414 supplies these two full and two clipped lines.
 * No unknown tail is expanded or offered as an inferred clinical term. */
export const COVID2020_CAPTURED_DIAGNOSIS_ALTERNATES:ReadonlyArray<readonly [string,string]>=[
 ['SYN-P-EN','COVID-19'],['SYN-A-EN','840539006'],
 ['SYN-A-EN','DISEASE CAUSED BY SEVERE ACUTE RESPIRATORY SYNDROME COR'],
 ['FSN-P-EN','DISEASE CAUSED BY SEVERE ACUTE RESPIRATORY SYNDROME COR'],
]
/** Pure readonly projection from the actual saved same-Encounter service event. */
export function covid2020SavedHeaderCodes(chart:string,encounter:string,saved:MoisRecord[]){
 if(!isCovid2020SourceProfile(chart)||cihStiCovidProfiles.get()[chart]?.encounter!==encounter)return {issues:[]as string[],services:[]as string[]}
 const own=saved.filter(row=>(row.id_encounter??row.id_object)===encounter)
 const issues:string[]=[],services:string[]=[]
 for(const row of own){
  if(row.cih_event_code&&!services.includes(row.cih_event_code))services.push(row.cih_event_code)
  try{const parsed:unknown=JSON.parse(row.cih_health_issues??'[]');if(Array.isArray(parsed))for(const value of parsed)if(value&&typeof value==='object'&&'code'in value&&typeof value.code==='string'&&!issues.includes(value.code))issues.push(value.code)}catch{/* malformed unprovided row supplies no header code */}
 }
 return {issues:issues.slice(0,4),services:services.slice(0,4)}
}
