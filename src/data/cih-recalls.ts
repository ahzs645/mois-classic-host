/** Source18289092 No end/Repeat For operation; End By remains vendor investigation. */
export type CihRecallRow=Record<string,string|undefined>
const calendar=(value:string)=>{const parts=value.split(/[./-]/).map(Number);if(parts.length!==3||parts.some(n=>!Number.isInteger(n)))return null;const [year,month,day]=parts as [number,number,number];const date=new Date(Date.UTC(year,month-1,day));return date.getUTCFullYear()===year&&date.getUTCMonth()===month-1&&date.getUTCDate()===day?date:null}
export function cihRecallSuccessor(row:CihRecallRow,stoppedAt:string):CihRecallRow|null{
 const range=Number(row.repeat),stopped=calendar(stoppedAt)
 if(row.stop!=='Y'||row.recurred==='Y'||!Number.isInteger(range)||range<1||!stopped||row.stopWhen==='End By'||!['Month(s)','Year(s)'].includes(row.repeatUnit??''))return null
 const remaining=Number(row.repeatFor)
 if(row.stopWhen==='Repeat for'&&(!Number.isInteger(remaining)||remaining<1))return null
 const years=row.repeatUnit==='Year(s)'?range:0,months=row.repeatUnit==='Month(s)'?range:0
 const target=new Date(Date.UTC(stopped.getUTCFullYear()+years,stopped.getUTCMonth()+months,1))
 const lastDay=new Date(Date.UTC(target.getUTCFullYear(),target.getUTCMonth()+1,0)).getUTCDate()
 target.setUTCDate(Math.min(stopped.getUTCDate(),lastDay))
 const due=[target.getUTCFullYear(),String(target.getUTCMonth()+1).padStart(2,'0'),String(target.getUTCDate()).padStart(2,'0')].join('.')
 const nextCount=row.stopWhen==='Repeat for'?remaining-1:undefined
 return {...row,due,stop:'',saved:'saved',recurred:undefined,repeat:nextCount===0?'':row.repeat,repeatFor:nextCount===undefined?row.repeatFor:String(nextCount)}
}
export function cihRecallCanTrigger(row:CihRecallRow,event:string,today:string):boolean {const due=calendar(row.due??''),now=calendar(today),grace=Number(row.grace??0);return row.saved==='saved'&&row.stop!=='Y'&&!!row.code&&!!due&&!!now&&Number.isInteger(grace)&&grace>=0&&(row.triggers??'').split('|').includes(event)&&now.getTime()>=due.getTime()-grace*86400000}
