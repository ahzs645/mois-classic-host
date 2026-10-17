import {useState} from 'react'
import {usePatient} from '../data/patient-context'
import {cihTbAdherencePapers,tbAdherenceFor,tbAdherenceOutcomes,validateTbAdherence,saveTbAdherence} from '../data/cih-tb-adherence'
import {useScreenReport} from '../host/screen-state'
import {PBInput,usePBInstrumentation} from '../pb'
import {useMedRows,type Med} from './medication-model'
import {MoisViewerWindow} from './MoisViewerWindow'
export function CihTbAdherenceWindow({med,onClose}:{med:Med;onClose:()=>void}){
 const patient=usePatient(),meds=useMedRows('ltm'),instrumentation=usePBInstrumentation();cihTbAdherencePapers.use()
 const [error,setError]=useState(''),paper=tbAdherenceFor(patient.chart,med.id)
 useScreenReport(tbAdherenceOutcomes(patient.chart,meds))
 const page=(values:Record<string,string>,onField:(key:string,value:string)=>void)=>{
  const cell=(key:string)=><td style={{background:'#ffffa0',border:'1px solid #a5a5a5',padding:0}}><PBInput w="100%" value={values[key]??''} data-tutorial-id={'host.mois.field.cih-tb-'+key} style={{background:'transparent',border:0,height:20,textAlign:'center'}} onChange={e=>onField(key,e.target.value)}/></td>
  const head={background:'#94b5d9',border:'1px solid #999',fontWeight:700,fontSize:14}
  return <div style={{padding:10,background:'white'}}><h3 style={{textAlign:'center'}}>Tuberculosis Medication Adherence Form</h3><div style={{marginBottom:8}}>{med.med}</div><table style={{borderCollapse:'collapse',width:'100%',tableLayout:'fixed'}}><thead><tr><th style={head}>Lot Number</th><th style={head}>Date Dispensed</th></tr></thead><tbody>{Array.from({length:14},(_,i)=><tr key={i}>{cell('dispense-lot-'+i)}{cell('dispense-date-'+i)}</tr>)}</tbody></table><table style={{borderCollapse:'collapse',width:'100%',tableLayout:'fixed',marginTop:14}}><thead><tr>{['Adherence Start date *','Adherence End Date *','Number of Days Taken'].map(h=><th key={h} style={head}>{h}</th>)}</tr></thead><tbody>{Array.from({length:14},(_,i)=><tr key={i}>{cell('adherence-start-'+i)}{cell('adherence-end-'+i)}{cell('adherence-taken-'+i)}</tr>)}</tbody></table><div style={{fontSize:11,marginTop:5}}>*Do not document overlapping dates. One medication type per form.</div>{error&&<div role="alert" style={{color:'#a00'}}>{error}</div>}</div>
 }
 return <MoisViewerWindow form="Tuberculosis Medication Adherence Form" fileName={paper?.filename??'TB-ADHERENCE-TRAINING.pdf'} embedded illustrative neutralPage={page} onClose={()=>{instrumentation?.report('closeDialog');onClose()}} onSourceSave={values=>{const warning=validateTbAdherence(values);if(warning){setError(warning);return false}const saved=saveTbAdherence(patient.chart,med.id,values,meds);setError(saved?'':'The actual supplied medication and its form must remain on this chart.');return saved}}/>
}
