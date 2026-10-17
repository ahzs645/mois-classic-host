import {useState} from 'react'
import {PBButton,PBInput,PBDataWindow,PBBand} from '../pb'
import type {HistoricalWaitProcedure} from '../data/cih-waitlist-procedure-contract'
/** Only source-described local administrative list/rank data. Native parent
 * Waiting List Save owns persistence; this editor never grades a draft. */
export function CihHistoricalWaitProcedures({rows,onChange}:{rows:HistoricalWaitProcedure[];onChange:(rows:HistoricalWaitProcedure[])=>void}){
 const [current,setCurrent]=useState(0),row=rows[current]
 const update=(field:keyof HistoricalWaitProcedure,value:string)=>onChange(rows.map((r,i)=>i===current?{...r,[field]:value}:r))
 return <><PBBand>Procedure List — explicitly supplied administrative descriptions and ranks; no clinical priority chosen.</PBBand><div className="pb-row" style={{padding:6,gap:6}}><PBButton command="historical-procedure-add" onClick={()=>{setCurrent(rows.length);onChange([...rows,{description:'',rank:''}])}}>Add</PBButton><PBButton command="historical-procedure-delete" disabled={!row} onClick={()=>{onChange(rows.filter((_,i)=>i!==current));setCurrent(Math.max(0,current-1))}}>Delete</PBButton></div><PBDataWindow rows={rows} current={current} onCurrentChange={setCurrent} rowTutorialId={(_,i)=>'host.mois.row.historical-procedure-'+i} columns={[{key:'description',header:'Procedure',width:370},{key:'rank',header:'Priority Ranking',width:140}]}/>{row&&<div className="pb-row" style={{padding:6,gap:8}}><label>Procedure<PBInput w={360} data-tutorial-id="host.mois.field.historical-procedure-description" value={row.description} onChange={e=>update('description',e.target.value)}/></label><label>Priority Ranking<PBInput w={90} data-tutorial-id="host.mois.field.historical-procedure-rank" value={row.rank} onChange={e=>update('rank',e.target.value)}/></label></div>}</>
}
