import {useState} from 'react'
import {PBButton} from '../pb'
/** Visual date guide. Only the two federal dates actually captured in September2025 are marked. */
export function CppSourceCalendar({start}:{start:string}){
 const [offset,setOffset]=useState(0),parts=start.split('.').map(Number)
 const y=parts[0]||2026,m=parts[1]||9,base=new Date(Date.UTC(y,m-1+offset,1)),year=base.getUTCFullYear(),month=base.getUTCMonth()
 const days=Array.from({length:42},(_,i)=>new Date(Date.UTC(year,month,1-base.getUTCDay()+i)))
 return <div style={{width:195,fontSize:12}}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}><span>{base.toLocaleDateString('en-CA',{month:'long',year:'numeric',timeZone:'UTC'})}</span><PBButton bare command="cpp-calendar-previous" onClick={()=>setOffset(v=>v-1)}>↑</PBButton><PBButton bare command="cpp-calendar-next" onClick={()=>setOffset(v=>v+1)}>↓</PBButton></div><table style={{width:'100%',borderCollapse:'collapse',textAlign:'center'}}><thead><tr>{['S','M','T','W','T','F','S'].map((v,i)=><th key={i} style={{fontWeight:400,padding:'4px 2px'}}>{v}</th>)}</tr></thead><tbody>{Array.from({length:6},(_,row)=><tr key={row}>{days.slice(row*7,row*7+7).map((date,col)=>{const active=date.toISOString().slice(0,10).replaceAll('-','.')===start;const holiday=year===2025&&month===8&&date.getUTCMonth()===8&&[1,30].includes(date.getUTCDate());return <td key={col} style={{padding:'6px 2px',color:date.getUTCMonth()!==month?'#999':holiday||[0,6].includes(date.getUTCDay())?'#c00':'#14385d',background:active?'#f7941d':undefined,borderRadius:active?16:undefined,fontWeight:active?700:400}}>{date.getUTCDate()}</td>})}</tr>)}</tbody></table></div>
}
