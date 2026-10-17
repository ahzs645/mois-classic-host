import {workspaceStore} from './workspaceStore'
import {cppSourceDate} from './cih-cpp-contract'
import {createStore} from './sessionStore'
import {seedCensusEncounter,censusInitialEncounterSession} from './cih-census-encounters'
import {trainingTextPdf} from './cih-patient-prescription-report'
export const TB_FOLLOWUP_SOURCE_CHART='900214'
export {TB_CURRENT_CONSULT_FIXTURE} from './cih-tb-current-consult-contract'
export const tbRecommendationSourceContext=createStore<{chart:string;sourcePage:string}>({chart:TB_FOLLOWUP_SOURCE_CHART,sourcePage:'150930018'})
export const tbCurrentConsultPdf=()=>trainingTextPdf(['TB CONTROL CONSULT','FICTIONAL PROVIDED RECOMMENDATION - CURRENT LOCAL DOCUMENTARY CASE','Source179799026; actual chart900249; local Consult tb-control-consult-1','The TB CONTROL CONSULT display label reuses a separately captured local report convention, not a new current-source production dictionary.',TB_RECOMMENDATION_FACT,'No live receipt, source-approved clinical report, test interpretation, diagnosis or eligibility is asserted.'].join('\n'))
export const TB_RECEIVING_ROLES=['TRAINING CD HUB','TRAINING CD COORDINATOR','TRAINING PHRN','TRAINING PCN'] as const
export const TB_RECEIVING_SUBJECT='TB RECOMMENDATIONS AVAILABLE'
export const TB_RECEIVING_DETAIL='Provided fictional recommendation attached to TB CONTROL CONSULT. Review and coordinate documented follow up; no external receipt is asserted.'
export const TB_CLIENT_LETTER_CASES=[
 'Supplied TB Services documentation: completed CXR shows no evidence of active TB and no further follow up is recommended.',
 'Supplied nurse documentation: chest x-ray completed; no TB-related symptoms; final TB Services review pending.',
 'Supplied TB Services documentation: CXR shows no evidence of active TB; repeat CXR recommended2026.10.18.',
 'Supplied TB Services recommendations following non-reactive IGRA: no further follow up is recommended.'
] as const
export const TB_CLIENT_LETTERS=['No Active TB','Should not be Excluded','Patient Normal CXR with Re-check','Patient Non-reactive IGRA'] as const
export type TbClientLetterTitle=typeof TB_CLIENT_LETTERS[number]
export type TbRecommendationScenario='current-investigation'|'recommendations'|'repeat-cxr'|'igra-accepted'|'igra-declined'|'letter-0'|'letter-1'|'letter-2'|'letter-3'
export const TB_RECOMMENDATION_FACT='Supplied fictional TB Services recommendation: repeat chest x-ray on2026.10.18. The responsible clinician has already reviewed the recommendation. This is supplied documentation, not a decision made in training.'
export const TB_RECOMMENDATION_NOTE='2026.09.18 — Reviewed the supplied TB Services recommendation with the fictional client and TRAINING FAMILY PROVIDER. Repeat chest x-ray on2026.10.18 is the provided recommendation. Administrative documentation only; no assessment or investigation is performed.'
export type TbClientLetter={id:string;chart:string;encounter:string;title:TbClientLetterTitle;documentDate:string;followupDate:string;pdf:string;saves:number;printed:boolean;orderId:null;clinicalBodyAvailable:false}
export type TbCommunicationDraft={id:string;chart:string;encounter:string;to:string;subject:string;body:string;pdf:string;status:'LOCAL DRAFT';delivered:false}
export const cihTbRecommendations=createStore<{enabled:boolean;scenario:TbRecommendationScenario;actor:typeof TB_RECEIVING_ROLES[number];consult:{id:string;chart:string;date:string;title:string;pdf:string;sourcePage?:string}|null;viewed:boolean;letters:TbClientLetter[];drafts:TbCommunicationDraft[]}>({enabled:false,scenario:'recommendations',actor:'TRAINING CD HUB',consult:null,viewed:false,letters:[],drafts:[]})
export function enableTbRecommendationSource(scenario:TbRecommendationScenario,current=false){
 const chart=current?'900249':TB_FOLLOWUP_SOURCE_CHART;tbRecommendationSourceContext.set({chart,sourcePage:current||scenario==='current-investigation'?'179799026':'150930018'})
 seedCensusEncounter(chart,'source','TB RECOMMENDATIONS — SUPPLIED ADMINISTRATIVE DOCUMENTATION')
 cihTbRecommendations.set({enabled:true,scenario,actor:'TRAINING CD HUB',consult:{id:'tb-control-consult-1',chart,date:'2026.09.17',title:'TB CONTROL CONSULT',...(current?{sourcePage:'179799026'}:{}),pdf:current?tbCurrentConsultPdf():trainingTextPdf(['TB CONTROL CONSULT','FICTIONAL PROVIDED RECOMMENDATION',scenario.startsWith('letter-')?TB_CLIENT_LETTER_CASES[Number(scenario.slice(-1))]!:TB_RECOMMENDATION_FACT,'No live laboratory result, diagnosis or clinical eligibility is established.'].join('\n'))},viewed:false,letters:[],drafts:[]})
}
export function disableTbRecommendationSource(){cihTbRecommendations.set({enabled:false,scenario:'recommendations',actor:'TRAINING CD HUB',consult:null,viewed:false,letters:[],drafts:[]})}
export const tbRecommendationEnabled=(chart:string)=>chart===tbRecommendationSourceContext.get().chart&&cihTbRecommendations.get().enabled
export function tbClientLetterForFile(chart:string,file:string){return tbRecommendationEnabled(chart)?cihTbRecommendations.get().letters.find(r=>r.chart===chart&&r.id+'.pdf'===file):undefined}
const validDate=cppSourceDate
export function saveTbClientLetter(chart:string,encounter:string,title:TbClientLetterTitle,documentDate:string,followupDate:string,priorId?:string){
 const session=censusInitialEncounterSession(chart),s=cihTbRecommendations.get()
 if(!tbRecommendationEnabled(chart)||!session?.saved.some(e=>e.id===encounter)||!TB_CLIENT_LETTERS.includes(title)||!validDate(documentDate)||title==='Patient Normal CXR with Re-check'&&!validDate(followupDate))return null
 const prior=s.letters.find(r=>r.id===priorId)
 if(priorId&&!prior)return null
 if(prior&&(prior.chart!==chart||prior.encounter!==encounter||prior.title!==title))return null
 const id=prior?.id??'tb-client-letter-'+(s.letters.length+1)
 const pdf=trainingTextPdf([title,'HISTORICAL LOCAL TRAINING DRAFT — BODY NOT PROVIDED',chart,'Actual Encounter: '+encounter,'Document date: '+documentDate,...(followupDate?['Provided follow-up date: '+followupDate]:[]),'The archived standard supplies this title, eligibility guidance and date-entry workflow, but no letter body or approved PDF.','This neutral administrative artifact does not certify screening, absence of active TB, fitness or clinical eligibility.'].join('\n'))
 const row:TbClientLetter={id,chart,encounter,title,documentDate,followupDate,pdf,saves:(prior?.saves??0)+1,printed:false,orderId:null,clinicalBodyAvailable:false}
 cihTbRecommendations.set(current=>({...current,letters:[...current.letters.filter(r=>r.id!==id),row]}));return row
}
export function saveTbCommunication(chart:string,encounter:string,to:string,subject:string,body:string){
 if(!tbRecommendationEnabled(chart)||!censusInitialEncounterSession(chart)?.saved.some(e=>e.id===encounter)||!['TBadmin@bccdc.ca','TBNurseConsultants@bccdc.ca'].includes(to)||!subject.trim()||!body.trim())return false
 const s=cihTbRecommendations.get(),id='tb-local-email-'+(s.drafts.length+1)
 cihTbRecommendations.set({...s,drafts:[...s.drafts,{id,chart,encounter,to,subject,body,pdf:trainingTextPdf(['LOCAL EMAIL DRAFT — NOT SENT','To: '+to,'Subject: '+subject,body,'Actual Encounter: '+encounter].join('\n')),status:'LOCAL DRAFT',delivered:false}]});return true
}
export function tbRecommendationOutcomes(chart:string):Record<string,boolean|number>{
 if(!tbRecommendationEnabled(chart))return{}
 const s=cihTbRecommendations.get(),session=censusInitialEncounterSession(chart),letters=s.letters.filter(r=>session?.saved.some(e=>e.id===r.encounter)&&r.chart===chart&&r.pdf.startsWith('%PDF-1.4')&&r.orderId===null)
 const messages=workspaceStore.get().messages.filter(t=>t.chart===chart&&t.linkedTo==='Consult'&&t.recordId==='Consult - record id: tb-control-consult-1'&&t.detail===TB_RECEIVING_DETAIL)
 const chain=TB_RECEIVING_ROLES.slice(0,3).map((from,i)=>messages.some(t=>t.from===from&&t.sentTo===TB_RECEIVING_ROLES[i+1]&&t.subject==='FWD:'.repeat(i)+TB_RECEIVING_SUBJECT))
 const notes=Object.values(session?.notes??{}).flat()
 const taskSaved=workspaceStore.get().tasks.some(t=>t.chart===chart&&t.linkedTo==='Encounter - record id: 500001'&&!t.user&&t.team==='REGIONAL DATA ENTRY CD'&&t.p==='V'&&t.group==='CD FOLLOW UP'&&t.task==='Follow up- enter TB follow up form for: 2026.09.18'&&t.detail==='Please enter the newly saved TB Follow Up Form in Panorama for the supplied repeat chest x-ray recommendation. Data Entry does not communicate with TB Services.')
 return {tbRecommendationMessageHubSaved:chain[0]??false,tbRecommendationMessagePhrnSaved:chain[1]??false,tbRecommendationMessagePcnSaved:chain[2]??false,tbRecommendationReceivingChainSaved:chain.every(Boolean),tbRecommendationLinkedMessageCount:messages.length,tbFollowupDataEntryTaskSaved:taskSaved,tbRecommendationsViewed:s.viewed&&!!s.consult?.pdf.startsWith('%PDF-1.4'),tbRecommendationsConsultRetained:s.consult?.id==='tb-control-consult-1'&&s.consult.chart===chart,tbRecommendationNoteSaved:notes.some(n=>n.text===TB_RECOMMENDATION_NOTE),tbClientLetterCount:letters.length,tbClientLetterSaved:letters.length>0,tbClientLetterNoOrder:letters.length>0&&letters.every(r=>r.orderId===null),tbClientLetterPrinted:letters.some(r=>r.printed),tbLocalEmailDraftCount:s.drafts.length,tbIgraAcceptedDraft:s.drafts.some(r=>r.to==='TBNurseConsultants@bccdc.ca'&&r.subject==='00000, XXXXX, TRAINING BRANCH, IGRA Accepted'&&r.body==='Supplied fictional client decision: IGRA accepted. Notify when the requisition is available. No requisition, test or email delivery is claimed.'),tbIgraDeclinedDraft:s.drafts.some(r=>r.to==='TBNurseConsultants@bccdc.ca'&&r.subject==='00000, XXXXX, TRAINING BRANCH, IGRA Declined'&&r.body==='Supplied fictional client decision: IGRA declined. No test, clinical recommendation or email delivery is claimed.'),tbRepeatCxrDraft:s.drafts.some(r=>r.to==='TBadmin@bccdc.ca'&&r.subject==='ID #00000, TRAINING BRANCH, repeat CXR'&&r.body==='Supplied fictional TB Services recommendation: repeat chest x-ray on2026.10.18. A new TB Follow Up Form requires Panorama entry; this local email draft is not sent.'),...Object.fromEntries(TB_CLIENT_LETTERS.map((title,i)=>['tbClientLetter'+i+'Saved',letters.some(r=>r.title===title&&r.documentDate==='2026.09.18'&&(i!==2||r.followupDate==='2026.10.18'))])),...tbCurrentConsultOutcomes(chart)}
}

export function tbCurrentConsultOutcomes(chart:string):Record<string,boolean>{
 const context=tbRecommendationSourceContext.get(),s=cihTbRecommendations.get();if(!s.enabled||context.sourcePage!=='179799026'||context.chart!=='900249'||chart!==context.chart)return{}
 const row=s.consult,e=censusInitialEncounterSession(chart),bound=!!row&&row.id==='tb-control-consult-1'&&row.chart===chart&&row.title==='TB CONTROL CONSULT'&&row.date==='2026.09.17'&&row.sourcePage==='179799026'&&row.pdf===tbCurrentConsultPdf()
 const contact=!!e?.saved.some(r=>r.id==='500001'&&r.date==='2026.09.18'&&r.reason==='TB RECOMMENDATIONS — SUPPLIED ADMINISTRATIVE DOCUMENTATION'),note=!!e?.notes['500001']?.some(n=>n.complete&&!!n.created&&n.text===TB_RECOMMENDATION_NOTE)
 return{cihTbCurrentConsultBound:bound,cihTbCurrentConsultViewed:bound&&s.viewed,cihTbCurrentConsultConversationSaved:bound&&s.viewed&&contact&&note}
}
