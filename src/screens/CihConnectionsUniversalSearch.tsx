import {useRef,useState} from 'react'
import type {MoisRecord} from '../data/charts'
import {PBButton,PBCheckbox,PBDataWindow,PBInput,PBRadio} from '../pb'
import {ModalWindow} from './dialogKit'
import {useScreenReport} from '../host/screen-state'

/** Source70472669v28 / video70472703v1 (also retained186031141v1).
 * The captured2020 directory identity500961 is evidence, never a training row.
 * Unknown training contact/reference fields stay blank. No external print path. */
export const CONNECTIONS_SOURCE_TRAINING_ROWS=[{name:'TRAINING TEAM MEMBER',referenceId:'',type:'ORGROLE',city:'',specialty:'',phone:'',fax:'',source:'INTERNAL',active:'Y'}] as const
export type ConnectionsSourceRow={name:string;referenceId:string;type:string;city:string;specialty:string;phone:string;fax:string;source:string;active:string}
type Parameters={query:string;referenceId:string;status:'Active'|'Inactive'|'Either';included:boolean}
export function searchConnectionsSource(rows:readonly ConnectionsSourceRow[],p:Parameters):ConnectionsSourceRow[]{return p.included?rows.filter(r=>r.name.toUpperCase().includes(p.query.trim().toUpperCase())&&(!p.referenceId.trim()||r.referenceId===p.referenceId.trim())&&(p.status==='Either'||r.active===(p.status==='Active'?'Y':'N'))):[]}
export type ConnectionsLookupWitness={chart:string;id:string;recordJson:string}
export function connectionsLookupWitness(chart:string,record:MoisRecord):ConnectionsLookupWitness|null{return record.id_connection?{chart,id:record.id_connection,recordJson:JSON.stringify(record)}:null}
export function connectionsLookupStillOwned(w:ConnectionsLookupWitness,chart:string,records:MoisRecord[]){const row=records.find(r=>r.id_connection===w.id);return chart===w.chart&&!!row&&JSON.stringify(row)===w.recordJson&&row.str_connection_type==='PCIPT'&&row.str_provider_source==='Org Role (INT)'}
export function CihConnectionsUniversalSearch({onClose,onPick,stillOwned}:{onClose:()=>void;onPick:(row:ConnectionsSourceRow)=>void;stillOwned:()=>boolean}){
 const [params,setParams]=useState<Parameters>({query:'',referenceId:'',status:'Active',included:true}),live=useRef(params)
 const [rows,setRows]=useState<ConnectionsSourceRow[]>([]),[cur,setCur]=useState(0)
 const update=(patch:Partial<Parameters>)=>{live.current={...live.current,...patch};setParams(live.current);setRows([]);setCur(0)}
 const search=()=>{setRows(searchConnectionsSource(CONNECTIONS_SOURCE_TRAINING_ROWS,live.current));setCur(0)}
 const selected=rows[cur],owned=stillOwned()
 const pick=()=>{if(!selected||!stillOwned()||!searchConnectionsSource(CONNECTIONS_SOURCE_TRAINING_ROWS,live.current).some(r=>r.name===selected.name))return;onPick(selected);onClose()}
 useScreenReport({dialog:'cih-connection-lookup'})
 return <ModalWindow id='cih-connection-lookup' title='MOIS - Universal Search Window' onClose={onClose} windowStyle={{width:981,height:661,maxWidth:'calc(100vw - 16px)',maxHeight:'calc(100vh - 24px)'}}>
  <div style={{display:'flex',height:184,flexShrink:0,gap:3,padding:'8px 12px 3px'}}>
   <section style={{width:'39%',border:'1px solid #888',background:'white'}}><div className='pb-band' style={{fontWeight:400,background:'#def1fc'}}><span style={{display:'inline-block',width:155}}>Select from Type(s)</span> <button type='button' className='pb-link' data-tutorial-id='host.mois.command.cih-connection-source-all' onClick={()=>update({included:true})}>All</button> <button type='button' className='pb-link' data-tutorial-id='host.mois.command.cih-connection-source-clear' onClick={()=>update({included:false})}>Clear</button></div><PBCheckbox label='Internal Organization Role List' tutorialId='host.mois.field.cih-connection-source-included' checked={params.included} onChange={included=>update({included})}/></section>
   <section style={{flex:1,border:'1px solid #888'}}><div className='pb-band' style={{fontWeight:400,background:'#def1fc'}}>Parameters</div>
    <div style={{display:'grid',gridTemplateColumns:'70px 1fr',alignItems:'center',gap:'6px 5px',padding:'3px 7px'}}>
     <span style={{color:"#000080"}}>Search For</span><span style={{display:'flex'}}><PBInput w='100%' value={params.query} data-tutorial-id='host.mois.field.cih-lookup-search' onChange={e=>update({query:e.target.value})} onBlur={search} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();search()}}}/><PBButton bare command='cih-connection-source-query-fields' disabled title='The captured search-field selector contents are not supplied.' style={{width:16,flexShrink:0,border:'1px solid #aaa',padding:0}}>…</PBButton></span>
     <span>Reference ID</span><PBInput w={228} value={params.referenceId} data-tutorial-id='host.mois.field.cih-connection-source-reference' onChange={e=>update({referenceId:e.target.value})}/>
     <span>Status</span><div className='pb-row' style={{gap:16}}>{(['Active','Inactive','Either'] as const).map(status=><PBRadio name='cih-connection-source-status' key={status} label={status} checked={params.status===status} onChange={()=>update({status})} tutorialId={'host.mois.field.cih-connection-source-'+status.toLowerCase()}/>)}</div>
     <PBButton command='cih-connection-source-search' style={{gridColumn:'1 / -1',marginLeft:30,width:82,marginTop:12}} onClick={search}>Search</PBButton>
    </div>
   </section>
  </div>
  <div style={{display:'flex',flexDirection:'column',flex:1,minHeight:0,margin:'0 12px',border:'1px solid #888',background:'white'}}><PBDataWindow rows={rows} current={cur} onCurrentChange={setCur} onActivate={pick} rowTutorialId={(_r,i)=>'host.mois.row.cih-lookup-'+(i+1)} columns={[{key:'name',header:'Name',width:213,headAlign:'left'},{key:'referenceId',header:'Reference ID',width:84},{key:'type',header:'Type',width:89},{key:'city',header:'City',width:108},{key:'specialty',header:'Specialty',width:117},{key:'phone',header:'Phone',width:96},{key:'fax',header:'Fax',width:98},{key:'source',header:'Source',width:70},{key:'active',header:'Active',width:45}]} empty={false}/><div style={{marginTop:'auto',padding:'3px 18px',color:'#777'}}>Rows: {rows.length}</div></div>
  <div className='pb-row' style={{position:'relative',justifyContent:'center',gap:8,padding:'12px',flexShrink:0}}><PBButton command='cih-lookup-ok' disabled={!selected||!owned} onClick={pick}>Ok</PBButton><PBButton command='cih-lookup-cancel' onClick={onClose}>Cancel</PBButton><PBButton command='cih-connection-source-print-label' disabled title='The source shows this control but supplies no local label output or printing procedure.' style={{position:'absolute',right:12}}>Print Label</PBButton></div>
 </ModalWindow>
}
