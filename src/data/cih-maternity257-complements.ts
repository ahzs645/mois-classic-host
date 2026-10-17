import {carePlanRecords} from './carePlanRecords'
import {maternity257,maternity257Config,isMaternity257} from './cih-maternity257-source'
import {MATERNITY257_CHART as CHART,MATERNITY257_ORDER as ORDER,MATERNITY257_CLINICIAN as CLINICIAN,MATERNITY257_FOLLOWUP as FOLLOWUP} from './cih-maternity257-contract'
import {workspaceStore} from './workspaceStore'
import {schedulerStore,stampOf} from './schedulerStore'
import {censusInitialEncounterSession} from './cih-census-encounters'
export const MATERNITY257_CONSENT_TERMS=[{code:'01000',name:'AUTOMATED CALL SERVICE'},{code:'01100',name:'CONSENT FOR VIRTUAL CARE'},{code:'01015',name:'ELECTRONIC COMMUNICATION CONSENT'}] as const
export const maternity257ConsentDetail=(code:string,response:string)=>'Provided documented client response '+response+' for '+(MATERNITY257_CONSENT_TERMS.find(t=>t.code===code)?.name??'CONSENT FOR PATIENT EXPERIENCE SURVEY')+' on2026.09.18, limited to this maternity clinic. No consent is obtained or capacity assessed.'
export function maternity257ConsentSaved(response:'ALLOW'|'NOT ALLOW'){
 if(!isMaternity257(CHART))return false
 const c=maternity257Config()!,terms=[...MATERNITY257_CONSENT_TERMS,...(maternity257.get().site==='pg'?[{code:'',name:'CONSENT FOR PATIENT EXPERIENCE SURVEY'}]:[])]
 return terms.every(term=>carePlanRecords(CHART).preferences.some(p=>p.type==='Consent'&&p.subject==='OTHER'&&p.identifiedBy===(term.code?'Code':'Free Text')&&p.code===term.code&&p.concept===term.name&&p.subjectDetail===c.location&&p.instruction===response&&p.instructionDetail===maternity257ConsentDetail(term.code,response)&&p.start==='2026.09.18'&&!p.end&&p.showOnDemo&&p.form==='VERBAL'&&p.by==='CLIENT'&&p.reason===(response==='ALLOW'?'':'SELF CHOICE')))
}
export function maternity257ConsentBooking(response:'ALLOW'|'NOT ALLOW',mode:'DE'|'TL'){
 if(!maternity257ConsentSaved(response))return false
 const c=maternity257Config()!,session=censusInitialEncounterSession(CHART),loc=response==='ALLOW'?(mode==='TL'?c.virtualAcLocation:c.acLocation):c.location
 return schedulerStore.get().added.some(e=>e.kind==='booked'&&!schedulerStore.get().removed.includes(e.key)&&e.row.chart===CHART&&e.row.last==='TRAINING'&&e.row.first==='MATERNITY SOURCE'&&e.provider===CLINICIAN&&stampOf(e.offset)==='2026.09.21'&&e.row.hr==='09'&&e.row.mn==='00'&&e.row.n==='4'&&e.row.mode===mode&&e.row.code==='PN'&&e.row.reason==='ROUTINE PRENATAL'&&e.row.resource===c.resource&&e.row.loc===loc&&!!e.row.enc&&!!session?.saved.some(enc=>enc.id===e.row.enc&&enc.provider===CLINICIAN&&enc.date==='2026.09.21'&&enc.loc===loc&&enc.mode===mode))
}
export function maternity257ComplementSnapshot():Record<string,boolean|number|string>{
 if(!isMaternity257(CHART))return{}
 const c=maternity257Config()!
 return {maternity257PhysicianTeamTask: maternity257.get().site==='smithers'&&workspaceStore.get().tasks.some(t=>t.chart===CHART&&t.user===c.team&&t.task==='BOOK FOLLOW UP'&&t.detail===FOLLOWUP&&t.due==='2026.09.18'&&t.linkedTo==='Order - record id: '+ORDER),maternity257ConsentAllowSaved:maternity257ConsentSaved('ALLOW'),maternity257ConsentDeclineSaved:maternity257ConsentSaved('NOT ALLOW'),maternity257DirectAcBooking:maternity257ConsentBooking('ALLOW','DE'),maternity257VirtualAcBooking:maternity257ConsentBooking('ALLOW','TL'),maternity257DeclinedVirtualBooking:maternity257ConsentBooking('NOT ALLOW','TL')}
}
export const MATERNITY257_COMPLEMENT_PATHS=['maternity257PhysicianTeamTask','maternity257ConsentAllowSaved','maternity257ConsentDeclineSaved','maternity257DirectAcBooking','maternity257VirtualAcBooking','maternity257DeclinedVirtualBooking'] as const
