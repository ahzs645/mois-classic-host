import {useState} from 'react'
import {PHASEII_CONDITION} from '../data/cih-phaseii-source'
import {PBButton,PBDataWindow,PBInput} from '../pb'
import {ModalWindow} from './dialogKit'
export function CihPhaseIIConditionLookup({onPick,onClose}:{onPick:()=>void;onClose:()=>void}){
 const [search,setSearch]=useState('')
 const rows=(PHASEII_CONDITION.code+' '+PHASEII_CONDITION.description).includes(search.toUpperCase())?[PHASEII_CONDITION]:[]
 return <ModalWindow id="phaseii-condition-lookup" title="MOIS - Universal Search Window" onClose={onClose} windowStyle={{width:810,height:540}}>
  <div className="pb-row" style={{padding:12,gap:8}}><span>Search For:</span><PBInput w={420} value={search} data-tutorial-id="host.mois.field.phaseii-condition-search" onChange={e=>setSearch(e.target.value)}/></div>
  <PBDataWindow rows={rows} current={0} onActivate={onPick} rowTutorialId={()=>'host.mois.row.phaseii-condition-50b'} columns={[{key:'code',header:'Code',width:185},{key:'description',header:'Term'}]} style={{flex:1,background:'#fff',margin:'0 12px'}}/>
  <div className="pb-row" style={{justifyContent:'center',padding:12,gap:14}}><PBButton command="phaseii-condition-ok" disabled={!rows.length} onClick={onPick}>Ok</PBButton><PBButton command="phaseii-condition-cancel" onClick={onClose}>Cancel</PBButton></div>
 </ModalWindow>
}
