import type {ChartAttachment} from './charts/types'
import {trainingTextPdf} from './cih-patient-prescription-report'
import {saveLocalMeasureRecord,localMeasureRecord} from './cih-moved-measures'
import {replaceDocumentAttachment} from './cih-document-attachments'
export const CIH_RNC_RESULT_FILE='RNC-PROVIDED-RESULT-TRAINING.pdf'
export const cihRncResultFiles:Record<string,ChartAttachment>={}
export function seedCihRncResultReview(chart:string){if(chart!=='900167')return false;const row=localMeasureRecord(chart,'source-sti-result-1');if(!row)return false;const text='FICTIONAL PROVIDED LAB REPORT - LOCAL TRAINING ONLY\nChart:900167\nRecord:source-sti-result-1\nTest:SUPPLIED STI RESULT\nResult:SUPPLIED COMPLETED RESULT\nCollected:2026.09.18\nClinical interpretation and treatment directions are unprovided.';cihRncResultFiles[CIH_RNC_RESULT_FILE]={kind:'pdf',url:'data:application/pdf;base64,'+btoa(trainingTextPdf(text))};const record={...row,str_move_patient:'RN(C) ORDERER, TRAINING',str_move_age:'38',str_link:CIH_RNC_RESULT_FILE,num_attachments:'1',str_report:text};saveLocalMeasureRecord(chart,record);replaceDocumentAttachment(chart,record,CIH_RNC_RESULT_FILE,false,'measures');return true}
