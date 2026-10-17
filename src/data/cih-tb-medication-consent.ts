import {carePlanRecords,type SessionPreference} from './carePlanRecords'
import {cppSourceDate} from './cih-cpp-contract'
export function capturedTbSubjectOnlyConsent(chart:string,type:string,subject:string,detail:string,start:string,end:string){return chart==='900173'&&type==='Consent'&&subject==='MEDICATION'&&!!detail.trim()&&!!cppSourceDate(start)&&(!end||!!cppSourceDate(end)&&end>=start)}
export function tbMedicationConsentOutcome(chart:string):Record<string,boolean|number>{
 if(chart!=='900173')return{}
 const rows=carePlanRecords(chart).preferences
 const matches=(instruction:string,form:string)=>rows.some(p=>p.type==='Consent'&&p.subject==='MEDICATION'&&p.identifiedBy==='Concept'&&!p.concept&&!p.code&&p.subjectDetail==='TB Medication'&&p.instruction===instruction&&p.start==='2026.09.18'&&!p.end&&p.form===form&&p.by==='CLIENT'&&!p.sensitive&&!p.showOnDemo)
 return {cihTbMedicationAllowSaved:matches('ALLOW','IN PERSON'),cihTbMedicationDeclineVerbalSaved:matches('NOT ALLOW','VERBAL'),cihTbMedicationConsentCount:rows.length}
}
