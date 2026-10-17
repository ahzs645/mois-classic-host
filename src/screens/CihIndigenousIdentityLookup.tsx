import {useState} from 'react'
import {CIH_INDIGENOUS_ETHNICITIES} from '../data/cih-indigenous-identity'
import {PBButton,PBCheckbox,PBDataWindow,PBInput,PBBand} from '../pb'
import {ModalWindow} from './dialogKit'
import {useScreenReport} from '../host/screen-state'
type Term=typeof CIH_INDIGENOUS_ETHNICITIES[number]
export function CihIndigenousIdentityLookup({onPick,onClose}:{onPick:(term:Term)=>void;onClose:()=>void}){
 const [query,setQuery]=useState(''),[category,setCategory]=useState('AAI'),[code,setCode]=useState(''),[status,setStatus]=useState('Active'),[source,setSource]=useState(true),[current,setCurrent]=useState(0)
 const [applied,setApplied]=useState({query:'',category:'AAI',code:'',status:'Active',source:true})
 const rows=CIH_INDIGENOUS_ETHNICITIES.filter(term=>applied.source&&applied.status!=='Inactive'&&term.category.includes(applied.category.toUpperCase())&&(!applied.code||term.code===applied.code)&&term.term.includes(applied.query.toUpperCase()))
 useScreenReport({dialog:'cih-indigenous-lookup',cihIndigenousLookupRows:rows.length,cihIndigenousLookupSource:applied.source&&applied.category.toUpperCase()==='AAI'})
 const pick=()=>{const term=rows[current];if(term){onPick(term);onClose()}}
 return <ModalWindow id="cih-indigenous-lookup" title="MOIS - Universal Search Window" onClose={onClose} windowStyle={{width:1000,height:540}}>
 <div style={{display:'grid',gridTemplateColumns:'26% 27% 47%',gap:6,padding:6}}><section><PBBand>Select from Code System(s)</PBBand><PBCheckbox label="CDC-RACE" checked={source} onChange={setSource}/></section><section><PBBand>Filter to Reference Set(s)</PBBand></section><section><PBBand>Parameters</PBBand><label>Code is <PBInput w={110} data-tutorial-id="host.mois.field.cih-indigenous-code-filter" value={code} onChange={e=>{setCode(e.target.value);setCurrent(0)}}/></label><label>Category is like <PBInput w={220} data-tutorial-id="host.mois.field.cih-indigenous-category" value={category} onChange={e=>{setCategory(e.target.value);setCurrent(0)}}/></label><div className="pb-row" style={{gap:6}}><span>Status is</span>{['Active','Inactive','Either'].map(value=><label key={value}><PBInput type="radio" checked={status===value} onChange={()=>setStatus(value)}/>{value}</label>)}</div><label>Limit <PBInput readOnly w={90} value="200"/></label></section></div>
 <div className="pb-row" style={{gap:5,padding:5}}><span>Search For:</span><PBInput style={{flex:1}} data-tutorial-id="host.mois.field.cih-indigenous-search" value={query} onChange={e=>{setQuery(e.target.value);setCurrent(0)}}/><PBButton command="cih-indigenous-search" onClick={()=>{setApplied({query,category,code,status,source});setCurrent(0)}}>Search</PBButton></div>
 <PBDataWindow style={{flex:1,minHeight:0}} rows={rows} current={current} onCurrentChange={setCurrent} onActivate={pick} rowTutorialId={row=>'host.mois.row.cih-indigenous-'+row.code} columns={[{key:'term',header:'Term'},{key:'category',header:'Category',width:180},{key:'code',header:'Code',width:75},{key:'codeSystem',header:'Code System',width:140}]} empty="No records found."/>
 <div className="pb-row" style={{justifyContent:'flex-end',gap:6,padding:8}}><PBButton command="cih-indigenous-select" disabled={!rows.length} onClick={pick}>Select</PBButton><PBButton command="cih-indigenous-cancel" onClick={onClose}>Cancel</PBButton></div>
 </ModalWindow>
}
