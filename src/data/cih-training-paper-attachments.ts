import cppPapers from './cih-cpp-training-paper.json'
import files from './cih-training-paper-attachments.json'
import type {ChartAttachment} from './charts/types'
export const cihTrainingPaperAttachments:Record<string,ChartAttachment>=Object.fromEntries(Object.entries({...files,...cppPapers}).map(([name,bytes])=>[name,{kind:'pdf' as const,url:'data:application/pdf;base64,'+bytes}]))

/** The loader exposes only papers provided for that exact fictional chart. */
export function cihTrainingPaperAttachmentsFor(chart:string):Record<string,ChartAttachment>{
 const allowed:Record<string,string[]>={'900138':['ASQ-PAPER-TRAINING.pdf'],'900139':['BPMH-PAPER-TRAINING.pdf','ALLERGY-PAPER-TRAINING.pdf','INJECTION-RX-TRAINING.pdf','INJECTION-MATCHED-RX-TRAINING.pdf'],'900140':['RISK-SUPPORT-TRAINING.pdf','ROI-SUPPORT-TRAINING.pdf']}
 return Object.fromEntries((allowed[chart]??[]).flatMap(name=>cihTrainingPaperAttachments[name]?[[name,cihTrainingPaperAttachments[name]!]]:[]))
}
