import { useState } from 'react'
import { PBButton,PBDataWindow,PBInput } from '../pb'
import { CIH_FACILITY_SOURCE_TERMS } from '../data/cihFacilitySource'
import { WorkspaceDialogFrame } from './WorkspaceDialogFrame'
/** The source captures the Description ellipsis and requiredcode, without
 * showing its droppedwindow. This reuses the native coded-search pattern. */
export function CihFacilityCodeLookup({close,select}:{close:()=>void;select:(term:typeof CIH_FACILITY_SOURCE_TERMS[number])=>void}){
 const [search,setSearch]=useState(''),[current,setCurrent]=useState(0)
 const terms=CIH_FACILITY_SOURCE_TERMS.filter(term=>`${term.code} ${term.description}`.includes(search.toUpperCase()))
 return <WorkspaceDialogFrame id="cih-facility-code-lookup" title="Facility Admission Description" width={580} height={360} zIndex={96} controls={false} onClose={close}>
  <div className="pb-row" style={{padding:8,gap:8}}><span>Search For:</span><PBInput w="100%" value={search} onChange={event=>{setSearch(event.target.value);setCurrent(0)}} data-tutorial-id="host.mois.field.cih-facility-code-search"/></div>
  <PBDataWindow style={{flex:1,background:'#fff'}} rows={terms} current={current} onCurrentChange={setCurrent} columns={[{key:'code',header:'Code',width:150},{key:'description',header:'Term'}]}/>
  <div className="pb-row" style={{padding:8,justifyContent:'center',gap:12}}><PBButton command="cih-facility-code-ok" disabled={!terms[current]} onClick={()=>{if(terms[current])select(terms[current]);close()}}>Ok</PBButton><PBButton command="cih-facility-code-cancel" onClick={close}>Cancel</PBButton></div>
 </WorkspaceDialogFrame>
}
