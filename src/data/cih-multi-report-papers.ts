import bytes from './cih-multi-report-papers.json'
import type {ChartAttachment} from './charts/types'
export const cihMultiReportPaperAttachments:Record<string,ChartAttachment>=Object.fromEntries(Object.entries(bytes).map(([name,pdf])=>[name,{kind:'pdf' as const,url:'data:application/pdf;base64,'+pdf}]))
export function copyCihMultiReportPaper(chart:string,source:string,target:string):boolean{if(chart!=='900145'||!cihMultiReportPaperAttachments[source])return false;cihMultiReportPaperAttachments[target]={...cihMultiReportPaperAttachments[source]!};return true}
