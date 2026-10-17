import {createStore} from './sessionStore'
import {cihHealthIssueRecords,saveCihHealthIssue} from './cih-health-issues'
import {cppSourceDate} from './cih-cpp-contract'
import {trainingTextPdf} from './cih-patient-prescription-report'
const paperDate=(value:string)=>cppSourceDate(value.replaceAll('/','.').replaceAll('-','.'))
export const TB_INDEX_CONDITION='source-tb-index-condition-1'
export type TbContactForm={chart:string;condition:string;values:Record<string,string>;pdf:string;saves:number}
export const cihTbContactForms=createStore<TbContactForm[]>([])
/** This is a supplied pre-existing training Condition. The literal010 and
 * description are in179799107; its canonical code system is unverified. */
export function seedTbContactSource(chart:string){if(chart!=='900173')return;saveCihHealthIssue(chart,{id_health_issue:TB_INDEX_CONDITION,id_chart:chart,dtm_start:'2026.09.18',str_problem_code:'010',str_problem_name:'TUBERCULOSIS - PRIMARY INFECTION',str_certainty:'Confirmed',str_icd_system:'',str_code_source_page:'179799026',num_attachments:'0',str_note:'Supplied fictional existing parent. Clinical eligibility for this completed contact-table transcription is already confirmed by the responsible clinician; no diagnosis is selected here.'})}
export const tbContactForm=(chart:string,condition:string)=>cihTbContactForms.get().find(p=>p.chart===chart&&p.condition===condition)
export function saveTbContactForm(chart:string,condition:string,values:Record<string,string>){
 const parent=cihHealthIssueRecords(null,chart).find(r=>r.id_health_issue===condition)
 if(chart!=='900173'||condition!==TB_INDEX_CONDITION||!parent||!paperDate(values.infectiousStart??''))return false
 for(let i=0;i<4;i++){
  const fields=['name','address','dob','phn','sex','lastExposure','priority','tst1','tst2','cxr'].map(k=>values[k+'-'+i]??'')
  if(!fields.some(Boolean))continue
  if(!fields[0]||fields[2]&&!paperDate(fields[2])||fields[3]&&!/^\d{10}$/.test(fields[3])||fields[5]&&!paperDate(fields[5])||fields[6]&&!['H','M','L'].includes(fields[6])||fields.slice(7).some(v=>v&&!['Y','N'].includes(v)))return false
 }
 const prior=tbContactForm(chart,condition),pdf=trainingTextPdf(['Follow-up Contact Assessment - Tuberculosis Control','LOCAL TRAINING TRANSCRIPTION',chart,condition,'Infectious Period Start: '+values.infectiousStart,'Index PHN: not supplied; not invented',...Object.entries(values).map(([k,v])=>k+': '+v),'Only the upper captured header and four fully visible rows are reproduced. Unseen lower approved-template fields remain unprovided.'].join('\n'))
 cihTbContactForms.set(rows=>[...rows.filter(p=>p!==prior),{chart,condition,values:{...values},pdf,saves:(prior?.saves??0)+1}]);saveCihHealthIssue(chart,{...parent,num_attachments:'1'});return true
}
export function tbContactOutcomes(chart:string):Record<string,boolean|number>{
 if(chart!=='900173')return{}
 const parent=cihHealthIssueRecords(null,chart).find(r=>r.id_health_issue===TB_INDEX_CONDITION),p=tbContactForm(chart,TB_INDEX_CONDITION)
 const bound=!!p&&p.saves>0&&p.pdf.startsWith('%PDF-1.4')&&parent?.num_attachments==='1'&&parent.str_problem_code==='010'&&parent.str_problem_name==='TUBERCULOSIS - PRIMARY INFECTION'&&parent.str_certainty==='Confirmed'&&!parent.str_icd_system&&parent.dtm_start==='2026.09.18'
 const expected=[['TRAINING CONTACT ONE','123 TRAINING ROAD','1980-01-01','9999990273','F','2026-09-17','H','Y','',''],['TRAINING CONTACT TWO','123 TRAINING ROAD','1981-02-02','9999990274','M','2026-09-17','M','Y','Y','Y']]
 return {cihTbInfectiousPeriodSaved:bound&&p!.values.infectiousStart==='2026/09/01',cihTbContactRowsSaved:bound&&p!.values.infectiousStart==='2026/09/01'&&expected.every((values,i)=>['name','address','dob','phn','sex','lastExposure','priority','tst1','tst2','cxr'].every((key,j)=>(p!.values[key+'-'+i]??'')===values[j]))&&[2,3].every(i=>!Object.entries(p!.values).some(([k,v])=>k.endsWith('-'+i)&&!!v)),cihTbContactPdfSaved:bound,cihTbContactParentRetained:!!parent&&parent.str_problem_code==='010'&&parent.dtm_start==='2026.09.18',cihTbContactAttachmentCount:Number(parent?.num_attachments??0)}
}
