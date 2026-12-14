import {PDFDocument,StandardFonts,rgb} from '@cantoo/pdf-lib'
import paper from './cih-sendfax-training-paper.json'
import {createStore} from './sessionStore'
import {MOIS_TODAY} from './clock'
export type SourceFaxRole='user'|'coordinator'|'nhvc'
export type SourceFaxConfig={host:string;gateway:'XML'|'Outlook';authentication:'SSO'|'Basic';usernamePresent:boolean;passwordPresent:boolean;rememberPassword:boolean;emailMode:'account'|'none'|'other';webPhonebook:boolean;localPhonebook:boolean;fullInterface:boolean;cover:string;faxPrinter:string;reportPrinter:string;fitMargins:boolean;printAsImages:boolean}
export type SourceFaxContact={id:string;name:string;company:string;fax:string;folders:string[];deleted?:boolean}
export type SourceFaxRecipient={id:string;name:string;company:string;fax:string;contactId?:string}
export type SourceFaxPage={id:string;sourceIndex:number;send:boolean}
export type SourceFaxJob={id:string;status:'QUEUED LOCAL'|'FAILED PROVIDED';error:string;recipients:SourceFaxRecipient[];pdfBase64:string;pageCount:number;sourceJob?:string;delayDate?:string;delayTime?:string}
export type FaxAnnotation={pageId:string;points:readonly (readonly [number,number])[];colour:string;width:number}
const initialConfig=():SourceFaxConfig=>({host:'',gateway:'Outlook',authentication:'SSO',usernamePresent:false,passwordPresent:false,rememberPassword:false,emailMode:'none',webPhonebook:false,localPhonebook:true,fullInterface:false,cover:'No Cover Sheet',faxPrinter:'',reportPrinter:'',fitMargins:false,printAsImages:false})
type State={enabled:boolean;role:SourceFaxRole;computer:string;configs:Record<string,SourceFaxConfig>;contacts:SourceFaxContact[];recipients:SourceFaxRecipient[];pages:SourceFaxPage[];selectedPage:string;subject:string;comments:string;sender:string;annotations:FaxAnnotation[];jobs:SourceFaxJob[];savedFax?:{pdfBase64:string;pageCount:number;pageIds:string[];recipients:SourceFaxRecipient[];subject:string;comments:string};configSaveCount:number;contactSaveCount:number;localLogin:boolean;site:string;installed:boolean;phonebook:string;transientRecipientEdited:boolean;resubmissionCount:number}
const fresh=():State=>({enabled:false,role:'user',computer:'TRAINING COMPUTER 1',configs:{},contacts:[],recipients:[],pages:[],selectedPage:'',subject:'',comments:'',sender:'PROVIDED FICTIONAL TRAINING CLINIC',annotations:[],jobs:[],configSaveCount:0,contactSaveCount:0,localLogin:false,site:'',installed:true,phonebook:'Local Phone Book',transientRecipientEdited:false,resubmissionCount:0})
export const sourceFax=createStore<State>(fresh)
export const sourceFaxConfig=()=>sourceFax.get().configs[sourceFax.get().computer]??initialConfig()
const sourceFolders=['Community Pharmacies Import 2021-01-12','Physician Import from CMOIS 2021-01-12']
export function enableSourceFax(role:SourceFaxRole='user'){
 const failed:SourceFaxJob={id:'provided-failed-fax-1',status:'FAILED PROVIDED',error:'800',recipients:[{id:'provided-recipient-1',name:'TRAINING RECEIVER',company:'Provided fictional prior fax',fax:'202-555-0100'}],pdfBase64:paper.pdfBase64,pageCount:paper.pageCount}
 sourceFax.set({...fresh(),enabled:true,role,contacts:[{id:'provided-contact-1',name:'TRAINING FAMILY PROVIDER - 2026-09-01',company:'Provided fictional source directory',fax:'202-555-0101',folders:role==='user'?['Personal Contacts']:role==='nhvc'?sourceFolders:['VMTMCB Provider External Contacts','VMTMCB Provider External Clinic Contacts']},{id:'provided-contact-2',name:'TRAINING PHARMACY - 2026-09-01',company:'Provided fictional pharmacy source',fax:'202-555-0102',folders:role==='user'?['Personal Contacts']:role==='nhvc'?sourceFolders:['VMTMCB Pharmacy']}],jobs:[failed]})
}
export function saveSourceFaxConfig(config:SourceFaxConfig):boolean{
 if(!sourceFax.get().enabled||!config.host.trim()||(config.authentication==='Basic'&&(!config.usernamePresent||!config.passwordPresent)))return false
 sourceFax.set(s=>({...s,configs:{...s.configs,[s.computer]:{...config}},configSaveCount:s.configSaveCount+1}));return true
}
export function insertSourceFaxPaper(){sourceFax.set(s=>({...s,pages:[...s.pages,...Array.from({length:paper.pageCount},(_,i)=>({id:'source-fax-page-'+(s.pages.length+i+1),sourceIndex:i,send:true}))],selectedPage:s.selectedPage||'source-fax-page-'+(s.pages.length+1)}))}
export function sourceFaxSelectPage(id:string){if(sourceFax.get().pages.some(p=>p.id===id))sourceFax.set(s=>({...s,selectedPage:id}))}
export function sourceFaxModifyPage(action:'delete'|'first'|'up'|'down'|'last'|'exclude'|'restore'){
 const s=sourceFax.get(),i=s.pages.findIndex(p=>p.id===s.selectedPage);if(i<0)return false
 let pages=[...s.pages];const page=pages[i]!
 if(action==='delete')pages.splice(i,1)
 else if(action==='exclude'||action==='restore')pages[i]={...page,send:action==='restore'}
 else{pages.splice(i,1);const destination=action==='first'?0:action==='last'?pages.length:action==='up'?Math.max(0,i-1):Math.min(pages.length,i+1);pages.splice(destination,0,page)}
 sourceFax.set(p=>({...p,pages,selectedPage:pages.some(row=>row.id===p.selectedPage)?p.selectedPage:pages[Math.min(i,pages.length-1)]?.id??''}));return true
}
export function sourceFaxAddRecipient(recipient:SourceFaxRecipient):boolean{if(!recipient.fax.trim())return false;sourceFax.set(s=>({...s,recipients:[...s.recipients,{...recipient,id:'local-recipient-'+(s.recipients.length+1)}]}));return true}
export function sourceFaxEditRecipient(id:string,patch:Partial<SourceFaxRecipient>){sourceFax.set(s=>({...s,recipients:s.recipients.map(r=>r.id===id?{...r,...patch}:r),transientRecipientEdited:true}))}
export function saveSourceFaxContact(input:Omit<SourceFaxContact,'id'>,id?:string):string|undefined{
 if(!input.name.trim()||!input.fax.trim()||!input.folders.length)return
 const nextId=id??'local-contact-'+(sourceFax.get().contactSaveCount+1)
 sourceFax.set(s=>({...s,contacts:id?s.contacts.map(c=>c.id===id?{...c,...input}:c):[...s.contacts,{...input,id:nextId}],contactSaveCount:s.contactSaveCount+1}));return nextId
}
export function copySourceFaxContact(id:string,folder:string):boolean{const contact=sourceFax.get().contacts.find(c=>c.id===id);if(!contact)return false;sourceFax.set(s=>({...s,contacts:s.contacts.map(c=>c.id===id?{...c,folders:[...new Set([...c.folders,folder])]}:c)}));return true}
export function removeSourceFaxContactFromFolder(id:string,folder:string):boolean{
 const contact=sourceFax.get().contacts.find(c=>c.id===id);if(!contact?.folders.includes(folder))return false
 sourceFax.set(s=>({...s,contacts:s.contacts.map(c=>c.id===id?{...c,folders:c.folders.filter(f=>f!==folder)}:c).filter(c=>c.folders.length>0)}));return true
}
export function sourceFaxRemoveImportedCopies(id:string,keepFolder:string):boolean{
 const contact=sourceFax.get().contacts.find(c=>c.id===id);if(!contact?.folders.includes(keepFolder))return false
 sourceFax.set(s=>({...s,contacts:s.contacts.map(c=>c.id===id?{...c,folders:[keepFolder]}:c)}));return true
}
export function markSourceFaxContactDeleted(id:string):boolean{
 const contact=sourceFax.get().contacts.find(c=>c.id===id);if(!contact||!contact.folders.includes('Updated')||contact.folders.length!==1)return false
 sourceFax.set(s=>({...s,contacts:s.contacts.map(c=>c.id===id?{...c,name:'(deleted) '+c.name.replace(/^\(deleted\) /,''),fax:'',deleted:true}:c),contactSaveCount:s.contactSaveCount+1}));return true
}
export async function sourceFaxPdf():Promise<{pdfBase64:string;pageCount:number;pageIds:string[]} | undefined>{
 const s=sourceFax.get(),pages=s.pages.filter(p=>p.send);if(!pages.length)return
 const source=await PDFDocument.load(Uint8Array.from(atob(paper.pdfBase64),c=>c.charCodeAt(0))),out=await PDFDocument.create(),font=await out.embedFont(StandardFonts.Helvetica),config=sourceFaxConfig()
 if(config.cover!=='No Cover Sheet'){
  const cover=out.addPage([612,792]),recipient=s.recipients[0];const lines=['CONFIDENTIAL FAX — LOCAL TRAINING COPY',config.cover,'Date: '+MOIS_TODAY,'Number of Pages (incl. cover): '+(pages.length+1),'To: '+(recipient?.name??''),'Fax Number: '+(recipient?.fax??''),'From: '+s.sender,'Re: '+s.subject,'Comments: '+s.comments]
  lines.forEach((line,i)=>cover.drawText(line.slice(0,90).replace(/[^\x20-\x7E]/g,'?'),{x:45,y:745-i*28,font,size:i===0?14:11}))
 }
 const copied=await out.copyPages(source,pages.map(p=>p.sourceIndex));copied.forEach((page,i)=>{out.addPage(page);for(const annotation of s.annotations.filter(a=>a.pageId===pages[i]!.id)){const points=annotation.points;for(let j=1;j<points.length;j++){const p=points[j-1]!,q=points[j]!;page.drawLine({start:{x:p[0]*page.getWidth(),y:(1-p[1])*page.getHeight()},end:{x:q[0]*page.getWidth(),y:(1-q[1])*page.getHeight()},thickness:annotation.width,color:annotation.colour==='#ff0000'?rgb(1,0,0):annotation.colour==='#0000ff'?rgb(0,0,1):rgb(0,0,0)})}}})
 const bytes=await out.save();let binary='';for(const byte of bytes)binary+=String.fromCharCode(byte);return{pdfBase64:btoa(binary),pageCount:out.getPageCount(),pageIds:pages.map(p=>p.id)}
}
export async function saveSourceFax():Promise<boolean>{const pdf=await sourceFaxPdf();if(!pdf)return false;sourceFax.set(s=>({...s,savedFax:{...pdf,recipients:s.recipients.map(r=>({...r})),subject:s.subject,comments:s.comments}}));return true}
export async function queueSourceFax():Promise<boolean>{const s=sourceFax.get();if(!s.recipients.length||s.recipients.some(r=>!r.fax.trim()))return false;const pdf=await sourceFaxPdf();if(!pdf)return false;sourceFax.set(p=>({...p,jobs:[...p.jobs,{id:'local-fax-'+(p.jobs.length+1),status:'QUEUED LOCAL',error:'',recipients:p.recipients.map(r=>({...r})),pdfBase64:pdf.pdfBase64,pageCount:pdf.pageCount}]}));return true}
export function resubmitSourceFax(id:string,fax:string,delayDate?:string,delayTime?:string):boolean{
 const s=sourceFax.get(),job=s.jobs.find(j=>j.id===id);if(!job||!fax.trim()||(delayDate&&!delayTime))return false
 sourceFax.set(p=>({...p,jobs:[...p.jobs,{...job,id:'local-resubmission-'+(p.resubmissionCount+1),status:'QUEUED LOCAL',error:'',sourceJob:id,recipients:job.recipients.map(r=>({...r,fax})),...(delayDate?{delayDate,delayTime}:{} )}],resubmissionCount:p.resubmissionCount+1}));return true
}
export function sourceFaxOutcomes():Record<string,string|boolean|number>{
 const s=sourceFax.get();if(!s.enabled)return{};const c=sourceFaxConfig(),contact=s.contacts.find(r=>r.id==='provided-contact-1'),jobs=s.jobs.filter(j=>j.status==='QUEUED LOCAL')
 const originalFolder=s.role==='nhvc'?sourceFolders[0]:'VMTMCB Provider External Contacts'
 const secondFolder=s.role==='nhvc'?sourceFolders[1]:'VMTMCB Provider External Clinic Contacts'
 const pharmacy=s.contacts.find(c=>c.id==='provided-contact-2')
 return{
   sourceFaxFirstCopyRemoved:!!contact&&!contact.folders.includes(originalFolder)&&contact.folders.includes(secondFolder),
   sourceFaxOtherContactRetained:!!pharmacy&&!pharmacy.deleted&&pharmacy.fax==='202-555-0102'&&
     (s.role==='nhvc'?sourceFolders.every(folder=>pharmacy.folders.includes(folder)):pharmacy.folders.includes('VMTMCB Pharmacy')),
   sourceFaxRole:s.role,sourceFaxInstalled:s.installed,sourceFaxComputerConfigured:!!s.configs[s.computer],sourceFaxComputerCount:Object.keys(s.configs).length,sourceFaxSettingsSaveCount:s.configSaveCount,sourceFaxXmlGateway:c.gateway==='XML',sourceFaxBasicSaved:c.authentication==='Basic'&&c.usernamePresent&&c.passwordPresent,sourceFaxSsoSaved:c.authentication==='SSO'&&c.emailMode==='account',sourceFaxRememberPassword:c.rememberPassword,sourceFaxWebPhonebook:c.webPhonebook,sourceFaxFullInterface:c.fullInterface,sourceFaxFitMargins:c.fitMargins,sourceFaxPrintAsImages:c.printAsImages,sourceFaxMapped:c.faxPrinter.includes('XM Fax'),sourceFaxReportMapped:c.reportPrinter==='Client/TRAINING COMPUTER 1/XM Fax',sourceFaxPageCount:s.pages.length,sourceFaxIncludedPageCount:s.pages.filter(p=>p.send).length,sourceFaxSelectedPage:s.selectedPage,sourceFaxRecipientCount:s.recipients.length,sourceFaxDestinationReady:s.recipients.length>0&&s.recipients.every(r=>!!r.fax.trim()),sourceFaxSavedPdf:!!s.savedFax?.pdfBase64,sourceFaxSavedPageCount:s.savedFax?.pageIds.length??0,sourceFaxSavedPdfPageCount:s.savedFax?.pageCount??0,sourceFaxQueueCount:jobs.length,sourceFaxQueueHasRealPdf:jobs.length>0&&jobs.every(j=>!!j.pdfBase64&&j.pageCount>0),sourceFaxFailedOriginalRetained:s.jobs.some(j=>j.id==='provided-failed-fax-1'&&j.status==='FAILED PROVIDED'&&j.error==='800'),sourceFaxResubmissionCount:s.resubmissionCount,sourceFaxContactCount:s.contacts.length,sourceFaxContactSaveCount:s.contactSaveCount,sourceFaxImportedOriginalRemoved:!contact,sourceFaxCustomUpdatedActual:s.contacts.some(c=>c.name==='TRAINING FAMILY PROVIDER - 2026-09-18'&&c.folders.includes('VMTMCB Custom')&&c.fax==='202-555-0111'),sourceFaxUpdatedFolderActual:!!contact&&contact.folders.length===1&&contact.folders[0]==='Updated'&&contact.fax==='202-555-0111'&&contact.name==='TRAINING FAMILY PROVIDER - 2026-09-18',sourceFaxProvidedContactCopiedUpdated:contact?.folders.includes('Updated')??false,sourceFaxProvidedContactOnlyUpdated:!!contact&&contact.folders.length===1&&contact.folders[0]==='Updated',sourceFaxProvidedContactDeletedRetained:!!contact&&!!contact.deleted&&!contact.fax&&contact.name.startsWith('(deleted) '),sourceFaxTransientRecipientEdited:s.transientRecipientEdited,sourceFaxInkCount:s.annotations.length,sourceFaxLocalLogin:s.localLogin,sourceFaxNoExternalTransmission:true}
}

export const SOURCE_XM_FAX_PRINTER='Client/TRAINING COMPUTER 1/XM Fax'
export const isSourceFax=()=>sourceFax.get().enabled
/** Bridge only the actually committed MOIS workstation settings. */
export function commitSourceFaxMoisPrinters(printers:{Fax:string;Report:string}){if(!isSourceFax())return;sourceFax.set(s=>({...s,configs:{...s.configs,[s.computer]:{...sourceFaxConfig(),faxPrinter:printers.Fax,reportPrinter:printers.Report}},configSaveCount:s.configSaveCount+1}))}
