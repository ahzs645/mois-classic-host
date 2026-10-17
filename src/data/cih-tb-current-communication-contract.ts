/** Current179799026v49 AppendixA and medication interruption/final-month paragraphs.
 * All case facts are explicitly supplied fictional documentary facts. No Send. */
import {TB2017_COMM_CASES,TB2017_COMM_PAN,TB2017_COMM_INV,TB2017_COMM_SDL,type Tb2017CommunicationCase} from './cih-tb2017-communication-contract'
const keys=['abnormal-ast','return-normal-ast','igra-accepted','igra-declined','interruption-start','interruption-stop','last-month'] as const
export const TB_CURRENT_COMM_CASES:Tb2017CommunicationCase[]=keys.map(key=>{
 const prior=TB2017_COMM_CASES.find(c=>c.key===key)!
 const current={...prior}
 if(key==='abnormal-ast')current.subject=`${TB2017_COMM_PAN}, ${TB2017_COMM_SDL}, Active TB Infection: Abnormal AST`
 if(key==='return-normal-ast')current.subject=`${TB2017_COMM_PAN}, ${TB2017_COMM_SDL}, TPT: Return to Normal AST`
 if(key.startsWith('igra-')){
  const decision=key==='igra-accepted'?'Accepted':'Declined'
  current.subject=`${TB2017_COMM_PAN}, ${TB2017_COMM_INV}, ${TB2017_COMM_SDL}, IGRA ${decision}`
  current.body='Supplied fictional clinician documentation only. The qualified clinician supplies the completed informed-consent conversation and the client decision: IGRA '+decision+'. The client\'s preferred location is TRAINING TESTING SITE. These completed facts are documented in the actual Encounter note and this local content draft. No eligibility, result, interpretation, requisition, actual clinical test or external Send is created.'
 }
 if(key==='last-month'){
  current.subject=`${TB2017_COMM_PAN}, ${TB2017_COMM_SDL}, TPT, last month of treatment`
  current.body=prior.body+' Current-source documentary treatment context TB Prevention Therapy (TPT) is independently supplied. The final dispensing date is not the last-dose/completion date. The source gives no mandatory last-month header tuple; this local header retains synthetic Panorama ID, intended community and the supplied purpose.'
 }
 current.body+=' Current179799026 source adaptation; the existing historical RIFAMPIN150MG CAPSULE label is a separately supplied documentary record. Unverified current product/coding authority remains blank, with no equivalence or prescribing claim.'
 return current
})
export const TB_CURRENT_TEMPORARY_SUFFIX=' Temporary instructions2026.09.11–2026.09.17: independently supplied increased amount2 capsules daily, already authorized by the fictional clinician. Retain original prescribed directions and return to them after the supplied end date; this note does not issue or alter a prescription.'
export const TB_CURRENT_TEMPORARY_CASE:Tb2017CommunicationCase={key:'temporary-dose',title:'Supplied temporary dose instructions on the same original',section:'Temporary change to Medication Dose (No New Rx)',reason:'Supplied authorized temporary instructions',to:'LOCAL DOCUMENTARY RECORD — no external recipient',subject:'',body:'The fictional qualified clinician supplies completed communication with the TB Nurse Consultant and client about an already-authorized temporary increase2026.09.11–2026.09.17 to2 capsules daily. Preserve the original prescription/directions; transcribe only the supplied dates and increased amount in the same medication instructions. Original completed adherenceSeptember1–10 count10 and additionalSeptember11–17 count7 are independently supplied, not calculated. The existing historical RIFAMPIN150MG CAPSULE label is an independent documentary adaptation with current product identity/codes blank. No prescription, clinical decision, external message, dispensing or administration is performed.',phone:false}
export const TB_CURRENT_TEMPORARY_FIXTURE='cih-tb-current-temporary-dose'
export const TB_CURRENT_TEMPORARY_DETAIL='Enter Adherence Information for: Date2026.09.01–2026.09.17; Medication:RIFAMPIN150MG CAPSULE. The same original paper retains independently supplied completed periodsSeptember1–10 count10 andSeptember11–17 count7. Temporary increased amount and dates are provided clinician instructions only; the original prescribed directions remain unchanged. No count, adherence classification or prescription is calculated.'
export const TB_CURRENT_TEMPORARY_PATHS=['cihTbCurrentTemporaryInstructionsSaved','cihTbCurrentTemporaryPaperSaved','cihTbCurrentTemporaryCombinedSaved','cihTbCurrentTemporaryOriginalRetained'] as const
export const TB_CURRENT_COMM_FIXTURES=TB_CURRENT_COMM_CASES.map(c=>'cih-tb-current-communication-'+c.key)
export const TB_CURRENT_COMM_PATHS=['cihTbCurrentCommunicationRecordSaved','cihTbCurrentCommunicationNoPHN','cihTbCurrentCommunicationNoExternalSend','cihTbCurrentCommunicationPhoneOnly','cihTbCurrentCommunicationOriginalRetained','cihTbCurrentCommunicationLastMonthSaved','cihTbCurrentCommunicationNoPrematureCompletion','cihTbCurrentCommunicationNoClinicalPrescription'] as const
