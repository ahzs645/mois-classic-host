import {ModalWindow} from './dialogKit'
import {useState} from 'react'
import {usePatient} from '../data/patient-context'
import {cihTbContactForms,TB_INDEX_CONDITION,saveTbContactForm,tbContactOutcomes} from '../data/cih-tb-contact-tracing'
import {cihHealthIssueRecords,useCihHealthIssueState} from '../data/cih-health-issues'
import {useScreenReport} from '../host/screen-state'
import {PBInput,PBCheckbox,PBDataWindow,PBButton,PBBand,usePBInstrumentation} from '../pb'
import {MoisViewerWindow} from './MoisViewerWindow'
import {CihHealthConditionsFolder} from './CihHealthConditionsFolder'
export function CihTbIndexConditions(){
 const patient=usePatient(),instrumentation=usePBInstrumentation();cihTbContactForms.use();useCihHealthIssueState()
 const [condition,setCondition]=useState(''),[select,setSelect]=useState(false),[error,setError]=useState('')
 useScreenReport(tbContactOutcomes(patient.chart))
 const page=(values:Record<string,string>,onField:(key:string,value:string)=>void)=>{
  const input=(key:string)=><PBInput w="100%" value={values[key]??''} data-tutorial-id={'host.mois.field.tb-contact-'+key} style={{background:'transparent',border:0,height:22,fontSize:11}} onChange={event=>onField(key,event.target.value)}/>
  const head={background:'#ddd',border:'1px solid #999',fontSize:10},keys=['name','address','dob','phn','sex','lastExposure','priority','tst1','tst2','cxr']
  // The captured paper uses wider Name/Address columns and a narrow sex column.
  // Equal widths truncate the supplied contacts and change the original grouping.
  const widths=[16,20,10.5,9.5,4,12.5,9.5,6,6,6]
  return <div style={{padding:10,background:'white',fontFamily:'Arial'}}>
   <h3 style={{textAlign:'center',fontSize:16,fontWeight:700,margin:'18px 0 24px'}}>Follow-up Contact Assessment – Tuberculosis Control</h3>
   <div style={{display:'grid',gridTemplateColumns:'45% 28% 27%',border:'1px solid #555',fontSize:10,fontWeight:700,marginBottom:7}}>
    <div style={{display:'flex',alignItems:'center',borderRight:'1px solid #555'}}><span style={{padding:4,borderRight:'1px solid #555'}}>Index Case:</span><span style={{flex:1,padding:4,background:'#ffffa0'}}>PHN:</span></div>
    <div style={{borderRight:'1px solid #555',padding:'2px 4px'}}>Infectious Period Start:<div style={{display:'flex',alignItems:'center',gap:3}}><small>(YYYY/MM/DD)</small>{input('infectiousStart')}</div></div>
    <div style={{padding:'2px 4px'}}>DOB:<div style={{background:'#ffffa0',fontWeight:400}}><small>(YYYY/MM/DD)</small> {patient.dob.replaceAll('.','/')}</div></div>
   </div>
   <table style={{borderCollapse:'collapse',width:'100%',tableLayout:'fixed'}}>
    <colgroup>{widths.map((width,i)=><col key={keys[i]} style={{width:width+'%'}}/>)}</colgroup>
    <thead><tr>{['Name:','Address:','DOB: (YYYY/MM/DD)','PHN:','(M/F)','Last Date of Exposure (YYYY/MM/DD)','Contact priority (H, M, L)','TST1','TST2','Chest X-Ray'].map(label=><th key={label} style={{...head,height:38}}>{label}</th>)}</tr></thead>
    <tbody>{Array.from({length:4},(_,i)=><tr key={i}>{keys.map(key=><td key={key} style={{background:'#ffffa0',border:'1px solid #999',padding:0}}>{['tst1','tst2','cxr'].includes(key)?<div style={{display:'flex',justifyContent:'center'}}><PBCheckbox checked={values[key+'-'+i]==='Y'} tutorialId={'host.mois.field.tb-contact-'+key+'-'+i} onChange={on=>onField(key+'-'+i,on?'Y':'N')}/></div>:input(key+'-'+i)}</td>)}</tr>)}</tbody>
   </table>
   <div style={{fontSize:9,marginTop:8}}>LOCAL TRAINING TRANSCRIPTION</div>{error&&<div role="alert">{error}</div>}
  </div>
 }
 return <><CihHealthConditionsFolder sourceProfile="rcd" onSourceAttachment={record=>{if(record.id_health_issue===TB_INDEX_CONDITION){if(cihTbContactForms.get().some(p=>p.chart===patient.chart&&p.condition===TB_INDEX_CONDITION))setCondition(TB_INDEX_CONDITION);else setSelect(true)}}}/>{select&&<ModalWindow id="tb-contact-select-form" title="Add Attachment" onClose={()=>setSelect(false)} windowStyle={{width:760,height:420}}><PBBand>Forms</PBBand><PBDataWindow rows={[{title:'TB Contact Tracing Form'}]} columns={[{key:'title',header:'Form / Letter'}]} current={0} rowTutorialId={()=>'host.mois.row.tb-contact-tracing-form'} style={{flex:1}}/><div className="pb-row" style={{padding:10,gap:8,justifyContent:'flex-end'}}><PBButton command="tb-contact-form-select" onClick={()=>{setSelect(false);setCondition(TB_INDEX_CONDITION)}}>OK</PBButton><PBButton command="tb-contact-form-cancel" onClick={()=>setSelect(false)}>Cancel</PBButton></div></ModalWindow>}{condition&&<MoisViewerWindow key={condition} form="TB Contact Tracing Form" fileName="TB-CONTACT-TRAINING.pdf" embedded illustrative neutralPage={page} onClose={()=>{instrumentation?.report('closeDialog');setCondition('')}} onSourceSave={values=>{const saved=saveTbContactForm(patient.chart,condition,values);setError(saved?'':'Retain this chart’s actual Condition and enter the supplied infectious-period date and valid documented row fields.');return saved}}/>}</>
}
