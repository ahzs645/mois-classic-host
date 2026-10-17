import {useState} from 'react'
import {CIH_STI_SOURCE_DRUGS,type CihStiSourceDrug} from '../data/cih-sti-rx-source'
import {PBButton,PBDataWindow,PBInput} from '../pb'
import {StageWindow} from './StageWindow'
export function CihStiRxDrugWindow({onPick,onClose}:{onPick:(drug:CihStiSourceDrug)=>void;onClose:()=>void}){
 const[search,setSearch]=useState(''),[cur,setCur]=useState(0),rows=CIH_STI_SOURCE_DRUGS.filter(d=>(d.code+' '+d.term).toLowerCase().includes(search.toLowerCase()));const pick=()=>{if(rows[cur])onPick(rows[cur]!)}
 return <StageWindow id="cih-sti-rx-drug" title="Drug Code" width={800} onClose={onClose} footer={<><PBButton command="cih-sti-drug-ok" disabled={!rows[cur]} onClick={pick}>Ok</PBButton><PBButton command="cih-sti-drug-cancel" onClick={onClose}>Cancel</PBButton></>}>
 <div className="pb-row" style={{padding:12,gap:8}}><span>Search For:</span><PBInput w={420} value={search} data-tutorial-id="host.mois.field.cih-sti-drug-search" onChange={e=>{setSearch(e.target.value);setCur(0)}}/></div>
 <PBDataWindow rows={rows} current={cur} onCurrentChange={setCur} onActivate={pick} rowTutorialId={r=>'host.mois.row.cih-sti-drug-'+r.code} columns={[{key:'code',header:'MOIS Code',width:130},{key:'term',header:'Description'}]} style={{height:240}}/>
 </StageWindow>
}
export function CihStiRxEncounterWindow({rows,onPick,onClose}:{rows:{id:string;date:string;description:string}[];onPick:(id:string)=>void;onClose:()=>void}){const[cur,setCur]=useState(0);return <StageWindow id="cih-sti-rx-encounter" title="Change Rx Encounter" width={780} onClose={onClose} footer={<><PBButton command="cih-sti-rx-encounter-save" disabled={!rows[cur]} onClick={()=>rows[cur]&&onPick(rows[cur]!.id)}>Save</PBButton><PBButton command="cih-sti-rx-encounter-cancel" onClick={onClose}>Cancel</PBButton></>}><PBDataWindow rows={rows} current={cur} onCurrentChange={setCur} rowTutorialId={r=>'host.mois.row.cih-sti-rx-encounter-'+r.id} columns={[{key:'id',header:'ENC#',width:130},{key:'date',header:'Date',width:120},{key:'description',header:'Description'}]} style={{height:200}}/></StageWindow>}
