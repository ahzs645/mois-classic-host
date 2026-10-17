import {censusInitialEncounterSession} from './cih-census-encounters'
import {nhvcAssessmentOutcomes} from './cih-nhvc-assessment-source'
import {nhvcAssessmentCase} from './cih-nhvc-assessment-contract'
import {NHVC_ASSESSMENT_MEASURES} from './cih-nhvc-assessment-measures-contract'
export function nhvcAssessmentMeasuresOutcomes(chart:string):Record<string,boolean|number>{if(!nhvcAssessmentCase(chart))return{};const rows=censusInitialEncounterSession(chart)?.measureRows??[],provided=rows.filter(row=>row.chart===chart&&row.encounter==='500002'&&NHVC_ASSESSMENT_MEASURES.some(code=>row.code===code.code&&row.value===code.value));return{cihNhvcAssessmentMeasuresSaved:nhvcAssessmentOutcomes(chart).cihNhvcAssessmentBookingSaved===true&&NHVC_ASSESSMENT_MEASURES.every(code=>provided.some(row=>row.code===code.code))&&provided.length===2,cihNhvcAssessmentMeasuresCount:provided.length}}
