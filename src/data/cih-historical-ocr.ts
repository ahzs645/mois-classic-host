import {createStore} from './sessionStore'
import asset from './cih-historical-ocr.json'
import {saveCihHealthIssue} from './cih-health-issues'
import {cihDocuments} from './cih-document-session'
/** Text extracted from these actual neutral PDF bytes with MuPDF; this is the
 * source's already-available-text branch, not optical image recognition. */
export const CIH_OCR_IMAGE=asset.imageName
export const cihHistoricalOcrImage='data:image/png;base64,'+asset.imageBytes
export const cihHistoricalOcrOptions=createStore<{range:'All'|'Selected Pages'|'Current Page'|'Pages:';pages:string;applied:boolean;cancelled:boolean;selectedCount:number}>(()=>({range:'All',pages:'',applied:false,cancelled:false,selectedCount:0}))
export function cancelCihHistoricalOcrOptions(){cihHistoricalOcrOptions.set(s=>({...s,cancelled:true}))}
export function applyCihHistoricalOcrOptions(range:'All'|'Selected Pages'|'Current Page'|'Pages:',pages:string,count:number){
 if(!Number.isInteger(count)||count<1||count>50||range==='Selected Pages')return false
 const selected=new Set<number>()
 if(range==='All')for(let i=1;i<=count;i++)selected.add(i)
 else if(range==='Current Page')selected.add(1)
 else {for(const token of pages.split(',')){const match=/^\s*(\d+)(?:\s*-\s*(\d+))?\s*$/.exec(token);if(!match)return false;const start=Number(match[1]),end=Number(match[2]??match[1]);if(start<1||end<start||end>count)return false;for(let i=start;i<=end;i++)selected.add(i)}}
 cihHistoricalOcrOptions.set({range,pages,applied:true,cancelled:false,selectedCount:selected.size});return true
}
export const CIH_OCR_FILE=asset.fileName
export const CIH_OCR_AVAILABLE=asset.extractedText
export const CIH_OCR_RETAINED=asset.retainedText
export const cihHistoricalOcrAttachment={kind:'pdf' as const,url:'data:application/pdf;base64,'+asset.bytes}
export function cihHistoricalOcrSeed(){
 saveCihHealthIssue('900149',{id_health_issue:'cih-historical-condition-active',dtm_start:'2026/09/17',str_problem_name:'PROVIDED NEUTRAL ACTIVE RECORD',str_comment:'Fictional administrative record supplied for chart-selection training; no coded diagnosis or clinical assessment.'})
 saveCihHealthIssue('900149',{id_health_issue:'cih-historical-condition-stopped',dtm_start:'2026/09/16',dtm_resolve:'2026/09/17',str_problem_name:'PROVIDED NEUTRAL STOPPED RECORD',str_comment:'Already-stopped fictional administrative record; no clinical change is made by including it.'})
 cihDocuments.set(s=>({...s,files:[{name:CIH_OCR_FILE,pages:1,owner:'TRAINING',rotation:0,attached:false},{name:CIH_OCR_IMAGE,pages:1,owner:'TRAINING',rotation:0,attached:false},...s.files.filter(f=>f.name!==CIH_OCR_FILE&&f.name!==CIH_OCR_IMAGE)]}))}
export function cihAvailableFileText(name:string){return name===CIH_OCR_FILE?CIH_OCR_AVAILABLE:undefined}
