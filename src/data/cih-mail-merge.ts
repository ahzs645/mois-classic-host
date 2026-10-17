import {createStore} from './sessionStore'
import type {ChartNavigatorRow} from './chartUtilities'
/** Only the navigator's actual included charts enter a local mail-merge job.
 * Patient names/body remain local records, never tutorial action metadata. */
export const cihMailMerge=createStore(()=>({included:[] as ChartNavigatorRow[],jobs:[] as {id:string;template:string;charts:string[];addRecord:boolean}[]}))
export function prepareCihMailMerge(rows:ChartNavigatorRow[]){cihMailMerge.set(state=>({...state,included:rows.map(row=>({...row}))}))}

import {cihReportMove,emptyReportFolder,reportScope} from './cih-report-move'
import {MOIS_TODAY} from './patients'
export function fileCihMailMergeCopies(id:string,template:string,provider:string,rows:ChartNavigatorRow[]){
 cihReportMove.set(state=>{const folders={...state.folders};for(const row of rows){const key=reportScope(row.chart,'documents'),folder=folders[key]??emptyReportFolder(),documentId=`${id}-${row.chart}`;folders[key]={...folder,records:{...folder.records,[documentId]:{id_document:documentId,id_chart:row.chart,dtm_date:MOIS_TODAY,str_author:provider,str_doc_type:'MISC',str_note:template,str_source:'LOCAL-MAIL-MERGE',str_comment:`Template: ${template}\nPatient: ${row.name}\nDate: ${MOIS_TODAY}\nLocal fictional administrative mail-merge rehearsal. Unavailable template body remains unfilled; no physical print or mailing occurs.`,str_report:'',str_result_status:'F',num_attachments:'0'}}}};return {...state,folders}})
}
export function cihMailMergeSnapshot(chart:string){const merge=cihMailMerge.get(),reports=cihReportMove.get(),job=merge.jobs.at(-1);const documents=Object.values(reports.folders).flatMap(folder=>Object.values(folder.records)).filter(record=>record.str_source==='LOCAL-MAIL-MERGE');return {cihMailMergeIncluded:merge.included.length,cihMailMergePrinted:merge.jobs.length>0,cihMailMergeCopies:documents.length,cihMailMergeCopiesMatch:!!job&&job.charts.every(chart=>!job.addRecord||documents.some(record=>record.id_document===`${job.id}-${chart}`)),cihMailMergeCurrentCopySaved:documents.some(record=>record.id_chart===chart)}}
