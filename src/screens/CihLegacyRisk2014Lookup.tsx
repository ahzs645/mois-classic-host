import {useState} from 'react'
import {CIH_LEGACY_RISK_2014_TERMS} from '../data/cihLegacyRisk2014'
import {PBButton,PBDataWindow,PBInput} from '../pb'
import {WorkspaceDialogFrame} from './WorkspaceDialogFrame'
export function CihLegacyRisk2014Lookup({onPick,onClose}:{onPick:(term:(typeof CIH_LEGACY_RISK_2014_TERMS)[number])=>void;onClose:()=>void}){
 const [query,setQuery]=useState(''),[cur,setCur]=useState(0)
 const rows=CIH_LEGACY_RISK_2014_TERMS.filter(r=>(r.code+' '+r.description).includes(query.toUpperCase())),pick=()=>{if(rows[cur])onPick(rows[cur]!)}
 return <WorkspaceDialogFrame id="cih-legacy-risk2014-lookup" title="Advanced Lookup Service" width={674} height={622} onClose={onClose}>
  <div className="pb-row" style={{padding:'10px 8px 0',gap:0}}><div style={{flex:1,border:'1px solid #777',padding:3}}>ICD-9 Diagnostic Codes</div><div style={{width:136,padding:3,background:'#ff0',border:'1px solid #777'}}>Row Count = {rows.length}</div></div>
  <div style={{padding:'0 8px'}}><PBInput w="100%" value={query} onChange={e=>{setQuery(e.target.value);setCur(0)}} data-tutorial-id="host.mois.field.cih-legacy-risk2014-search"/></div>
  <PBDataWindow style={{flex:'1 1 auto',background:'#fff',margin:'0 8px'}} rows={rows} current={cur} onCurrentChange={setCur} onActivate={pick} rowTutorialId={r=>`host.mois.row.cih-legacy-risk2014-${r.code.toLowerCase()}`} columns={[{key:'code',header:'Code',width:130},{key:'description',header:'Description'},{key:'category',header:'Category',width:95}]}/>
  <div className="pb-row" style={{padding:'10px 8px',gap:8}}><PBButton disabled>Home</PBButton><PBButton disabled>PgUp</PBButton><span style={{flex:1}}/><PBButton command="cih-legacy-risk2014-ok" disabled={!rows[cur]} onClick={pick}>Ok</PBButton><PBButton command="cih-legacy-risk2014-cancel" onClick={onClose}>Cancel</PBButton><span style={{flex:1}}/><PBButton disabled>PgDwn</PBButton><PBButton disabled>End</PBButton></div>
 </WorkspaceDialogFrame>
}
