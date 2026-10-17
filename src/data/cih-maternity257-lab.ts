import {MATERNITY257_LAB_ORDER} from './cih-maternity257-lab-record-contract'
import {witset251Lab} from './cih-programme251-witset-lab-source'
import {WITSET251_LAB_RECIPIENT,WITSET251_LAB_AUTHOR} from './cih-programme251-witset-lab-contract'
import {createStore} from './sessionStore'
import {trainingTextPdf} from './cih-patient-prescription-report'
import type {ChartAttachment} from './charts/types'
import type {MoisRecord} from './charts'
import {saveCihOrder,cihOrders} from './cih-order-records'
import {documentAttachmentBinding} from './cih-document-attachments'
import {maternity257,isMaternity257} from './cih-maternity257-source'
import {teladoc256,isTeladoc256} from './cih-teladoc256-source'
import {TELADOC256_EXCELLERIS,TELADOC256_SOURCE,TELADOC256_PROVIDER} from './cih-teladoc256-contract'
import {MATERNITY257_CONFIG as CONFIG,MATERNITY257_CHART as CHART,MATERNITY257_CLINICIAN as CLINICIAN} from './cih-maternity257-contract'
/** Shared provided-header routing only: two maternity editions and a separate Teladoc site subscription recipient. */
const CASES={witset:{chart:'900251',patient:'TRAINING, WITSET HEADER SOURCE',recipient:WITSET251_LAB_RECIPIENT,sourcePage:'312443147',author:WITSET251_LAB_AUTHOR},pg:{chart:'900257',patient:'TRAINING, MATERNITY SOURCE',recipient:CONFIG.pg.team,sourcePage:CONFIG.pg.pageId,author:CLINICIAN},smithers:{chart:'900257',patient:'TRAINING, MATERNITY SOURCE',recipient:CONFIG.smithers.team,sourcePage:CONFIG.smithers.pageId,author:CLINICIAN},teladoc:{chart:'900256',patient:'TRAINING, TELADOC SOURCE',recipient:TELADOC256_EXCELLERIS,sourcePage:TELADOC256_SOURCE,author:TELADOC256_PROVIDER}} as const
export type ProgrammeLabSite=keyof typeof CASES
export function maternity257LabProfile(chart:string){if(chart==='900251'&&witset251Lab.get())return{key:'witset' as const,...CASES.witset};if(chart==='900256'&&isTeladoc256(chart)&&teladoc256.get().kind==='lab-cc')return{key:'teladoc' as const,...CASES.teladoc};const site=maternity257.get().site;return chart===CHART&&isMaternity257(chart)&&maternity257.get().scenario==='lab-cc'&&site?{key:site,...CASES[site]}:null}
export {MATERNITY257_LAB_ORDER} from './cih-maternity257-lab-record-contract'
export const MATERNITY257_LAB_DESCRIPTION='PROVIDED FICTIONAL LABORATORY HEADER'
export const maternity257LabFile=(site:ProgrammeLabSite)=>site==='witset'?'WITSET-PROVIDED-HEADER-TRAINING.pdf':site==='teladoc'?'TELADOC-PROVIDED-HEADER-TRAINING.pdf':'MATERNITY-'+site.toUpperCase()+'-PROVIDED-HEADER-TRAINING.pdf'
export const maternity257LabHeader=(site:ProgrammeLabSite)=>['FICTIONAL PREVIOUSLY PROVIDED LABORATORY HEADER','Chart:'+CASES[site].chart+' '+CASES[site].patient,'Provided date:2026.09.18','Prepared by:'+CASES[site].author,'Copies To:'+CASES[site].recipient,'Header routing metadata only. Clinical test selections, canonical laboratory codes and approved requisition body are not supplied.','No laboratory test is ordered or performed by this local training artifact.'].join('\n')
export const maternity257LabPdf=(site:ProgrammeLabSite)=>trainingTextPdf(maternity257LabHeader(site))
export const maternity257LabUrl=(site:ProgrammeLabSite)=>'data:application/pdf;base64,'+btoa(maternity257LabPdf(site))
export const maternity257LabFiles:Record<string,ChartAttachment>=Object.fromEntries((['pg','smithers','teladoc','witset']as const).map(site=>[maternity257LabFile(site),{kind:'pdf' as const,url:maternity257LabUrl(site)}]))
export const maternity257LabWitness=createStore<Record<string,string>>({})
export const isMaternity257Lab=(chart:string,id?:string)=>!!maternity257LabProfile(chart)&&(id===undefined||id===MATERNITY257_LAB_ORDER)
export function seedMaternity257Lab(chart:string=CHART){const c=maternity257LabProfile(chart);if(!c)return;saveCihOrder(chart,{id_chart:chart,id_order:MATERNITY257_LAB_ORDER,id_encounter:'500001',dtm_ord_date:'2026/09/18',str_order_type:'LAB',str_order_by:c.author,str_performed_by:'',str_code:'',str_description:MATERNITY257_LAB_DESCRIPTION,str_status:'IP',str_copy_to:'',str_link:maternity257LabFile(c.key),num_attachments:'1',cih_source_page:c.sourcePage,cih_maternity_provided_lab:'Y',str_note:'Previously provided header metadata only. No clinical test selections, canonical codes or approved requisition body are supplied.'})}
export function validMaternity257LabOrder(chart:string,r:MoisRecord){const c=maternity257LabProfile(chart);return !!c&&isMaternity257Lab(chart,r.id_order)&&r.id_chart===chart&&r.str_order_type==='LAB'&&!r.str_code&&r.str_description===MATERNITY257_LAB_DESCRIPTION&&r.str_order_by===c.author&&r.dtm_ord_date==='2026/09/18'&&r.id_encounter==='500001'&&r.str_link===maternity257LabFile(c.key)&&r.cih_source_page===c.sourcePage&&r.cih_maternity_provided_lab==='Y'&&(!r.str_copy_to||r.str_copy_to===c.recipient&&r.cih_maternity_lab_copies_selected==='Y')}
export function maternity257LabSnapshot(chart:string=CHART):Record<string,boolean>{const c=maternity257LabProfile(chart);if(!c)return{};const suppliedFile=maternity257LabFiles[maternity257LabFile(c.key)],r=cihOrders(null,chart).find(r=>r.id_order===MATERNITY257_LAB_ORDER),binding=r?documentAttachmentBinding(chart,r,undefined,'orders'):undefined,retained=!!r&&validMaternity257LabOrder(chart,r)&&binding?.file===maternity257LabFile(c.key)&&binding.replacements===0&&binding.unlinks===0&&maternity257LabPdf(c.key).startsWith('%PDF-1.4')&&suppliedFile?.kind==='pdf'&&suppliedFile.url===maternity257LabUrl(c.key),prefix=c.key==='witset'?'witset251Lab':chart==='900256'?'teladoc256Lab':'maternity257Lab';return{[prefix+'OriginalRetained']:retained,[prefix+'HeaderRead']:retained&&maternity257LabWitness.get()[chart]===maternity257LabFile(c.key),[prefix+'CopiesSaved']:retained&&r?.str_copy_to===c.recipient&&r?.cih_maternity_lab_copies_selected==='Y'}}
