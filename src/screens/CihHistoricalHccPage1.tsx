import {useState} from 'react'
import {usePatient} from '../data/patient-context'
import {useDeterminants} from '../data/determinants'
import {useScreenReport} from '../host/screen-state'
import {PBButton,PBInput,PBSelect} from '../pb'
import {HCC_HISTORICAL_CHART,historicalHccDraft,type HistoricalHccDraft} from '../data/cih-hcc-historical-contract'
import './cih-hcc-historical-page1.css'
/** Only the visible Page1 viewport in attachment81005790 is available. */
export function CihHistoricalHccPage1({formId,encounter,initial,onSave,onClose}:{formId:string;encounter:string;initial:Record<string,unknown>;onSave:(draft:HistoricalHccDraft)=>void;onClose:()=>void}) {
 const patient=usePatient(),[createdBy,setCreatedBy]=useState(typeof initial.createdBy==='string'?initial.createdBy:''),[dateCreated,setDateCreated]=useState(typeof initial.dateCreated==='string'?initial.dateCreated.replaceAll('-','.'):'')
 const [dirty,setDirty]=useState(false),[error,setError]=useState('')
 const determinants=useDeterminants(patient.chart),housing=determinants.observations.filter(row=>['CURRENT LIVING ARRANGEMENT','HOUSING TENURE','PRECARIOUS LIVING CONDITIONS'].includes(row.name)),occupants=determinants.saved.occupants??[]
 const disabled=patient.chart!==HCC_HISTORICAL_CHART
 useScreenReport({dialog:'cih-hcc-historical-page1',cihHistoricalHccPage1Open:true,cihHistoricalHccPage1Dirty:dirty,cihHistoricalHccPage2Available:false})
 const save=()=>{const draft=historicalHccDraft(patient.chart,encounter,formId,createdBy,dateCreated);if(!draft){setError('Enter the supplied author and a valid Date Created on this fictional chart.');return}onSave(draft);setDirty(false);setError('')}
 return <>
  <div className="pb-hcc110-scroll" data-tutorial-id="host.mois.cih-hcc-historical-page1">
   <div className="pb-hcc110-form">
    <h2>Initial Client Assessment for Home Based Services</h2>
    <div className="pb-hcc110-patient">{[['Chart:',patient.chart],['Patient name:',patient.full],['Born',[patient.dob,patient.age?patient.age+' years':''].filter(Boolean).join(' ')],['Gender',patient.gender??''],['Health no:',patient.bchn??''],['Preferred phone:',patient.phone]].map(([label,value])=><div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
    <div className="pb-hcc110-pages"><span aria-current="page">◯ Client Demographics &amp; Service Request Details ›</span><button disabled title="The supplied historical capture does not show Client Assessment">◯ Client Assessment</button></div>
    <div className="pb-hcc110-fields">
     <label><span>Created By</span><PBInput value={createdBy} disabled={disabled} data-tutorial-id="host.mois.field.cih-hcc110-created-by" onChange={e=>{setCreatedBy(e.target.value);setDirty(true)}}/></label>
     <label><span>Service Location</span><PBSelect value="" options={['']} disabled title="Historical location dictionary unprovided"/></label>
     <label><span>Date Created <b className="pb-hcc110-required">*</b></span><PBInput value={dateCreated} disabled={disabled} data-tutorial-id="host.mois.field.cih-hcc110-date-created" onChange={e=>{setDateCreated(e.target.value);setDirty(true)}}/></label>
    </div>
    <div className="pb-hcc110-section">Client Demographics <span aria-hidden>↻</span></div>
    <div className="pb-hcc110-fields">
     <label><span>Relationship Status</span><PBInput value={patient.relationshipStatus??''} readOnly disabled title="Historical relationship selection dictionary unprovided"/></label>
     <label><span>Client Contacts / Associated Parties</span><span><PBButton disabled title="Historical contact selector and options are unprovided">☷ Select contacts</PBButton></span></label>
    </div>
    <table className="pb-hcc110-table"><thead><tr>{['Name','Relationship','Role','Phones','Address'].map(label=><th key={label}>{label}</th>)}</tr></thead><tbody/></table>
    <div className="pb-hcc110-empty"><span>Housing Status <span aria-hidden>↶</span></span><span>{housing.length?'':'No matching items in chart'}</span></div>
    <table className="pb-hcc110-table"><thead><tr>{['Collected','Name','Most Recent Value'].map(label=><th key={label}>{label}</th>)}</tr></thead><tbody>{housing.map((row,index)=><tr key={row.sourceId??index}><td>{row.collected}</td><td>{row.name}</td><td>{row.value}</td></tr>)}</tbody></table>
    <div className="pb-hcc110-empty"><span>Who Lives with Me</span><span>{occupants.length?occupants.map(row=><span key={row.key}>{row.relationship??''} {row.quantity??''}<br/></span>):'No matching items in chart'}</span></div>
   </div>
  </div>
  <div className="pb-hcc110-training"><span>Historical 1.1.0 · Unapproved training replica · Visible Page 1 only</span><span>No clinical answers or NMOs recorded.</span><PBButton command="cih-hcc110-save" disabled={disabled} onClick={save}>Save local draft</PBButton><PBButton command="cih-hcc110-close" onClick={onClose}>Close</PBButton></div>
  {error&&<p role="alert">{error}</p>}
 </>
}
