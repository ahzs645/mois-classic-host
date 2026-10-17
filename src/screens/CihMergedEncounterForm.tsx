import { useState } from 'react'
import { PBButton,PBInput,PBRadio,PBTabs,PBTextArea } from '../pb'
import { cihMergedForms } from '../data/cihMergedForms'
import { useScreenReport } from '../host/screen-state'
import { registerAreaWindow,type AreaWindowProps } from './areaWindowRegistry'
import { WorkspaceDialogFrame } from './WorkspaceDialogFrame'
/** Source186031167: HTN Physiology and five tabs, not a fabricated complete
 * hypertension questionnaire. Missing clinical answers remain blank. */
function CihMergedEncounterForm({close}:AreaWindowProps){
 const state=cihMergedForms.use(),[tab,setTab]=useState('Physiology')
 useScreenReport({cihMergedFormRetained:state.enabled&&!!state.comment,cihMergedPrepopulationMissing:['Investigation','Review','Information'].includes(tab),cihMergedInvestigationViewed:state.investigationViewed,cihMergedReviewViewed:state.reviewViewed,cihMergedInformationViewed:state.informationViewed})
 return <WorkspaceDialogFrame id="cih-merged-encounter-form" title="Encounter Form" width={872} height={620} zIndex={96} controls={false} onClose={close} style={{background:'#fff'}}>
  <div style={{background:'#888',color:'#fff',fontWeight:700,padding:5}}>Hypertension Encounter Template</div><div className="pb-row" style={{background:'#cce1f9',padding:3,gap:8}}><span>Save</span><span>Refresh</span><span>Flow Sheet</span><PBButton command="cih-merged-form-close" onClick={close}>Close/Exit</PBButton></div>
  <div className="pb-row" style={{padding:'18px 8px',gap:16}}><span>Enc #: {state.encounter}</span><span>Attending: TRAINING CLINICIAN</span><span>Create by: TRAINING ARCHIVE</span><span>Date: 2026.07.14</span></div>
  <PBTabs tabs={['Physiology','Medications','Investigation','Review','Information']} active={tab} onChange={value=>{setTab(value);cihMergedForms.set(s=>({...s,opened:true,investigationViewed:s.investigationViewed||value==='Investigation',reviewViewed:s.reviewViewed||value==='Review',informationViewed:s.informationViewed||value==='Information'}))}}>
   {tab==='Physiology'?<div style={{padding:5,flex:1,background:'#eee'}}><div style={{border:'1px solid #999',padding:5,fontWeight:700}}>Physiological / Self Management</div>{['Sodium Intake?','Alcohol Consumption?','Activity Level*?','Self Management Goals?','Smoking Cessation?'].map((label,index)=><div key={label} className="pb-row" style={{padding:5,borderBottom:'1px solid #ddd',gap:8}}><span style={{width:140}}>{label}</span><PBRadio name={`merged-${index}`} label="Yes" checked={false} disabled/><PBRadio name={`merged-${index}`} label="No" checked={false} disabled/><PBInput w={400} value="" readOnly/></div>)}<p>* Should be at least30 minutes,5 days per week.<br/>** Tried or not suitable.</p><PBTextArea value={state.comment} readOnly data-tutorial-id="host.mois.field.cih-merged-retained-comment" style={{width:'100%',height:74}}/><p>Retained fictional reference. Unassessed answers remain blank.</p></div>:<div style={{padding:12,flex:1}}>{tab==='Medications'?<p>The supplied archived case includes no medication-page payload. No questionnaire content or clinical answers are invented.</p>:<><p>This merged-source view has no prepopulated {tab} data.</p>{tab==='Investigation'&&<p>The preserved measure remains in the Patient Chart Measures folder.</p>}</>}</div>}
  </PBTabs>
 </WorkspaceDialogFrame>
}
registerAreaWindow('cih-merged-encounter-form',CihMergedEncounterForm)
