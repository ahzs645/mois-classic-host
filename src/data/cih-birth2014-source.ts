import {createStore} from './sessionStore'
import {cihFamilyStore} from './cih-family-history'
import {cihHealthIssueRecords} from './cih-health-issues'
import type {CihHearingForm} from './cih-dynamic-form-session'
import type {EncounterSession} from '../host/encounterArea'
import {DESKTOP_PROVIDER_DEFAULT,SESSION_USER} from './session'
export const BIRTH2014_MOTHER='900102',BIRTH2014_BABY='900101'
export const birth2014Profile=createStore(()=>({enabled:false}))
export const birth2014Enabled=(chart:string)=>birth2014Profile.get().enabled&&[BIRTH2014_MOTHER,BIRTH2014_BABY].includes(chart)
export const BIRTH2014_LOCATION={name:'TRAINING HEALTH UNIT',authority:'TRAINING HEALTH AUTHORITY',hsda:'TRAINING SERVICE AREA',branch:'TRAINING BRANCH',sdl:'TRAINING HEALTH UNIT',productionCode:''}
export const BIRTH2014_MISCARRIAGE={code:'6320',description:'MISCARRIAGE',system:'ICD9',sourcePageId:'18285251',provenance:'Literal6320/MISCARRIAGE in captured historical ICD9 column18285245; canonical equivalence is unverified'}
export function birth2014InitialSession(chart:string):EncounterSession|undefined{
 if(!birth2014Enabled(chart))return
 return {saved:[],notes:{},measureLinks:{},orderLinks:{},reviews:{},attachments:{},measureFilter:null,measureRows:[],measureSelected:null,open:[],attachTarget:null,wcbForms:{},alwaysNewNote:false}
}
export function birth2014FormMatches(form:CihHearingForm|undefined,kind:'maternal'|'baby',outcome:'Viable'|'Stillborn'){
 if(!form||form.formType!==`2014-captured-${kind}-birth`||form.createdBy!==SESSION_USER||form.date!=='2026.09.18'||form.sourceEdition!==(kind==='maternal'?'CIH18285251 MOIS2.16.23':'CIH18284919 MOIS2.16.23')||!form.signed||!form.encounterId||!form.history.some(row=>row.action==='Sign Form'&&row.reason==='complete'))return false
 const v=form.values
 if(v[kind==='maternal'?'delivery-date':'birth-date']!=='2026.09.14'||v[kind==='maternal'?'delivery-time':'birth-time']!=='10:00'||v.gestation!=='28'||v['responsible-site']!==BIRTH2014_LOCATION.name)return false
 return kind==='maternal'?v['live-event']===(outcome==='Viable'?'1':'0')&&v['still-event']===(outcome==='Stillborn'?'1':'0'):outcome==='Stillborn'?v['death-date']==='2026.09.14':!v['death-date']
}
export function birth2014Outcomes(maternal:readonly CihHearingForm[],baby:readonly CihHearingForm[],maternalSession?:EncounterSession,babySession?:EncounterSession):Record<string,boolean|number>{
 if(!birth2014Profile.get().enabled)return{}
 const linked=cihFamilyStore.get().filter(row=>!row.archived&&((row.chart===BIRTH2014_MOTHER&&row.linkedChart===BIRTH2014_BABY)||(row.chart===BIRTH2014_BABY&&row.linkedChart===BIRTH2014_MOTHER)))
 const match=(outcome:'Viable'|'Stillborn')=>maternal.some(m=>birth2014FormMatches(m,'maternal',outcome)&&maternalSession?.saved.some(e=>e.id===m.encounterId&&e.date==='2026.09.18'&&e.code==='N'&&e.reason==='Maternal Birth Event'))&&baby.some(b=>birth2014FormMatches(b,'baby',outcome)&&babySession?.saved.some(e=>e.id===b.encounterId&&e.date==='2026.09.18'&&e.code==='N'&&e.reason==='Baby Birth Event'))
 const miscarriage=cihHealthIssueRecords(null,BIRTH2014_MOTHER).some(row=>row.str_problem_code==='6320'&&row.str_problem_name==='MISCARRIAGE'&&row.str_icd_system==='ICD9'&&row.str_code_source_page==='18285251'&&row.dtm_start==='2026.06.01'&&row.dtm_end==='2026.08.24'&&row.str_note==='Supplied fictional discharge record: miscarriage at12weeks, not planned termination. Historical source6320 literal; canonical equivalence unverified.'&&!row.str_certainty&&!row.str_severity)
 return {cihBirth2014StillbornFormsSaved:match('Stillborn'),cihBirth2014StillbornNoFamilyLinks:match('Stillborn')&&linked.length===0,cihBirth2014ViableFormsSaved:match('Viable'),cihBirth2014ViableReciprocalLinks:match('Viable')&&linked.some(r=>r.chart===BIRTH2014_BABY&&r.relationship==='MOTHER')&&linked.some(r=>r.chart===BIRTH2014_MOTHER&&r.relationship==='CHILD'),cihBirth2014MiscarriageSaved:miscarriage,cihBirth2014MiscarriageNoBirthForms:miscarriage&&maternal.length===0&&baby.length===0,cihBirth2014FamilyLinkCount:linked.length}
}
export const BIRTH2014_PROVIDER=DESKTOP_PROVIDER_DEFAULT
