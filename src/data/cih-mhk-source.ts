import {createStore} from './sessionStore'
import {addPreference,updatePreference,carePlanRecords} from './carePlanRecords'
import {MOIS_TODAY} from './clock'
import {cihRows} from '../screens/cih-demographics-session'
import type {MhkChart} from './myhealthkey'

/** Exact archived 2.25 registration and UAT4.26.00 source controls. Every
 * transition is local; no email, authentication, CAPTCHA or clinical feed. */
export const MHK_SOURCE_CHART='900203'
export type MhkSourceScenario='invite'|'registered'|'portal'|'appointments'|'labs'|'access'|'existing'|'decline'
export type MhkPortalStage='email'|'user-type'|'identity'|'security'|'privacy'|'terms'|'complete'|'login'|'challenge'|'dashboard'|'lab-identity'|'lab-authorize'|'lab-error'
type State={enabled:boolean;scenario:MhkSourceScenario;stage:MhkPortalStage;invited:boolean;registered:boolean;notInterested:boolean;identityMatched:boolean;governmentPhotoIdSeen:boolean;fivePointMatch:boolean;uniqueEmail:boolean;passwordRulePassed:boolean;answerCount:number;privacyAccepted:boolean;termsAccepted:boolean;localLogin:boolean;challengeAnswered:boolean;updateConfirmed:boolean;homeDismissed:boolean;labsRequested:boolean;labScope:readonly string[];consentId:string;invitationCount:number;accessApplied:boolean}
const fresh=():State=>({enabled:false,scenario:'invite',stage:'email',invited:false,registered:false,notInterested:false,identityMatched:false,governmentPhotoIdSeen:false,fivePointMatch:false,uniqueEmail:false,passwordRulePassed:false,answerCount:0,privacyAccepted:false,termsAccepted:false,localLogin:false,challengeAnswered:false,updateConfirmed:false,homeDismissed:false,labsRequested:false,labScope:[],consentId:'',invitationCount:0,accessApplied:false})
export const mhkSource=createStore<State>(fresh)
export const isMhkSource=(chart?:string)=>mhkSource.get().enabled&&(!chart||chart===MHK_SOURCE_CHART)
export function enableMhkSource(scenario:MhkSourceScenario='invite'){
 const registered=['registered','appointments','labs','existing'].includes(scenario)
 const consentId=registered?addPreference(MHK_SOURCE_CHART,{type:'CONSENT',subject:'OTHER',identifiedBy:'Concept',concept:'myhealthkey - BASIC',code:'',instruction:'ALLOW',reason:'SELF CHOICE',subjectDetail:'Patient Registration',start:MOIS_TODAY,showOnDemo:true}):''
 mhkSource.set({...fresh(),enabled:true,scenario,stage:scenario==='existing'?'user-type':scenario==='portal'?'email':registered?'login':'email',invited:registered||scenario==='portal',registered,consentId})
}
export function mhkSourceInitialChart():MhkChart|undefined{
 if(!isMhkSource())return
 const s=mhkSource.get()
 return {registration:s.registered?'ALLOW':s.invited?'INVITED':'NONE',detail:s.registered?'Patient has completed registration with myhealthkey':s.invited?'Patient has been sent an invite to myhealthkey':'',reason:s.registered||s.invited?'Patient Registration':'',validFrom:s.registered||s.invited?MOIS_TODAY:'',until:'',created:s.registered||s.invited?MOIS_TODAY:'',createdBy:'TRAINING ADMINISTRATOR',modified:'',modifiedBy:'',scheduling:s.registered,log:[]}
}
export function recordMhkIdentityVerification(photoIdSeen:boolean,fivePointMatch:boolean,uniqueEmail:boolean){
 if(!isMhkSource())return
 mhkSource.set(s=>({...s,governmentPhotoIdSeen:photoIdSeen,fivePointMatch,uniqueEmail}))
}
export function inviteMhkSource():boolean{
 const s=mhkSource.get();if(!s.enabled||s.notInterested||!s.governmentPhotoIdSeen||!s.fivePointMatch||!s.uniqueEmail||s.registered)return false
 const consentId=addPreference(MHK_SOURCE_CHART,{type:'CONSENT',subject:'OTHER',identifiedBy:'Concept',concept:'myhealthkey - BASIC',code:'',instruction:'ALLOW/INCOMPLETE',reason:'SELF CHOICE',subjectDetail:'Patient Registration',start:MOIS_TODAY,showOnDemo:true})
 mhkSource.set(p=>({...p,invited:true,stage:'email',consentId,invitationCount:p.invitationCount+1}));return true
}
export function completeMhkSourceRegistration():boolean{
 const s=mhkSource.get();if(!s.enabled||!s.invited||!s.identityMatched||!s.passwordRulePassed||s.answerCount!==3||!s.privacyAccepted||!s.termsAccepted)return false
 if(s.consentId)updatePreference(MHK_SOURCE_CHART,s.consentId,{instruction:'ALLOW',instructionDetail:'Patient has completed registration with myhealthkey'})
 else{const id=addPreference(MHK_SOURCE_CHART,{type:'CONSENT',subject:'OTHER',identifiedBy:'Concept',concept:'myhealthkey - BASIC',code:'',instruction:'ALLOW',reason:'SELF CHOICE',subjectDetail:'Patient Registration',start:MOIS_TODAY,showOnDemo:true});mhkSource.set(p=>({...p,consentId:id}))}
 mhkSource.set(p=>({...p,registered:true,stage:'complete'}));return true
}
export function deregisterMhkSource():boolean{
 const s=mhkSource.get();if(!s.enabled||!s.registered)return false
 if(s.consentId)updatePreference(MHK_SOURCE_CHART,s.consentId,{end:MOIS_TODAY})
 const consentId=addPreference(MHK_SOURCE_CHART,{type:'CONSENT',subject:'OTHER',identifiedBy:'Concept',concept:'myhealthkey - BASIC',code:'',instruction:'NOT ALLOW',reason:'SELF CHOICE',reasonDetail:'Patient deregistered by Clinic.',subjectDetail:'Patient Registration',start:MOIS_TODAY,showOnDemo:true})
 mhkSource.set(p=>({...p,registered:false,invited:false,consentId,localLogin:false}));return true
}
export function mhkPrimaryProviderSaved():boolean{return isMhkSource()&&cihRows(MHK_SOURCE_CHART,'connection',[],true).some(r=>r.str_connection_type==='PRIMARY'&&r.str_provider_source==='Provider (INT)'&&r.cih_lookup_selected==='Y'&&!!r.str_provider&&!!r.dtm_start&&!r.dtm_end)}
export function mhkSourceOutcomes(chart:string,client?:MhkChart):Record<string,string|boolean|number>{
 if(!isMhkSource(chart))return{}
 const s=mhkSource.get(),prefs=carePlanRecords(chart).preferences.filter(p=>p.concept==='myhealthkey - BASIC'),active=prefs.find(p=>p.id===s.consentId)
 return{mhkSourceInvited:s.invited,mhkSourceNoInterestSaved:s.notInterested,mhkSourceRegistered:s.registered,mhkSourcePortalStage:s.stage,mhkSourcePhotoIdVerified:s.governmentPhotoIdSeen&&s.fivePointMatch,mhkSourceUniqueEmail:s.uniqueEmail,mhkSourceIdentityMatched:s.identityMatched,mhkSourcePasswordValid:s.passwordRulePassed,mhkSourceSecurityAnswerCount:s.answerCount,mhkSourcePrivacyAccepted:s.privacyAccepted,mhkSourceTermsAccepted:s.termsAccepted,mhkSourceConsentCount:prefs.length,mhkSourceConsentSaved:!!active,mhkSourceActiveConsentAllow:active?.instruction==='ALLOW'&&!active.end,mhkSourceActiveConsentIncomplete:active?.instruction==='ALLOW/INCOMPLETE'&&!active.end,mhkSourceActiveConsentNotAllow:active?.instruction==='NOT ALLOW'&&!active.end,mhkSourcePriorConsentRetained:prefs.some(p=>p.instruction==='ALLOW'&&!!p.end),mhkSourceLocalLogin:s.localLogin&&s.challengeAnswered,mhkSourcePrimaryProviderSaved:mhkPrimaryProviderSaved(),mhkSourceVisitReasonAvailable:s.localLogin&&s.registered&&!!client?.scheduling&&mhkPrimaryProviderSaved(),mhkSourceLabsRequested:s.labsRequested,mhkSourceLabScopeCount:s.labScope.length,mhkSourceLabCapturedError:s.stage==='lab-error'&&s.labsRequested,mhkSourceAccessApplied:s.accessApplied,mhkSourceNoExternalTransmission:true}
}

/** One expressly supplied local administrator; no production permission grant. */
export const MHK_SOURCE_ACCESS_USER={display:'MHK, TRAINING ADMINISTRATOR',user:'mhk.training.admin',role:'TECHNICIAN GROUP',ovWindow:'0',ovFunctions:'0',ovReports:'0',effective:MOIS_TODAY,expiry:'',status:'A'}
type MhkAccess={override:boolean;access:boolean;level:string}
export const mhkAccess=createStore<{draft:MhkAccess;saved:MhkAccess;saves:number}>(()=>({draft:{override:false,access:false,level:'Read/Write'},saved:{override:false,access:false,level:'Read/Write'},saves:0}))
export const isMhkSourceAccess=()=>isMhkSource()&&mhkSource.get().scenario==='access'
export function beginMhkSourceAccess(){if(isMhkSourceAccess())mhkAccess.set(s=>({...s,draft:{...s.saved}}))}
export function saveMhkSourceAccess(){if(!isMhkSourceAccess())return;mhkAccess.set(s=>({...s,saved:{...s.draft},saves:s.saves+1}));const a=mhkAccess.get().saved;mhkSource.set(s=>({...s,accessApplied:a.override&&a.access&&a.level==='Administrator'}))}
export function mhkAccessOutcomes():Record<string,string|boolean|number>{if(!isMhkSourceAccess())return{};const a=mhkAccess.get();return{mhkSourceAccessApplied:mhkSource.get().accessApplied,mhkSourceAccessSaveCount:a.saves,mhkSourceAccessOverrideSaved:a.saved.override,mhkSourceAccessEnabledSaved:a.saved.access,mhkSourceAccessAdministratorSaved:a.saved.level==='Administrator'}}

export function saveMhkSourceNoInterest():boolean{const s=mhkSource.get();if(!s.enabled||s.invited||s.registered)return false;mhkSource.set(p=>({...p,notInterested:true}));return true}
