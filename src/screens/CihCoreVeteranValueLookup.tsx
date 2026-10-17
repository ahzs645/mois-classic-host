import {useState} from 'react'
import {usePatient} from '../data/patient-context'
import {PBButton,PBDataWindow,PBInput,PBPatientBand} from '../pb'
import {ModalWindow} from './dialogKit'

/** Source24814655/70479559: the supplied Y/N/U dictionary, with the actual
 * open chart identity and a filter. No status is selected or saved by opening. */
export function CihCoreVeteranValueLookup({onPick,onClose}:{onPick:(value:string)=>void;onClose:()=>void}){
 const patient=usePatient()
 const [filter,setFilter]=useState(''),[current,setCurrent]=useState(0)
 const rows=[{value:'Y',description:'Yes'},{value:'N',description:'No'},{value:'U',description:'Unknown/not asked'}].filter(row=>`${row.value} ${row.description}`.toUpperCase().includes(filter.trim().toUpperCase()))
 const pick=()=>{if(rows[current]){onPick(rows[current].value);onClose()}}
 return <ModalWindow id="cih-core-veteran-values" title="Value Set List" onClose={onClose} zIndex={102} windowStyle={{width:740,height:310}}>
  <PBPatientBand layout="grid" style={{display:'grid',gridTemplateColumns:'85px minmax(180px,1fr) 200px 75px 145px',background:'linear-gradient(#076ba7,#4ab6d8)',color:'#fff',padding:'4px',flex:'none'}} cells={[
   {label:'CHART NO.',value:patient.chart},{label:'PATIENT (F/M/L)',value:[patient.first,patient.middle,patient.last].filter(Boolean).join(' ')},{label:'DATE OF BIRTH',value:patient.dob},{label:'GENDER',value:patient.gender},{label:'PERSONAL HEALTH NO.',value:patient.bchn??''}
  ]}/>
  <div style={{padding:'5px 4px',borderBottom:'1px solid #888'}}>Yes No Unknown/not Asked <span style={{color:'var(--pb-text-dim)',marginLeft:8}}>Yes, No, Or Unknown/not Asked</span></div>
  <div style={{padding:'3px 16px',background:'var(--pb-face)'}}><PBInput aria-label="Filter Veteran values" w="100%" value={filter} data-tutorial-id="host.mois.field.cih-core-veteran-filter" onChange={event=>{setFilter(event.target.value);setCurrent(0)}}/></div>
  <PBDataWindow rows={rows} current={current} onCurrentChange={setCurrent} rowTutorialId={r=>'host.mois.row.cih-core-veteran-'+r.value.toLowerCase()} onActivate={r=>{onPick(r.value);onClose()}} columns={[{key:'value',header:'Value',width:290},{key:'description',header:'Description'}]}/>
  <div className="pb-row" style={{justifyContent:'center',gap:12,padding:10}}><PBButton command="cih-core-veteran-ok" disabled={!rows[current]} onClick={pick}>Ok</PBButton><PBButton command="cih-core-veteran-cancel" onClick={onClose}>Cancel</PBButton></div>
 </ModalWindow>
}
