import {useState} from 'react'
import {CIH_CURRENT_CONDITION_MAPPINGS,CIH_CURRENT_RISK_MAPPINGS,type CihCurrentRiskMapping} from '../data/cihCurrentRiskMappings'
import {PBButton,PBDataWindow,PBInput} from '../pb'
import {ModalWindow} from './dialogKit'
export function CihCurrentMappingLookup({kind,onPick,onClose}:{kind:'condition'|'risk';onPick:(term:CihCurrentRiskMapping)=>void;onClose:()=>void}){
 const [search,setSearch]=useState(''),[cur,setCur]=useState(0)
 const rows=(kind==='condition'?CIH_CURRENT_CONDITION_MAPPINGS:CIH_CURRENT_RISK_MAPPINGS).filter(r=>(r.code+' '+r.description).toLowerCase().includes(search.toLowerCase()))
 const pick=()=>{if(rows[cur])onPick(rows[cur]!)}
 return <ModalWindow id="cih-current-mapping-lookup" title="MOIS - Universal Search Window" onClose={onClose} windowStyle={{width:810,height:540}}>
  <div className="pb-row" style={{padding:12,gap:8}}><span>Search For:</span><PBInput w={420} value={search} data-tutorial-id="host.mois.field.cih-current-mapping-search" onChange={e=>{setSearch(e.target.value);setCur(0)}}/></div>
  <PBDataWindow style={{flex:'1 1 auto',background:'#fff',margin:'0 12px'}} rows={rows} current={cur} onCurrentChange={setCur} onActivate={pick} rowTutorialId={r=>`host.mois.row.cih-current-mapping-${r.code.toLowerCase().replaceAll(' ','-')}`} columns={[{key:'code',header:'Code',width:185},{key:'description',header:'Term'}]}/>
  <div className="pb-row" style={{justifyContent:'center',gap:14,padding:12}}><PBButton command="cih-current-mapping-ok" disabled={!rows[cur]} onClick={pick}>Ok</PBButton><PBButton command="cih-current-mapping-cancel" onClick={onClose}>Cancel</PBButton></div>
 </ModalWindow>
}
