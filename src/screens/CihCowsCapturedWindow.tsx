import {useState} from 'react'
import {usePatient} from '../data/patient-context'
import {PBButton,PBCheckbox,PBInput,PBRadio} from '../pb'
import {useScreenReport} from '../host/screen-state'
import {DemographicModal} from './DemographicDialogs'
const questions=[['Resting pulse rate (Record Beats per Minute) Measured after patient is sitting or lying for one minute',['0 = pulse rate 80 or below','1 = pulse rate 81-100','2 = pulse rate 101-120','4 = pulse rate greater than 120']],['Sweating: Over past 1/2 hour not accounted for by room temperature or patient activity',['0 = no report of chills or flushing','1 = subjective report of chills or flushing','2 = flushed or observable moistness on face','3 = beads of sweat on brow or face','4 = sweat streaming off face']],['Restlessness observation during assessment',['0 = able to sit still','1 = reports difficulty sitting still, but is able to do so','3 = frequent shifting or extraneous movements of legs/arms','5 = Unable to sit still for more than a few seconds']],['Pupil Size',['0 = pupils pinned or normal size for room light','1 = pupils possibly larger than normal for room light','2 = pupils moderately dilated','5 = pupils so dilated that only the rim of the iris is visible']]] as const
/** 84885041 MOIS227Testing workbook (2.27.19) additionally supplies optional-edit/header/history chrome.
 * Its unchecked-default request and missing-history BUG remain evidence boundaries.
 * Source70457124 captures only this upper portion. The complete20986032 paper supplement is separate evidence; this window
 * preserves only the upper70457124 native capture, without invented lower geometry. */
export function CihCowsCapturedWindow({onClose}:{onClose:()=>void}){
 const patient=usePatient(),[answers,setAnswers]=useState<Record<number,string>>({}),[allowOthers,setAllowOthers]=useState(true)
 useScreenReport({cihCowsCapturedSurface:true,cihCowsCalculationAvailable:false,cihCowsReferenceAllowOthers:allowOthers,cihCowsAuthorizationGranted:false})
 const history=(label='…')=><div style={{background:'#e6e6e6',display:'flex',alignItems:'flex-start',justifyContent:'center'}}><PBButton disabled title="No prior form history was supplied" style={{color:'blue',border:0,background:'transparent'}}>{label}</PBButton></div>
 return <DemographicModal dialog="cih-cows-captured" title="Clinical Opiate Withdrawal Scale (v1)" width={790} height={680} onClose={onClose}>
  <div data-tutorial-id="host.mois.group.cih-cows-two-line-patient-header" style={{background:'linear-gradient(#00609d,#55b3db)',color:'white',height:70,flexShrink:0,padding:'4px 5px',boxSizing:'border-box',fontSize:11,lineHeight:'14px'}}>
   <div style={{display:'grid',gridTemplateColumns:'80px 160px 1fr'}}><div>CHART NO.<br/><b>{patient.chart}</b></div><div>PATIENT (F/M/L)<br/><b>{patient.first} {patient.last}</b></div><div>DATE OF BIRTH<br/><b>{patient.dob}</b></div></div>
   <div style={{display:'grid',gridTemplateColumns:'80px 74px 218px 1fr',marginTop:3}}><span/><div>GENDER<br/><b>{patient.gender}</b></div><div>PERSONAL HEALTH NO.<br/><span aria-label="COWS supplied health number"/></div><div>PREFERRED PHONE NUMBER<br/><span aria-label="COWS supplied preferred phone"/></div></div>
  </div>
  <div data-tutorial-id="host.mois.field.cih-cows-reference-metadata" style={{padding:'3px 8px',background:'#efefef',borderBottom:'1px solid #79b3db'}}>
   <div style={{display:'flex',alignItems:'center',gap:10}}><label>Form Date: <PBInput w={85} value="" readOnly aria-label="COWS form date"/></label><label>This form was created by: <PBInput w={170} value="" readOnly aria-label="COWS created by"/></label></div>
   <div style={{display:'flex',alignItems:'center',gap:80,marginTop:3}}><label>Provider: <PBInput w={170} value="" readOnly aria-label="COWS provider"/></label><PBCheckbox label="Allow other users to edit form" checked={allowOthers} onChange={setAllowOthers} tutorialId="host.mois.field.cih-cows-reference-allow-others"/></div>
  </div>
  <label style={{padding:'3px 8px',borderBottom:'1px solid #777'}}>Last Modified: <PBInput w={250} value="" readOnly aria-label="COWS last modified"/></label>
  <div style={{overflow:'auto',flex:1,background:'white'}}>
   <div style={{display:'grid',gridTemplateColumns:'1fr 170px',borderBottom:'1px solid #888'}}><div style={{color:'blue',padding:'3px 8px'}}>Clinical Opiate Withdrawal Scale (COWS)</div>{history('All')}</div>
   <div style={{display:'grid',gridTemplateColumns:'1fr 170px',background:'#c6c6c6'}}><label style={{padding:'2px 8px'}}>Buprenorphine Induction: <PBInput w={350} aria-label="Buprenorphine Induction"/></label>{history()}</div>
   <div style={{display:'grid',gridTemplateColumns:'1fr 170px',background:'#c6c6c6'}}><label style={{padding:'2px 8px'}}>Time of Observation: <PBInput w={70} aria-label="Time of Observation"/></label>{history()}</div>
   {questions.map(([title,choices],index)=><div key={title} style={{display:'grid',gridTemplateColumns:'1fr 170px',borderBottom:'1px solid #aaa'}}><fieldset style={{border:0,padding:'0 8px 2px',margin:0,['--pb-row-h' as string]:'15px'}}><legend style={{lineHeight:'15px'}}>{title}</legend>{choices.map(choice=><div key={choice} style={{height:15,lineHeight:'15px'}}><PBRadio label={choice} name={`cih-cows-domain-${index}`} checked={answers[index]===choice} onChange={()=>setAnswers(previous=>({...previous,[index]:choice}))}/></div>)}</fieldset>{history()}</div>)}
   <div style={{display:'grid',gridTemplateColumns:'1fr 170px'}}><div style={{padding:8}}>Bone or joint aches if patient was having pain previously, only the additional component attributed to opiate withdrawal is scored.<div>0 = not present</div><div>1 = mild diffuse discomfort</div><p>The capture ends during this domain. Remaining choices/questions are not reconstructed.</p></div>{history()}</div>
  </div>
  <div style={{display:'flex',gap:8,justifyContent:'flex-end',padding:7,background:'#00609d'}}><PBButton disabled>Save Form</PBButton><PBButton command="cih-cows-close" onClick={onClose}>Close Form</PBButton></div>
 </DemographicModal>
}
