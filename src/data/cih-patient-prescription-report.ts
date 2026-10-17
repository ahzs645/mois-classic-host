import {createStore} from './sessionStore'
import type {Med} from '../screens/medication-model'
import {identityBlock,runningHeader,type PrintContext} from './printPages'
const day=(v:string)=>v.slice(0,10).replaceAll('/','.').replaceAll('-','.')
export function prescriptionReportRows(rows:Med[],params:PrintContext['params']){
 const from=day(String(params.from??'')),to=day(String(params.to??''))
 if(!/^\d{4}\.\d{2}\.\d{2}$/.test(from)||!/^\d{4}\.\d{2}\.\d{2}$/.test(to)||from>to)return []
 return rows.filter(row=>!row.voided&&day(row.order)>=from&&day(row.order)<=to)
}
export function patientPrescriptionsPage(ctx:PrintContext){
 const rows=prescriptionReportRows(ctx.prescriptions??[],ctx.params)
 return [...runningHeader(['PATIENT PRESCRIPTIONS AS OF 2026/09/18'],false),...identityBlock(ctx.patient),'%S%PRESCRIPTIONS (INCLUDING CPP HISTORICAL RECORDS)',...rows.flatMap(row=>['%U%'+row.order+'    '+row.med+'    '+row.type,row.dose,row.amount,row.comment]),'%G%FICTIONAL TRAINING RECORD — no prescription is issued.'].join('\n')
}
export const cihPatientPrescriptionPrint=createStore<{jobs:{chart:string;printer:string;rowIds:string[];pdf:string}[]}>({jobs:[]})
/** A genuine local PDF with the exact supplied report text. It is a training
 * patient list, never the serialized CPP stationery or a issued prescription. */
export function trainingTextPdf(page:string){
 const lines=page.replaceAll(/%[A-Z]+%/g,'').replaceAll(/[^\x20-\x7e\n]/g,'?').split('\n').flatMap(line=>line.match(/.{1,90}/g)??['']).slice(0,52)
 const escape=(line:string)=>line.replaceAll('\\','\\\\').replaceAll('(','\\(').replaceAll(')','\\)')
 const stream='BT /F1 9 Tf 28 760 Td 12 TL '+lines.map((line,i)=>(i?'T* ':'')+'('+escape(line)+') Tj').join('\n')+' ET'
 const objects=['<</Type/Catalog/Pages 2 0 R>>','<</Type/Pages/Kids[3 0 R]/Count 1>>','<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Resources<</Font<</F1 5 0 R>>>>/Contents 4 0 R>>',`<</Length ${stream.length}>>\nstream\n${stream}\nendstream`,'<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>'];let out='%PDF-1.4\n';const offsets:number[]=[];objects.forEach((o,i)=>{offsets.push(out.length);out+=`${i+1} 0 obj\n${o}\nendobj\n`});const xref=out.length;return out+`xref\n0 6\n0000000000 65535 f \n`+offsets.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`
}
export function filePatientPrescriptionReport(chart:string,rows:Med[],params:PrintContext['params'],printer:string,page:string){if(!printer)return false;const selected=prescriptionReportRows(rows,params);cihPatientPrescriptionPrint.set(s=>({jobs:[...s.jobs,{chart,printer,rowIds:selected.map(row=>row.id),pdf:trainingTextPdf(page)}]}));return true}
