import {useState} from 'react'
import {PBButton,PBCheckbox,PBInput,PBPatientBand,PBRadio} from '../pb'
import {ModalWindow} from './dialogKit'
import {usePatient} from '../data/patient-context'
import {useScreenReport} from '../host/screen-state'
import {EPDS_NATIVE,epdsNativeResult,saveEpdsCalculator,type EpdsAnswers,type EpdsBinding} from '../data/cih-epds-native'

export function CihEpdsCalculator({parentId,encounter,binding,initial,locked,onSaved,close}:{parentId:string;encounter:string;binding:EpdsBinding;initial:EpdsAnswers;locked:boolean;onSaved:(values:Record<string,string>)=>void;close:()=>void}){
 const p=usePatient(),[answers,setAnswers]=useState(initial),[allow,setAllow]=useState(false),[saved,setSaved]=useState(false),[warning,setWarning]=useState(false)
 const result=epdsNativeResult(answers)
 useScreenReport({cihEpds105Complete:!!result,cihEpds105Total:result?.total??'',cihEpds105Response10:result?.response10??'',cihEpds105CalculatorSaved:saved,cihEpds105AllowOtherUsers:allow})
 return <ModalWindow id="cih-epds105-calculator" title="EPDS — EDINBURGH POSTNATAL DEPRESSION SCALE" zIndex={108} onClose={close} windowStyle={{width:1040,height:730,maxWidth:'100%',maxHeight:'100%'}}>
  <PBPatientBand layout="inline" cells={[{label:'CHART NO.',value:p.chart},{label:'PATIENT',value:`${p.first} ${p.last}`},{label:'ENCOUNTER',value:encounter}]}/>
  <div style={{padding:6,background:'#eee',fontSize:12}}>Captured native form105 · Answer each question using the supplied fictional responses. The January2014 caller procedure uses the verified later native answer contract. No clinical interpretation is computed.</div>
  <div style={{padding:6}}><PBCheckbox label="Allow Other Users" checked={allow} disabled={locked} tutorialId="host.mois.field.cih-epds105-allow-other-users" onChange={checked=>{setAllow(checked);setSaved(false)}}/></div>
  <div style={{flex:1,overflowY:'auto',background:'#fff',padding:12,display:'grid',gridTemplateColumns:'1fr 1fr',gap:15}}>{EPDS_NATIVE.questions.map(question=><div key={question.field}><b>{question.label}</b>{question.options.map(option=><div key={option.value}><PBRadio name={question.field} label={option.label} checked={answers[question.field]===option.value} disabled={locked} tutorialId={`host.mois.field.cih-epds105-${question.field}-${option.value}`} onChange={()=>{setAnswers(old=>({...old,[question.field]:option.value}));setSaved(false);setWarning(false)}}/></div>)}</div>)}</div>
  <div style={{padding:8,display:'flex',alignItems:'center',gap:8}}><b>Score:</b><PBInput w={70} readOnly value={result?.total??''} data-tutorial-id="host.mois.field.cih-epds105-total"/>{warning&&<span role="alert">Complete all ten responses, retain the source permission setting and use the parent encounter before saving.</span>}</div>
  <div style={{padding:8,background:'#0064a0',display:'flex',justifyContent:'flex-end',gap:8}}><PBButton command="cih-epds105-save" disabled={locked} onClick={()=>{const values=saveEpdsCalculator(p.chart,encounter,parentId,binding,answers,allow,locked);if(!values){setWarning(true);return}onSaved(values);setSaved(true);setWarning(false)}}>Save Form</PBButton><PBButton command="cih-epds105-close" onClick={close}>Close Form</PBButton></div>
 </ModalWindow>
}
