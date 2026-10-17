import {createStore} from './sessionStore'
import type {AttachedLetter} from './letterDocs'
import {censusInitialEncounterSession,seedCensusEncounter,recordCensusEncounterSession} from './cih-census-encounters'
import {workspaceStore} from './workspaceStore'
import {CII_PCP_CHART,CII_PCP_FIXTURE,CII_PCP_TEMPLATE,CII_PCP_GIVEN,CII_PCP_CONTACT_STATES,CII_PCP_RECIPIENTS,CII_PCP_TASK,CII_PCP_TEAM,CII_PCP_CAPTURED_PARAGRAPH,CII_PCP_GIVEN_NOTE} from './cih-cii-pcp-contract'
export type CiiPcpRecipient=typeof CII_PCP_RECIPIENTS[number]
export interface CiiPcpDraft {encounter:string;endIsolation:string;contactState:string;recipient:CiiPcpRecipient|null;recipientScopeVerified:boolean}
export interface CiiPcpSaved {record:AttachedLetter;fields:CiiPcpDraft}
export const ciiPcpSource=createStore(()=>({draft:{encounter:'500001',endIsolation:'',contactState:'',recipient:null,recipientScopeVerified:false} as CiiPcpDraft,saved:[] as CiiPcpSaved[]}))
export function configureCiiPcpSource(fixture:string){
 if(fixture!==CII_PCP_FIXTURE)return
 seedCensusEncounter(CII_PCP_CHART,'source','C19 NEW CASE')
 const seeded=censusInitialEncounterSession(CII_PCP_CHART)!
 recordCensusEncounterSession(CII_PCP_CHART,{...seeded,saved:seeded.saved.map(enc=>({...enc,code:'R',mode:'TL',provider:'TECHNICAL SUPPORT'})),notes:{'500001':[{key:'provided-cii-pcp-note',text:CII_PCP_GIVEN_NOTE,author:'TECHNICAL SUPPORT',createdBy:'TECHNICAL SUPPORT',created:'2026.09.18 09:00',complete:true}]}})
}
export function ciiPcpBlocks(fields:CiiPcpDraft){const state=CII_PCP_CONTACT_STATES.map(text=>(text===fields.contactState?'[X] ':'[ ] ')+text);return[
 {source:'source81012015-captured-consult-coding',lines:['CONSULT NOTE','CONSULTATION','<Not Coded>','LOINC 11488-4']},
 {source:'source81012015-captured-pcp-body',lines:[`To: Dr. ${fields.recipient?.name??''}`,`From: Northern Health Authority`,'Re: COVID-19 Active Daily Monitoring',`Name: ${CII_PCP_GIVEN.name}; PHN ${CII_PCP_GIVEN.phn}; DOB ${CII_PCP_GIVEN.dob}`,`Contact Numbers: ${CII_PCP_GIVEN.phone}`,`Address: ${CII_PCP_GIVEN.address}, ${CII_PCP_GIVEN.city}`,`Primary Care Provider: ${fields.recipient?.name??''}`,`End Date of Isolation: ${fields.endIsolation}`,`Dear Dr. ${fields.recipient?.name??''},`,`${CII_PCP_GIVEN.name} has tested positive for COVID-19. ${CII_PCP_CAPTURED_PARAGRAPH}`,'At the time of this letter, public health has:',...state]},
 {source:'source81012015-local-external-recipient-provenance',lines:fields.recipient?[fields.recipient.key,fields.recipient.name,fields.recipient.city,fields.recipient.source]:[]},
]}
const sourceNotePresent=(encounter:string)=>{const session=censusInitialEncounterSession(CII_PCP_CHART);return !!session?.saved.some(enc=>enc.id===encounter&&enc.reason==='C19 NEW CASE')&&!!session.notes[encounter]?.some(note=>note.complete&&note.text===CII_PCP_GIVEN_NOTE)}
export function retainCiiPcpLetter(chart:string,record:AttachedLetter){
 const fields=structuredClone(ciiPcpSource.get().draft)
 if(chart!==CII_PCP_CHART||record.chart!==chart||record.doc!=='consult'||record.type!=='CONSULTATION'||record.template!==CII_PCP_TEMPLATE||record.orderId||record.encounterId!==fields.encounter||!sourceNotePresent(fields.encounter))return false
 ciiPcpSource.set(state=>({...state,saved:[{record:structuredClone(record),fields},...state.saved.filter(saved=>saved.record.id!==record.id)]}));return true
}
export function actualCiiPcpLetter(chart:string,id?:string){
 if(chart!==CII_PCP_CHART)return
 return ciiPcpSource.get().saved.find(({record,fields})=>(!id||record.id===id)&&record.chart===chart&&record.doc==='consult'&&record.type==='CONSULTATION'&&record.template===CII_PCP_TEMPLATE&&!record.code&&!record.orderId&&record.status==='UNDISTRIBUTED'&&record.encounterId===fields.encounter&&sourceNotePresent(fields.encounter)&&fields.recipientScopeVerified&&fields.recipient?.key==='provided-external-north'&&fields.recipient.source==='EXTERNAL'&&fields.recipient.city===CII_PCP_GIVEN.recipientCity&&record.recipient===fields.recipient.name&&fields.endIsolation==='Date Unknown'&&CII_PCP_CONTACT_STATES.includes(fields.contactState as typeof CII_PCP_CONTACT_STATES[number])&&JSON.stringify(record.sourceTextBlocks)===JSON.stringify(ciiPcpBlocks(fields)))
}
export function ciiPcpTaskArgs(chart:string,id:string|null){const saved=id?actualCiiPcpLetter(chart,id):undefined;if(!saved||saved.fields.contactState===CII_PCP_CONTACT_STATES[2]||JSON.stringify(ciiPcpBlocks(ciiPcpSource.get().draft))!==JSON.stringify(saved.record.sourceTextBlocks))return;return {chart,patient:CII_PCP_GIVEN.name,linkedTo:'Consult - record id: '+saved.record.id}}
export function ciiPcpOutcomes(chart:string):Record<string,boolean|number>{if(chart!==CII_PCP_CHART)return{};const letter=actualCiiPcpLetter(chart),task=letter&&workspaceStore.get().tasks.find(task=>task.chart===chart&&task.linkedTo==='Consult - record id: '+letter.record.id&&!task.user&&task.team===CII_PCP_TEAM&&task.task===CII_PCP_TASK&&task.p==='M');return {cihCiiPcpLetterSaved:!!letter,cihCiiPcpClericalTaskSaved:!!task,cihCiiPcpLetterCount:ciiPcpSource.get().saved.length,cihCiiPcpNoFulfillmentOrder:!!letter&&!letter.record.orderId,cihCiiPcpContactedSaved:letter?.fields.contactState===CII_PCP_CONTACT_STATES[0],cihCiiPcpUndeterminedSaved:letter?.fields.contactState===CII_PCP_CONTACT_STATES[1],cihCiiPcpThreeAttemptChoiceSaved:letter?.fields.contactState===CII_PCP_CONTACT_STATES[2]}}
