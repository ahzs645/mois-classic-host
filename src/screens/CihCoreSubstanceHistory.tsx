import {isNhvcSopSource} from '../data/cih-nhvc-sop-source'
import {cihProgrammeProfile} from '../data/cih-programme-source'
import {useState} from 'react'
import {useCihCoreSubstanceForms,CIH_CORE_SUBSTANCE_TITLE,type CihCoreSubstanceAnswers} from '../data/cih-core-substance-form'
import {coreDatasetKind} from '../data/cih-core-datasets'
import {usePatient} from '../data/patient-context'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {PBButton,PBCheckbox,PBPatientBand,PBTextArea,PBRadio,PBInput} from '../pb'
import {ModalWindow} from './dialogKit'
import {registerAreaWindow,type AreaWindowProps} from './areaWindowRegistry'
function CoreSubstanceHistory({args,close}:AreaWindowProps){
 const patient=usePatient(),area=useEncounterSession(),[forms,setForms]=useCihCoreSubstanceForms(patient.chart)
 const [id]=useState(typeof args.formId==='string'?args.formId:'cih-core-substance-'+(forms.length+1)),existing=forms.find(f=>f.id===id)
 const [unknown,setUnknown]=useState(existing?.unknownNotAsked??false),[answers,setAnswers]=useState<CihCoreSubstanceAnswers>(existing?.answers??{}),[signed,setSigned]=useState(existing?.signed??false),[dirty,setDirty]=useState(!existing),[signing,setSigning]=useState(false),[reason,setReason]=useState(''),[required,setRequired]=useState(false),[history,setHistory]=useState(existing?.history??[]),[alcoholOpen,setAlcoholOpen]=useState(false)
 const saved=forms.find(f=>f.id===id),encounter=typeof args.encounter==='string'?args.encounter:area.activeEncounter
 const retained=!!saved&&!dirty&&saved.chart===patient.chart&&!!saved.encounter,provided=saved?.answers
 useScreenReport({dialog:signing?'cih-core-substance-sign':'cih-core-substance-form',cihCoreSubstanceUnknownSaved:retained&&saved?.unknownNotAsked===true,cihCoreSubstanceUnknownSigned:retained&&saved?.unknownNotAsked&&saved?.signed,cihCoreSubstanceDetailsUnprovided:!!saved&&saved?.unknownNotAsked&&!saved?.answers,cihCoreSubstanceRequired:required,cihCoreSubstanceResponsesSaved:retained&&!saved?.unknownNotAsked&&provided?.noUse30Days==='No'&&provided.residentialTreatment==='Yes',cihCoreAlcoholProvidedSaved:retained&&provided?.alcoholCurrent===true&&provided.alcoholPrimary==='Yes'&&provided.alcoholLast30==='Yes'&&provided.alcoholDays==='2'&&provided.alcoholAverage==='1',cihCoreAlcoholUnexportedChoicesBlank:retained&&!!provided&&Object.keys(provided).every(k=>['noUse30Days','residentialTreatment','alcoholCurrent','alcoholPrimary','alcoholLast30','alcoholDays','alcoholAverage'].includes(k))})
 const change=(patch:Partial<CihCoreSubstanceAnswers>)=>{setAnswers(a=>({...a,...patch}));setDirty(true);setRequired(false)}
 const valid=()=>!!encounter&&(unknown||!!answers.noUse30Days&&!!answers.residentialTreatment)
 const save=()=>{if((coreDatasetKind(patient.chart)!=='mhsu'&&!(patient.chart==='900235'&&isNhvcSopSource(patient.chart))&&!cihProgrammeProfile(patient.chart)?.kind.startsWith('icy'))||!encounter||!valid()){setRequired(true);return}const nextHistory=[...history,{action:'Save Form' as const}];setForms(all=>all.filter(f=>f.id!==id).concat({id,chart:patient.chart,encounter,unknownNotAsked:unknown,...(!unknown?{answers:{...answers}}:{}),signed,history:nextHistory}));setHistory(nextHistory);setDirty(false);setRequired(false)}
 const yesNo=(key:'noUse30Days'|'residentialTreatment'|'alcoholPrimary'|'alcoholLast30',label:string)=><div className='pb-row' style={{gap:12,padding:5}}><span style={{width:290}}>{label}</span>{(['Yes','No'] as const).map(value=><PBRadio key={value} name={'core-substance-'+key} label={value} checked={answers[key]===value} disabled={unknown||signed} tutorialId={'host.mois.field.cih-core-substance-'+key+'-'+value.toLowerCase()} onChange={()=>change({[key]:value})}/>)}</div>
 return <ModalWindow id='cih-core-substance-form' title='Substance Use History (v1)' onClose={close} zIndex={96} windowStyle={{width:1000,height:700}}>
  <PBPatientBand layout='inline' cells={[{label:'CHART NO.',value:patient.chart},{label:'PATIENT (F/M/L)',value:patient.full},{label:'DATE OF BIRTH',value:patient.dob??''}]}/>
  <div style={{padding:8,background:'#ddf'}}>{patient.chart==='900235'?'Archived NHVC MHSU SOP108496806 · Reused inspected Substance Use History v1 controls; only explicit unknown/not asked supplied':'Core Data Set MHSU 24806990 · Historical source v1 · Supplied responses only'}</div>
  <div style={{padding:12,flex:1,overflow:'auto'}}><div style={{background:'#bdd6ef',padding:5,fontWeight:700}}>ASSESSMENT</div>
   <PBCheckbox label='Substance use unknown/not asked' checked={unknown} disabled={signed} tutorialId='host.mois.field.cih-core-substance-unknown' onChange={checked=>{setUnknown(checked);setDirty(true);setRequired(false)}}/>
   <div style={{padding:8}}>Source instruction: if unknown or not asked, check this box and do not continue.</div>
   {yesNo('noUse30Days','Have not used any substance in the past 30 days')}{yesNo('residentialTreatment','Client accessed residential treatment')}
   <PBButton bare command='cih-core-alcohol-expand' onClick={()=>setAlcoholOpen(v=>!v)}>ALCOHOL</PBButton>
   {alcoholOpen&&<div><PBCheckbox label='Current Use — Yes' checked={answers.alcoholCurrent===true} disabled={unknown||signed} tutorialId='host.mois.field.cih-core-substance-alcohol-current' onChange={value=>change({alcoholCurrent:value})}/>{yesNo('alcoholPrimary','Primary Drug of choice')}{yesNo('alcoholLast30','Have used in the last 30 days')}<div className='pb-row'><span style={{width:300}}>Number of days used</span><PBInput w={100} disabled={unknown||signed} value={answers.alcoholDays??''} data-tutorial-id='host.mois.field.cih-core-substance-alcohol-days' onChange={e=>change({alcoholDays:e.target.value})}/></div><div className='pb-row'><span style={{width:300}}>Average number of drinks per day over the last 30 days</span><PBInput w={100} disabled={unknown||signed} value={answers.alcoholAverage??''} data-tutorial-id='host.mois.field.cih-core-substance-alcohol-average' onChange={e=>change({alcoholAverage:e.target.value})}/></div><fieldset disabled><legend>Source dropdowns — option dictionaries unprovided</legend>Pattern of use · Intake method · Sharing needles · State of change · Stage of use · Substance source</fieldset></div>}
   <div style={{padding:8}}>BENZODIAZEPINE · COCAINE — further questions and option dictionaries are not exported by this page. A partial supplied response exercise does not attest a completed assessment.</div>
   {required&&<p role='alert'>An active encounter and an explicit unknown/notasked response or both supplied assessment responses are required.</p>}
  </div>
  <div className='pb-row' style={{padding:8,gap:8,background:'#176294'}}><PBButton command='cih-core-substance-sign' disabled={signed} onClick={()=>{if(!valid()){setRequired(true);return}setSigning(true);setReason('')}}>Sign Form</PBButton><PBButton command='cih-core-substance-save' onClick={save}>Save Form</PBButton><PBButton command='cih-core-substance-close' onClick={close}>Close Form</PBButton></div>
  {signing&&<ModalWindow id='cih-core-substance-sign' title='Sign Form' onClose={()=>setSigning(false)} zIndex={106} windowStyle={{width:470,height:240}}><PBTextArea rows={3} value={reason} data-tutorial-id='host.mois.field.cih-core-substance-reason' onChange={e=>setReason(e.target.value)}/><PBButton command='cih-core-substance-sign-continue' disabled={!reason.trim()} onClick={()=>{setSigned(true);setHistory(h=>h.concat({action:'Sign Form',reason}));setDirty(true);setSigning(false)}}>Continue</PBButton></ModalWindow>}
 </ModalWindow>
}
registerAreaWindow('cih-core-substance-history',CoreSubstanceHistory)
export const cihCoreSubstanceCatalogRow={type:'ENCOUNTER FORMS',name:CIH_CORE_SUBSTANCE_TITLE,version:'1'}
