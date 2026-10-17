import {createStore} from './sessionStore'
import {cihProgrammeProfile} from './cih-programme-source'
import {cihOrders,saveCihOrder} from './cih-order-records'
import {documentAttachmentBinding} from './cih-document-attachments'
import {trainingTextPdf} from './cih-patient-prescription-report'
import type {ChartAttachment} from './charts/types'
import {PROGRAMME_NGC_LAB_ORDER,PROGRAMME_NGC_LAB_FILE,PROGRAMME_NGC_LAB_DESCRIPTION,PROGRAMME_NGC_LAB_HEADER} from './cih-programme-lab-contract'
export const programmeLabPdf=trainingTextPdf(PROGRAMME_NGC_LAB_HEADER)
export const programmeLabPaperFiles:Record<string,ChartAttachment>={[PROGRAMME_NGC_LAB_FILE]:{kind:'pdf',url:'data:application/pdf;base64,'+btoa(programmeLabPdf)}}
export const programmeLabPaperWitness=createStore<Record<string,boolean>>({})
export function seedProgrammeLab(chart:string){saveCihOrder(chart,{id_order:PROGRAMME_NGC_LAB_ORDER,id_chart:chart,dtm_ord_date:'2026/09/18',str_order_type:'LAB',str_order_by:'TRAINING CLINICIAN',str_performed_by:'',str_description:PROGRAMME_NGC_LAB_DESCRIPTION,str_code:'',str_status:'IP',str_copy_to:'',str_link:PROGRAMME_NGC_LAB_FILE,num_attachments:'1',cih_programme_provided_lab:'Y',str_note:'Supplied existing header metadata only; clinical tests, identifiers and approved requisition body are not supplied. Copies To is to be aligned with the provided header.'})}
export function cihProgrammeLabSnapshot(chart:string):Record<string,boolean|number|string>{if(cihProgrammeProfile(chart)?.kind!=='ngc'||cihProgrammeProfile(chart)?.scenario!=='lab-cc')return {};const row=cihOrders(null,chart).find(r=>r.id_order===PROGRAMME_NGC_LAB_ORDER),bound=row?documentAttachmentBinding(chart,row,undefined,'orders'):undefined,retained=!!row&&row.str_order_type==='LAB'&&row.str_code===''&&row.str_description===PROGRAMME_NGC_LAB_DESCRIPTION&&row.dtm_ord_date==='2026/09/18'&&row.str_order_by==='TRAINING CLINICIAN'&&bound?.file===PROGRAMME_NGC_LAB_FILE&&bound.replacements===0&&bound.unlinks===0&&programmeLabPdf.startsWith('%PDF-1.4');return {cihProgrammeNgcLabHeaderRead:!!programmeLabPaperWitness.get()[chart]&&retained,cihProgrammeNgcLabCopiesSaved:retained&&row?.str_copy_to==='NGC 1 NHA',cihProgrammeNgcLabOriginalRetained:retained}}
