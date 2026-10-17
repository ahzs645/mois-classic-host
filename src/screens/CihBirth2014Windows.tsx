import {birthAai2014FamilyOutcomes} from '../data/cih-birth-aai2014-family'
import {isBirthAai2014Family} from '../data/cih-aai2014-complements'
import {useCihAai2014} from '../data/cihAai2014'
import {useCihCurrentRisks} from '../data/cih-current-risk-records'
import {useCihRows} from './cih-demographics-session'
import {useOpenWindow} from './areaWindowRegistry'
import {useState} from 'react'
import configs from '../data/cih-birth2014-configs.json'
import {CihSourceDynamicForm,type CihDynamicFormConfig} from './cih-dynamic-form'
import {registerAreaWindow} from './areaWindowRegistry'
import {registerCihDynamicSourceChoice,registerCihDynamicFormChoice,useCihSourceDynamicForms} from '../data/cih-dynamic-form-session'
import {useSessionState} from '../host/screen-windows'
import {EMPTY_SESSION,type EncounterSession} from '../host/encounterArea'
import {birth2014Profile,birth2014Outcomes,BIRTH2014_MOTHER,BIRTH2014_BABY,BIRTH2014_MISCARRIAGE} from '../data/cih-birth2014-source'
import {cihFamilyStore} from '../data/cih-family-history'
import {cihHealthIssueRecords,useCihHealthIssueState,saveCihHealthIssue} from '../data/cih-health-issues'
import {useScreenReport} from '../host/screen-state'
import {usePatient,ChartHeaderIdentity} from '../data/patient-context'
import {PBButton,PBViewHeader,PBDataWindow,PBLookup,PBInput,PBTextArea} from '../pb'
import {ModalWindow} from './dialogKit'
import type {MoisRecord} from '../data/charts'
for(const config of configs){const window='cih-'+config.formType+'-form';registerCihDynamicFormChoice(config.catalogWindowId,window,config.formType,config.title);registerCihDynamicSourceChoice(config.catalogWindowId,config.title,'Historical September2014 birth documentation','Original pictured compact fields; clinician-provided facts only');registerAreaWindow(window,props=><CihSourceDynamicForm {...props} config={config as unknown as CihDynamicFormConfig}/>)}
export function CihBirth2014Bridge(){
 birth2014Profile.use();cihFamilyStore.use();useCihHealthIssueState()
 const [mother]=useCihSourceDynamicForms(BIRTH2014_MOTHER,'2014-captured-maternal-birth'),[baby]=useCihSourceDynamicForms(BIRTH2014_BABY,'2014-captured-baby-birth')
 const [ms]=useSessionState<EncounterSession>('encounters:'+BIRTH2014_MOTHER,EMPTY_SESSION),[bs]=useSessionState<EncounterSession>('encounters:'+BIRTH2014_BABY,EMPTY_SESSION)
 useCihAai2014();useCihCurrentRisks();useCihRows(BIRTH2014_MOTHER,'connection',[]);useCihRows(BIRTH2014_BABY,'connection',[]);const open=useOpenWindow()
 useScreenReport(birth2014Outcomes(mother,baby,ms,bs));useScreenReport(birthAai2014FamilyOutcomes(mother,baby,ms,bs));return isBirthAai2014Family()?<PBButton command="cih-birth-aai2014-open" style={{position:'absolute',top:150,right:12,zIndex:30}} onClick={()=>open('cih-birth-aai2014-dialogue')}>Aboriginal Information — supplied2014 family facts</PBButton>:null
}
/** Original18285245 supplies one literal historical6320 tuple; no modern diagnosis dictionary or canonical normalization is inferred. */
export function CihBirth2014Conditions(){
 const p=usePatient(),state=useCihHealthIssueState(),rows=cihHealthIssueRecords(null,p.chart,state),[draft,setDraft]=useState<MoisRecord|null>(null),[lookup,setLookup]=useState(false),[error,setError]=useState(false)
 const current=draft??rows[0],edit=(key:string,value:string)=>setDraft(old=>({...(old??current),[key]:value})),save=()=>{if(!draft)return;if(p.chart!==BIRTH2014_MOTHER||draft.str_problem_code!=='6320'||draft.str_problem_name!=='MISCARRIAGE'||!draft.dtm_start||!draft.dtm_end||!draft.str_note?.trim()||draft.str_certainty||draft.str_severity){setError(true);return}saveCihHealthIssue(p.chart,{...draft,id_chart:p.chart});setDraft(null);setError(false)}
 return <><PBViewHeader title="Condition — Historical2014" right={<ChartHeaderIdentity/>}/><div className="pb-cmdrow"><PBButton command="new-record" onClick={()=>{setDraft({id_health_issue:'cih-birth2014-miscarriage',id_chart:p.chart});setError(false)}}>New Record</PBButton><PBButton command="save" onClick={save}>Save</PBButton><PBButton command="refresh">Refresh</PBButton></div><div style={{padding:6}}>Literal historical6320 / MISCARRIAGE from original ICD9 column. Canonical equivalence is unverified. Enter only the clinician-supplied discharge documentation.</div><PBDataWindow rows={current?[current]:[]} columns={[{key:'dtm_start',header:'Start',width:110},{key:'dtm_end',header:'End',width:110},{key:'str_problem_code',header:'ICD9',width:70},{key:'str_problem_name',header:'Problem Name',width:350}]} rowTutorialId={row=>'host.mois.row.'+row.id_health_issue}/>{current&&<div style={{padding:12}}><div className="pb-row"><span>Start:</span><PBInput value={current.dtm_start??''} onChange={e=>edit('dtm_start',e.target.value)} data-tutorial-id="host.mois.field.cih-birth2014-condition-start"/><span>End:</span><PBInput value={current.dtm_end??''} onChange={e=>edit('dtm_end',e.target.value)} data-tutorial-id="host.mois.field.cih-birth2014-condition-end"/></div><div className="pb-row"><span>Problem Name:</span><PBLookup name="cih-birth2014-condition-problem" readOnly value={current.str_problem_name??''} onDots={()=>setLookup(true)}/></div><p>Comment:</p><PBTextArea rows={4} w={700} value={current.str_note??''} onChange={e=>edit('str_note',e.target.value)} data-tutorial-id="host.mois.field.cih-birth2014-condition-comment"/></div>}{error&&<div role="alert">Use the supplied mother chart, literal source condition, dates and comment. Clinical certainty and severity are not supplied.</div>}{lookup&&<ModalWindow id="cih-birth2014-condition-lookup" title="Historical ICD9 — captured source tuple" zIndex={96} windowStyle={{width:720,height:250}} onClose={()=>setLookup(false)}><PBDataWindow rows={[BIRTH2014_MISCARRIAGE]} current={0} columns={[{key:'code',header:'ICD9',width:100},{key:'description',header:'Description',width:300}]} rowTutorialId={()=>'host.mois.row.cih-birth2014-condition-6320'}/><p style={{padding:8}}>{BIRTH2014_MISCARRIAGE.provenance}</p><PBButton command="cih-birth2014-condition-select" onClick={()=>{setDraft(old=>({...(old??current),str_problem_code:'6320',str_icd:'6320',str_problem_name:'MISCARRIAGE',str_icd_system:'ICD9',str_code_source_page:'18285251',str_code_provenance:BIRTH2014_MISCARRIAGE.provenance,str_certainty:'',str_severity:''}));setLookup(false)}}>Ok</PBButton><PBButton command="cih-birth2014-condition-cancel" onClick={()=>setLookup(false)}>Cancel</PBButton></ModalWindow>}</>
}
