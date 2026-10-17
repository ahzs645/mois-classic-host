import {createStore} from './sessionStore'
import type {EventAgent} from './allergySession'
/** Historical source18284655 has explicit conditional fields not established by the newer minimal AppendixA validator. */
export const aefiHistoricalDetailsProfile=createStore(()=>({enabled:false,chart:''}))
export const isAefiHistoricalDetails=(chart:string)=>aefiHistoricalDetailsProfile.get().enabled&&aefiHistoricalDetailsProfile.get().chart===chart
const has=(values:Record<string,string>,keys:readonly string[])=>keys.some(key=>values[key]==='Y')
const details=(v:Record<string,string>)=>!!v['ui:supplemental']?.trim()
const intervalKeys=(section:string,kind:'interval'|'duration')=>['min','hr','day'].map(unit=>`num_${section}_${kind}_${unit}`)
const numeric=(value:string|undefined)=>value!==undefined&&value!==''&&/^\d+$/.test(value)
export function aefiHistoricalDetailsMissing(v:Record<string,string>,agents:EventAgent[],encounter:string|null|undefined,actualMarIds:readonly string[],ageUnder2:boolean):string[]{
 const missing:string[]=[]
 if(!encounter)missing.push('Active ENC#')
 if(!agents.length||agents.some(agent=>!agent.sourceMarRecordId||!actualMarIds.includes(agent.sourceMarRecordId)))missing.push('Select each supplied actual MAR record')
 if(!v.dtm_administered)missing.push('Date Vaccine Administered')
 // The source table calls these Section3; original screenshots place them in8. Preserve the actual captured reporter controls.
 for(const [field,label]of [['reporter-setting','Setting'],['reporter-name','Name'],['reporter-phone','Phone'],['reporter-date','Date Reported']])if(!v['ui:'+field]?.trim())missing.push('Reporting source — '+label)
 if(v['ui:reporter-setting']==='Other, specify'&&!v['ui:reporter-setting-other']?.trim())missing.push('Reporter Setting — Other details')
 if(v['ui:reporter-role']==='Other, specify'&&!v['ui:reporter-role-other']?.trim())missing.push('Reporter Role — Other details')
 if(!details(v))missing.push('10) Supplied relevant history or explicit No medical history found')
 const errors=['str_error_age','str_error_expired','str_error_route','str_error_vaccine','str_error_dose','str_error_other']
 if(!['Yes','No','Unknown'].includes(v['ui:errors']??''))missing.push('5) Immunization Errors')
 if(v['ui:errors']==='Yes'&&!has(v,errors))missing.push('5) At least one supplied immunization error')
 if(v.str_error_other==='Y'&&!details(v))missing.push('10) Other immunization error details')
 if(!['N','Y'].includes(v.str_previous_aefi??'')&&!['No','Yes','Unknown','Not Applicable'].includes(v['ui:previous']??''))missing.push('6) Previous AEFI')
 if((v.str_previous_aefi==='Y'||v['ui:previous']==='Yes')&&!details(v))missing.push('10) Previous AEFI details')
 for(const [field,label]of [['impact','Highest impact'],['outcome','Outcome'],['care','Highest level of care'],['treatment','Treatment']])if(!v['ui:'+field])missing.push('7) '+label)
 if(v['ui:outcome']==='Death'&&!v['ui:death-date'])missing.push('7b) Supplied date of death')
 if(['Admitted to hospital','Required hospitalization','Resulted in prolongation of existing hospitalization'].includes(v['ui:care']??'')&&(!v['ui:admission-date']||!v['ui:discharge-date']))missing.push('7c) Supplied admission and discharge dates')
 if(v['ui:treatment']==='Yes'&&!details(v))missing.push('10) Treatment details')
 const sections=[['local','str_local_reaction'],['allergic','str_allergic_event'],['neuro','str_neuro_event'],['other','str_other_event']] as const
 if(!sections.some(([,head])=>v[head]==='Y'))missing.push('9) At least one clinician-supplied AEFI classification')
 for(const [section,head]of sections){if(v[head]!=='Y')continue
  const onset=intervalKeys(section,'interval').filter(key=>numeric(v[key])),duration=intervalKeys(section,'duration').filter(key=>numeric(v[key])),unresolved=v[`str_${section}_duration_unresolved`]==='Y'
  if(onset.length===0)missing.push(`9${section}) Supplied onset interval`)
  if(['neuro','other'].includes(section)&&onset.length>1)missing.push(`9${section}) Enter only one supplied onset time unit`)
  if(unresolved&&duration.length>0)missing.push(`9${section}) Leave duration blank when unresolved`)
  if(!unresolved&&duration.length===0)missing.push(`9${section}) Supplied resolved duration or Duration Unresolved`)
  if(['neuro','other'].includes(section)&&duration.length>1)missing.push(`9${section}) Enter only one supplied duration time unit`)
 }
 if(v.str_local_reaction==='Y'){
  if(!has(v,['str_infected_abscess','str_sterile_abscess','str_cellulitis','str_nodule','str_crosses_joint','str_lymphadenitis','str_local_other']))missing.push('9a) Supplied local reaction subclassification')
  if(v.str_local_other==='Y'&&!v['ui:local-other']?.trim())missing.push('9a) Other reaction details')
  if(v.str_largest_diameter==='Y'&&!numeric(v.num_largest_diameter_cm))missing.push('9a) Supplied largest diameter')
  if(v.str_microbial_results==='Y'&&!details(v))missing.push('10) Supplied positive microbial result')
 }
 if(v.str_allergic_event==='Y'){
  if(!['Anaphylaxis','ORS','Other Allergic Events'].includes(v['ui:allergic-type']??''))missing.push('9b) Supplied allergic event type')
  if(v.str_angio_other==='Y'&&!v['ui:angio-other']?.trim())missing.push('9b) Other affected area')
  if(v.str_unconsciousness==='Y'&&!v['ui:unconscious-duration']?.trim())missing.push('9b) Supplied loss-of-consciousness duration')
  if(has(v,['str_skin_urticaria','str_skin_erythema','str_skin_pruritus','str_skin_prickle','str_skin_rash','str_eye_red_unilateral'])&&!details(v))missing.push('10) Supplied distribution/location or unilateral eye details')
 }
 if(v.str_neuro_event==='Y'){
  if(!has(v,['str_meningitis','str_encephalitis','str_gbs','str_bells_palsy','str_other_paralysis','str_seizure','str_neuro_other']))missing.push('9c) Clinician-supplied neurological diagnosis')
  if(v.str_neuro_other==='Y'&&!v['ui:neuro-other']?.trim())missing.push('9c) Other supplied neurological diagnosis')
  if(v.str_seizure==='Y'){
   for(const group of ['seizure-witnessed-answer','seizure-consciousness-answer'])if(!['Yes','No','Unknown'].includes(v['ui:'+group]??''))missing.push('9c) '+group+' Yes/No/Unknown')
   if(['str_seizure_febrile','str_seizure_afebrile','str_seizure_unknown'].filter(key=>v[key]==='Y').length!==1)missing.push('9c) Exactly one supplied previous-seizure type')
   if(!['Generalized','Tonic','Clonic','Tonic-Clonic','Atonic','Absence','Myoclonic','Partial'].includes(v['ui:seizure-classification']??''))missing.push('9c) Supplied seizure classification')
  }
 }
 if(v.str_other_event==='Y'){
  const groups=[['str_hypotonic_episode',['str_limpness','str_pallor_cyanosis','str_responsiveness']],['str_arthritis',['str_joint_redness','str_joint_warm','str_joint_swell','str_synovial_fluid']],['str_non_allergic_rash',['str_rash_generalized','str_rash_localized']],['str_thrombocytopenia',['str_platelet_count','str_petechial_rash','str_evidence_bleeding']],['str_anaesthesia',['str_numbness','str_tingling','str_burning','str_formication','str_anaesthesia_other']]] as const
  if(!has(v,[...groups.map(([head])=>head),'str_persistent_crying','str_intussusception','str_parotitis','str_other_fever','str_other_unexpected']))missing.push('9d) Clinician-supplied event subclassification')
  for(const [head,children]of groups)if(v[head]==='Y'&&!has(v,children))missing.push('9d) Supplied sub-item for '+head)
  if(v.str_hypotonic_episode==='Y'&&!ageUnder2)missing.push('9d) HHE checkbox is restricted to supplied age under2; preserve clinician-provided alternative classification')
  if(has(v,['str_rash_localized','str_anaesthesia_other','str_other_unexpected'])&&!details(v))missing.push('10) Supplied localized/Other event details')
  if(v.str_anaesthesia_other==='Y'&&!v['ui:anaesthesia-other']?.trim())missing.push('9d) Supplied Other sensation description')
  if(v.str_anaesthesia==='Y'&&!['Generalized','Localized (Site)'].includes(v['ui:anaesthesia-distribution']??''))missing.push('9d) Supplied anaesthesia distribution')
 }
 return [...new Set(missing)]
}

export function aefiAgeUnder2(dob:string,administered:string):boolean{
 const parse=(text:string)=>{const parts=text.split(/[./-]/).map(Number);if(parts.length!==3||parts.some(value=>!Number.isInteger(value)))return null;const [y,m,d]=parts as [number,number,number],date=new Date(Date.UTC(y,m-1,d));return date.getUTCFullYear()===y&&date.getUTCMonth()===m-1&&date.getUTCDate()===d?date:null}
 const birth=parse(dob),date=parse(administered);return !!birth&&!!date&&date>=birth&&date<new Date(Date.UTC(birth.getUTCFullYear()+2,birth.getUTCMonth(),birth.getUTCDate()))
}
