import type { SelectionList } from './letterWriter'
export type CihSelectionOperand={code:string;description?:string;mode:'All records'|'Relative day range'|'Specific date range'|'Specific number of record(s)';days:string;from:string;to:string;count:string}
export const cihBlankSelectionOperand=():CihSelectionOperand=>({code:'',mode:'All records',days:'',from:'',to:'',count:''})
const stamp=(v:string)=>{const match=v.match(/^(\d{4})[.\/-](\d{2})[.\/-](\d{2})/);if(!match)return NaN;const year=Number(match[1]),month=Number(match[2]),day=Number(match[3]),time=Date.UTC(year,month-1,day),date=new Date(time);return date.getUTCFullYear()===year&&date.getUTCMonth()===month-1&&date.getUTCDate()===day?time:NaN}
/** Captured Advanced Selection modes operate on existing record codes/dates only.
 * This adapter filters candidates; the learner still chooses actual Table/Detail ticks. */
export function cihFilterLetterRecords(rows:SelectionList['rows'],operands:CihSelectionOperand[],today:string):SelectionList['rows']{
 const active=operands.filter(o=>o.code.trim()||o.mode!=='All records')
 if(!active.length)return rows
 const eligible=new Set<SelectionList['rows'][number]>()
 for(const operand of active){
  let candidates=rows.filter(row=>!operand.code.trim()||[row.code,row.loinc,row.recordCode].some(value=>String(value??'').trim().toLowerCase()===operand.code.trim().toLowerCase()))
  if(operand.mode==='Relative day range'){
   const days=Number(operand.days),end=stamp(today);if(!Number.isInteger(days)||days<0)return []
   candidates=candidates.filter(row=>{const date=stamp(String(row.date??''));return date<=end&&date>=end-days*86400000})
  }
  if(operand.mode==='Specific date range'){
   const from=stamp(operand.from),to=stamp(operand.to);if(!Number.isFinite(from)||!Number.isFinite(to)||from>to)return []
   candidates=candidates.filter(row=>{const date=stamp(String(row.date??''));return date>=from&&date<=to})
  }
  if(operand.mode==='Specific number of record(s)'){
   const count=Number(operand.count);if(!Number.isInteger(count)||count<0)return []
   candidates=[...candidates].sort((a,b)=>stamp(String(b.date??''))-stamp(String(a.date??''))).slice(0,count)
  }
  candidates.forEach(row=>eligible.add(row))
 }
 return rows.filter(row=>eligible.has(row))
}
