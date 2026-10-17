import type {CSSProperties} from 'react'
import {PBCheckbox,PBInput,PBTextArea} from '../pb'

/** Complete two-page 2017 paper contract, CIH150930018 attachments153354364/365.
 * All clinical choices are transcription controls; blank does not mean negative. */
export function CihTbFullFollowUpForm({values,onField,patient}:{values:Record<string,string>;onField:(key:string,value:string)=>void;patient:{first:string;last:string;dob:string;gender:string}}){
 const band:CSSProperties={background:'#538fd0',color:'#fff',fontWeight:700,padding:'2px 4px',fontSize:10}
 const box:CSSProperties={border:'1px solid #999',padding:3,minWidth:0}
 const field=(key:string,label:string)=> <label style={{display:'block',minWidth:0}}>{label}<PBInput w="100%" value={values[key]??''} style={{height:17,fontSize:10,background:'#ffffa6',border:0,borderBottom:'1px solid #999'}} data-tutorial-id={'host.mois.field.cih-tb-paper-'+key} onChange={e=>onField(key,e.target.value)}/></label>
 const tick=(key:string,label:string)=> <div key={key}><PBCheckbox label={label} checked={values[key]==='Y'} tutorialId={'host.mois.field.cih-tb-paper-'+key} onChange={checked=>onField(key,checked?'Y':'')}/></div>
 const ticks=(prefix:string,labels:string[])=>labels.map((label,i)=>tick(prefix+i,label))
 const comment=(key:string,label='COMMENT:')=><label style={{display:'block'}}>{label}<PBTextArea rows={3} w="100%" value={values[key]??''} style={{background:'#ffffa6',fontSize:10}} data-tutorial-id={'host.mois.field.cih-tb-paper-'+key} onChange={e=>onField(key,e.target.value)}/></label>
 const reasons=[
  ['1. Doctor’s Referral',[['DOCTOR’S REFERRAL - SYMPTOMATIC','a. Symptomatic'],['DOCTOR’S REFERRAL - ABNORMAL IMAGING','b. Abnormal Imaging'],['DOCTOR’S REFERRAL - OPHTHALMOLOGY','c. Ophthalmology'],['DOCTOR’S REFERRAL - PRE-BIOLOGIC','d. Pre-biologic'],['DOCTOR’S REFERRAL - PROVINCIAL RENAL TB SCREENING','e. Provincial Renal TB Screening'],['DOCTOR’S REFERRAL - OTHER','f. Other']]],
  ['2. Contact',[['CONTACT - HIGH PRIORITY','a. High priority'],['CONTACT - MEDIUM PRIORITY','b. Medium priority'],['CONTACT - LOW PRIORITY','c. Low priority']]],
  ['3. School',[['SCHOOL','School']]],
  ['4. Employment',[['EMPLOYMENT - LCCF ADULT CARE','a. LCCF, Adult Care Employee'],['EMPLOYMENT - LCCF CHILD CARE','b. LCCF, Child Care Employee'],['EMPLOYMENT - HEALTH AUTHORITY HOSPITAL','c. Health Authority Employee (Hospital)'],['EMPLOYMENT - HEALTH AUTHORITY NON-HOSPITAL','d. Health Authority Employee (Non-Hospital)'],['EMPLOYMENT - PUBLIC SERVICE','e. Public Service Employee'],['EMPLOYMENT - SCHOOL BOARD','f. School Board Employee'],['EMPLOYMENT - PRIVATE HOME CARE','g. Private Home Care Centre Support Serv.'],['EMPLOYMENT - OTHER','h. Other']]],
  ['5. Facility Resident',[['FACILITY RESIDENT - EXTENDED CARE','a. Extended Care'],['FACILITY RESIDENT - ADULT RESIDENTIAL','b. Adult Residential Care (<60yrs)'],['FACILITY RESIDENT - OTHER','c. Other']]],
  ['6. Detox/Drug & Alcohol Treatment',[['DETOX/DRUG & ALCOHOL TREATMENT','Detox/Drug & Alcohol Treatment']]],
  ['7. Correctional Facility',[['CORRECTIONAL FACILITY','Correctional Facility']]],
  ['8. Immigration',[['IMMIGRATION','Immigration']]],
  ['9. Volunteer',[['VOLUNTEER - PRESCHOOL','a. Preschool'],['VOLUNTEER - OTHER','b. All other except preschool']]],
  ['10. Self-Referral',[['SELF-REFERRAL - SYMPTOMS','a. Symptoms'],['SELF-REFERRAL - HEALTHY','b. Healthy']]],
  ['11. TB Services for Aboriginal Communities (TBSAC)',[['TB SERVICES FOR ABORIGINAL COMMUNITIES','TBSAC']]],
  ['12. Other',[['OTHER','Other']]],
 ] as const
 const reason=(group:typeof reasons[number])=><section key={group[0]} style={{marginBottom:8}}><b>{group[0]}</b>{group[1].map(([value,label])=><div key={value}><PBCheckbox label={label} checked={values.reason===value} tutorialId={'host.mois.field.cih-tb-paper-reason-'+value.toLowerCase().replace(/[^a-z0-9]+/g,'-')} onChange={checked=>onField('reason',checked?value:'')}/></div>)}</section>
 return <div style={{background:'white',fontFamily:'Arial',fontSize:10,lineHeight:'14px',width:'100%',maxWidth:600,margin:'0 auto'}}>
  <section style={{padding:12,border:'1px solid #aaa',marginBottom:18}}>
   <div style={{color:'#1681b2',fontSize:17,fontWeight:700,margin:'10px 0 26px'}}>northern health <span style={{float:'right',fontSize:12}}>TB FOLLOW-UP FORM</span></div>
   <div style={{display:'grid',gridTemplateColumns:'1fr 1.3fr 1fr',gap:24,marginBottom:16}}>{field('date',"TODAY’S DATE (YYYY/MM/DD)")}{field('phn','PERSONAL HEALTH NUMBER (PHN)')}</div>
   <div style={band}>CLIENT INFORMATION</div>
   <div style={{...box,display:'grid',gridTemplateColumns:'1fr 1.1fr 1fr',gap:2}}><label>LAST NAME<div style={{background:'#ffffa6'}}>{patient.last}</div></label><label>GIVEN NAME(S)<div style={{background:'#ffffa6'}}>{patient.first}</div></label>{field('maidenName','MAIDEN NAME (IF APPLICABLE)')}</div>
   <div style={{...box,display:'grid',gridTemplateColumns:'2fr 1fr .6fr .6fr',gap:2}}>{field('address','FULL ADDRESS')}{field('city','CITY')}{field('province','PROVINCE')}{field('postalCode','POSTAL CODE')}</div>
   <div style={{...box,display:'grid',gridTemplateColumns:'1fr 2fr'}}><label>DATE OF BIRTH (YYYY/MM/DD)<div style={{background:'#ffffa6'}}>{patient.dob.replaceAll('.','/')}</div></label><span>GENDER&nbsp; <PBCheckbox label="M" checked={patient.gender==='M'} disabled/> <PBCheckbox label="F" checked={patient.gender==='F'} disabled/></span></div>
   <div style={band}>IMMIGRATION INFORMATION</div>
   <div style={{...box,display:'grid',gridTemplateColumns:'1fr 1fr',gap:3}}><div>Canadian Citizen? {tick('canadianYes','Yes')}{tick('canadianNo','No')}</div>{field('provinceBorn','Province Born In:')}{field('countryBorn','Country Born In:')}{field('countryLast','Country Last Resided:')}{field('arrivalDate','Arrival Date:')}{field('citizenshipDate','Date Canadian Citizenship Received (if known):')}</div>
   <div style={{...box,display:'grid',gridTemplateColumns:'1fr 1.5fr 1.5fr'}}><span>Immigration Status at Time of Arrival:</span><div>{ticks('immigration',[ 'Canadian-Born Canadian Citizen','Foreign-Born Canadian Citizen','Immigration Applicant Refugee','Minister’s Permit','Refugee','Student Permit','Visitor – No Permit','Work Permit'])}</div><div>{ticks('immigration-right',['Convention Refugee','Immigration Applicant','Landed Immigrant','Other Current Immigration Status','Refugee Claimant','Unknown','Visitor Permit'])}</div></div>
   <div style={band}>REASON FOR SCREENING</div>
   <div style={{...box,display:'grid',gridTemplateColumns:'repeat(4,minmax(0,1fr))',gap:4}}><div>{reasons.slice(0,3).map(reason)}</div><div>{reasons.slice(3,4).map(reason)}</div><div>{reasons.slice(4,8).map(reason)}</div><div>{reasons.slice(8).map(reason)}{field('reasonOther','')}</div></div>
  </section>
  <section style={{padding:12,border:'1px solid #aaa'}}>
   <div style={{color:'#1681b2',fontSize:17,fontWeight:700,margin:'10px 0 22px'}}>northern health <span style={{float:'right',fontSize:12}}>TB FOLLOW-UP FORM</span></div>
   <div style={band}>RISK FACTORS</div>
   <div style={{...box,display:'grid',gridTemplateColumns:'repeat(4,minmax(0,1fr))',gap:3}}>
    <div>{tick('riskNotAssessed','1. Not Assessed')}{tick('risk0','2. None')}{tick('risk1','3. Transplant')}{field('riskTransplant','(Specify below)')}{tick('risk2','4. Chronic Renal disease')}{tick('riskRenalDialysis','a. Requiring dialysis')}{tick('riskRenalNoDialysis','b. Does not require dialysis')}{['5. Underweight','6. HIV','7. Hepatitis B','8. Hepatitis C','9. Diabetes'].map((label,i)=>tick('risk'+(i+3),label))}</div>
    <div>{tick('risk8','10. Chronic Liver Disease')}{field('riskLiverOther','Other: a. Specify')}{tick('risk9','11. Cancer')}{field('riskCancer','(Specify below)')}{tick('risk10','12. Immunocompromised')}{field('riskImmunocompromised','Other:')}{tick('risk11','13. Substance Use: Alcohol')}{tick('risk12','b. Tobacco')}{tick('risk13','c. Other specify')}{field('riskSubstanceOther','')}</div>
    <div>{tick('risk14','14. Travel to high prevalence Country greater than3months')}{field('riskTravelCountry','a. Country')}{field('riskTravelDates','b. Dates')}{tick('risk15','15. Immune suppressing treatment')}{field('riskMedication','a. Name of medication')}{field('riskDose','b. Dose if available')}{field('riskStart','c. Start date')}{field('riskEnd','d. End date if applicable')}</div>
    <div>{tick('risk16','16. Homelessness/under housed')}{tick('risk17','17. Group living situation')}</div>
   </div>
   {comment('riskComments','COMMENTS: (related to risk factors only)')}
   <div style={band}>SYMPTOMS</div>
   <div style={{...box,display:'flex',flexWrap:'wrap',gap:4}}>{tick('symptomsNotAssessed','Not Assessed')}{ticks('symptom',['NONE','COUGH','SPUTUM PRODUCTION','HAEMOPTYSIS','NIGHT SWEATS','FEVER','WEIGHT LOSS','CHEST PAIN','FATIGUE','LYMPHADENOPATHY','SHORTNESS OF BREATH'])}{tick('symptomOtherChecked','OTHER')}{field('symptomOther','')}</div>
   {comment('symptomComment','COMMENT: (Note: start date is required for each symptom selected above.)')}
   <div style={band}>TB HISTORY SUMMARY</div>
   <div style={{...box,display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:4}}>
    <div><b>1. Previous TB Test</b>{ticks('previousTest',['a. Negative','positive','unknown','none'])}{field('previousTestDate','b. If positive must include date')}{field('previousTestPartialDate','or partial date')}{field('previousTestCountry','c. Previous test country')}</div>
    <div><b>2. Previous Diagnosis</b>{ticks('previousDiagnosis',['a. Active','latent','none','unknown'])}{field('previousDiagnosisDate','b. If active or latent must include dates')}<b>3. Previous Treatment</b>{ticks('previousTreatment',['a. Active TB','none','Prophylaxis Completed','Prophylaxis Incomplete','Prophylaxis Unknown','unknown treatment','untreated'])}{field('previousTreatmentDates','b. Include dates if treated')}</div>
    <div><b>4. Previous BCG Vaccine</b>{ticks('bcg',['a. No','unknown','yes'])}{field('bcgCountry','b. BCG Vaccine Country, specify')}{field('bcgAge','c. Client Age at Last BCG in years')}<b>5. BCG Scar visible</b>{ticks('bcgScar',['Yes','No','unknown'])}</div>
   </div>
   {comment('historyComment')}
   <div style={band}>TB FOLLOW UP</div><div style={box}>{tick('followupChest','Chest X-Ray')}{tick('followupSputum','Sputum')}</div>{comment('followupComment')}
  </section>
 </div>
}
