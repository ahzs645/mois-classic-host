import {isCall291}from '../data/cih-callcentre291-source'
import { usePatient } from '../data/patient-context'
import { useState } from 'react'
import { ModalWindow } from './dialogKit'
import { PBBand, PBButton, PBDataWindow, PBInput, PBPatientBannerBlue } from '../pb'
import { useScreenReport } from '../host/screen-state'
/** Exact Value Set List rows shown in source126846603 screenshot15. */
export const CIH_LIVING_ARRANGEMENTS = [
 ['Alone','Alone',''],['Assisted','Assisted',''],
 ['CCH SUPPORTED MARKET RENTAL','Individuals in CCH funded supported market rentals','CCH1'],
 ['CONGREGATE SUPPORTIVE HOUSING','Individuals in CCH funded congregate supportive housing','CCH3'],
 ['Family','Family',''],['NoFixed','NoFixed',''],
 ['NON CCH SUPPORTED MARKET RENTAL','Individuals in supported market rental not funded by CCH','CCH2'],
 ['NOT HOUSED BUT RECEIVING SERVICES','Individuals who are sheltered homeless and unsheltered homeless','CCH5'],
 ['OTHER','All other CCH individuals - add note as applicable','CCH6'],
 ['Partner','Partner',''],['Roommate','Roommate',''],['Senior','Senior',''],['Shelter','Shelter',''],
 ['TRANSITIONAL/RESPITE SPACES','Individuals in CCH funded transitional/respite spaces','CCH4'],
].map(([value,description,quick])=>({value,description,quick,rank:'0'}))
export function CihLivingArrangementLookup({onSelect,onClose}:{onSelect:(value:string)=>void;onClose:()=>void}){
 const patient=usePatient()
 const [query,setQuery]=useState(''),[cur,setCur]=useState(0)
 const offered=isCall291(patient.chart)?CIH_LIVING_ARRANGEMENTS.map(r=>r.value==='Assisted'?{...r,value:'ASSISTED'}:r):CIH_LIVING_ARRANGEMENTS
 const rows=offered.filter(r=>`${r.value} ${r.description} ${r.quick}`.toUpperCase().includes(query.toUpperCase())), selected=rows[cur]
 useScreenReport({dialog:'cih-living-arrangement'})
 const pick=()=>{if(selected){onSelect(selected.value);onClose()}}
 return <ModalWindow id="cih-living-arrangement" title="Value Set List" onClose={onClose} windowStyle={{width:870,height:650}}><div style={{padding:'12px 8px 0'}}><PBPatientBannerBlue top={[{label:'CHART NO.',value:patient.chart,w:85},{label:'PATIENT (F/M/L)',value:patient.full,w:250},{label:'DATE OF BIRTH',value:patient.dob,w:200},{label:'GENDER',value:patient.sex,w:65},{label:'PERSONAL HEALTH NO.',value:patient.bchn}]} bottom={[]}/></div><PBBand>Living Arrangement</PBBand><div className="pb-row" style={{padding:8}}><PBInput w={380} value={query} data-tutorial-id="host.mois.field.cih-living-arrangement-search" onChange={e=>{setQuery(e.target.value);setCur(0)}}/></div><PBDataWindow style={{flex:'1 1 auto',margin:'0 8px',background:'#fff'}} rows={rows} current={cur} onCurrentChange={setCur} onActivate={pick} columns={[{key:'value',header:'Value',width:280},{key:'description',header:'Description'},{key:'quick',header:'Quick Code',width:80},{key:'rank',header:'Rank',width:45}]}/><div className="pb-row" style={{justifyContent:'center',padding:8,gap:8}}><PBButton command="cih-living-arrangement-ok" disabled={!selected} onClick={pick}>Ok</PBButton><PBButton command="cih-living-arrangement-cancel" onClick={onClose}>Cancel</PBButton></div></ModalWindow>
}
