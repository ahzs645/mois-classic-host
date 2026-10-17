import {cihEncounterProcedureProfile} from './cihEncounterMetadata'
import {createStore} from './sessionStore'
import {isPatientSaved} from './patient-edits'
import type {Patient} from './patients'
import type {MoisRecord} from './charts'
import {cihHealthIssueRecords} from './cih-health-issues'
export type CihCoreDataset='mhsu'|'hcc'
export const cihCoreDataset=createStore(()=>({chart:'',kind:'' as CihCoreDataset|''}))
export function enableCihCoreDataset(chart:string,kind:CihCoreDataset){cihCoreDataset.set({chart,kind});cihEncounterProcedureProfile.set(true)}
export const isCihCoreDataset=(chart:string)=>cihCoreDataset.get().chart===chart
export const coreDatasetKind=(chart:string)=>isCihCoreDataset(chart)?cihCoreDataset.get().kind:''
export const resetCihCoreDataset=cihCoreDataset.reset
export const CIH_CORE_ALIAS_CODES=[{code:'DVA',desc:'DEPARTMENT OF VETERAN AFFAIRS'}]
export const CIH_CORE_BENEFIT_SOURCES=[{source:'ASSISTANCE',name:'Supplement or Assistance Benefits',services:[{service:'SILP',description:'SILP'},{service:'WCB',description:'WCB'},{service:'PPMB',description:'PPMB'}]},{source:'MEDICATION COVERAGE',name:'Medication Coverage Benefits',services:[{service:'PLAN G',description:'PLAN G'},{service:'PLAN C',description:'PLAN C'}]},{source:'RATE REDUCTION',name:'Rate Reduction',services:[{service:'TRR',description:'Temporary Rate Reduction'}]}]
/** Literal codes supplied by24806990/24814655. No DSM-5-TR dictionary is supplied. */
export const CIH_CORE_CONDITION_TERMS=[
 {code:'127294003',description:'TRAUMATIC OR NONTRAUMATIC BRAIN INJURY',system:'SNOMED-CT',sourcePageId:'24814655'},
 {code:'443656000',description:'DEVELOPMENTALLY DISABLED',system:'SNOMED-CT',sourcePageId:'24814655'},
 {code:'315',description:'DEVELOPMENTALLY DISABLED',system:'ICD-9',sourcePageId:'24814655'},
 {code:'425104003',description:'SUICIDAL BEHAVIOUR',system:'SNOMED-CT',sourcePageId:'24806990'},
 {code:'161474000',description:'H/O: ATTEMPTED SUICIDE',system:'SNOMED-CT',sourcePageId:'24806990'},
 {code:'442084003',description:'VICTIM OF PHYSICAL VIOLENCE',system:'SNOMED-CT',sourcePageId:'24806990'},
] as const
export function cihCoreDatasetOutcomes(patient:Patient){const enabled=isCihCoreDataset(patient.chart),saved=enabled&&isPatientSaved(patient.chart),conditions=cihHealthIssueRecords(null,patient.chart);const benefit=(source:string,service:string)=>saved&&patient.benefits?.some(r=>r.source===source&&r.service===service&&r.start==='2026.09.18')===true;return {cihCoreDatasetProfile:coreDatasetKind(patient.chart),cihCoreDvaSaved:saved&&patient.aliasIds?.some(r=>r.code==='DVA'&&r.desc==='DEPARTMENT OF VETERAN AFFAIRS'&&r.value==='TRAINING-VET-155'&&r.effective==='2026.09.18')===true,cihCoreTrrSaved:benefit('RATE REDUCTION','TRR')&&patient.benefits?.some(r=>r.source==='RATE REDUCTION'&&r.service==='TRR'&&r.coverage==='500')===true,cihCoreSilpSaved:benefit('ASSISTANCE','SILP'),cihCoreWcbSaved:benefit('ASSISTANCE','WCB'),cihCorePpmbSaved:benefit('ASSISTANCE','PPMB'),cihCorePlanGSaved:benefit('MEDICATION COVERAGE','PLAN G'),cihCorePlanCSaved:benefit('MEDICATION COVERAGE','PLAN C'),cihCoreBenefitEnded:saved&&patient.benefits?.some(r=>CIH_CORE_BENEFIT_SOURCES.some(s=>s.source===r.source)&&r.stop==='2026.10.01')===true,cihCoreConditionSaved:enabled&&conditions.some(r=>CIH_CORE_CONDITION_TERMS.some(t=>r.str_problem_code===t.code&&r.str_icd_system===t.system&&r.str_code_source_page===t.sourcePageId)&&r.dtm_start==='2026.09.18'&&r.cih_core_lookup==='Y'&&r.str_note==='Supplied fictional qualified-clinician documentation only; no assessment, diagnosis or severity is inferred.'&&!r.str_certainty&&!r.str_severity),cihCoreAssessmentFieldsUnprovided:enabled&&conditions.every(r=>!r.str_certainty&&!r.str_severity)}}
export function cihCoreConditionOutcome(chart:string,record:MoisRecord|undefined){return {cihCoreConditionCode:isCihCoreDataset(chart)?record?.str_problem_code??'':'',cihCoreConditionSystem:isCihCoreDataset(chart)?record?.str_icd_system??'':''}}
export const CIH_CORE_MEASURE_CODES=[{code:'83629',quick:'MHSU ETOH',name:'AGE IN YEARS FIRST USE ETOH',category:'MHSU',lower:'',upper:'',units:'1-99 YEARS'},{code:'84633',quick:'MHSU MARIJUANA',name:'AGE IN YEARS FIRST USE MARIJUANA',category:'MHSU',lower:'',upper:'',units:'1-99 YEARS'},{code:'84634',quick:'MHSU TOBACCO',name:'AGE IN YEARS FIRST USE TOBACCO',category:'MHSU',lower:'',upper:'',units:'1-99 YEARS'},{code:'MHSUX37',quick:'',name:'AGE IN YEARS FIRST USE OF ANY OTHER SUBSTANCE',category:'MHSU',lower:'',upper:'',units:'1-99 YEARS'},{code:'84705',quick:'VET',name:'VETERAN STATUS',category:'',lower:'',upper:'',units:''}]
export function cihCoreMeasurementOutcomes(chart:string,records:{chart?:string;id?:string;code?:string;value?:string}[]){const rows=isCihCoreDataset(chart)?records.filter(r=>r.chart===chart&&!!r.id):[];const has=(code:string,value:string)=>rows.some(r=>r.code===code&&r.value===value);return {cihCoreFirstUseAlcoholSaved:has('83629','15'),cihCoreFirstUseTobaccoSaved:has('84634','18'),cihCoreFirstUseMarijuanaSaved:has('84633','19'),cihCoreFirstUseOtherSaved:has('MHSUX37','20'),cihCoreFirstUseUnknownSaved:has('MHSUX37','Unknown'),cihCoreFirstUseNotApplicableSaved:has('MHSUX37','Not Applicable'),cihCoreVeteranYesSaved:has('84705','Y'),cihCoreVeteranNoSaved:has('84705','N'),cihCoreVeteranUnknownSaved:has('84705','U')}}
