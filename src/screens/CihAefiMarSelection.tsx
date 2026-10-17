import {useState} from 'react'
import {useChartExport} from '../data/chart-records'
import {cihMarSavedRecords} from '../data/cihMarSaved'
import {marOrdersFromExport,type MarEvent} from '../data/marOrders'
import {usePatient} from '../data/patient-context'
import {PBCheckbox,PBDataWindow} from '../pb'
import {CmdButton,DemographicModal,DialogButtons} from './DemographicDialogs'
/** Captured Select Medication Administration Record: only real saved MAR
 * entries and exported administered records; no synthetic selectable fallback. */
export function CihAefiMarSelection({onClose,onPick}:{onClose:()=>void;onPick:(rows:MarEvent[])=>void}){
 const {chart}=usePatient(),data=useChartExport(),[selected,setSelected]=useState<string[]>([])
 const rows=[...cihMarSavedRecords(chart),...marOrdersFromExport(data).flatMap(order=>order.events)].filter((row,index,all)=>all.findIndex(candidate=>candidate.id===row.id)===index&&['ADMINISTERED','OTHER PROVIDER','WITNESSED','SELF-ADMINISTERED'].includes(row.status))
 return <DemographicModal title="Select Medication Administration Record" width={864} onClose={onClose} dialog="cih-aefi-mar-selection"><div style={{height:430,display:'flex',flexDirection:'column'}}><PBDataWindow head="grey" zebra={false} rowFill={row=>selected.includes(rows[Number(row.__key.split('-').at(-1))-1]?.id??'')?'#95ff96':undefined} columns={[{key:'select',header:'Select',width:48},{key:'date',header:'Administration Date / Time',width:165},{key:'by',header:'Administered By',width:150},{key:'med',header:'Medication',width:420}]} rows={rows.map((row,index)=>({__key:`cih-aefi-mar-${index+1}`,select:<PBCheckbox label="" checked={selected.includes(row.id)} tutorialId={`host.mois.field.cih-aefi-mar-${index+1}`} onChange={checked=>setSelected(previous=>checked?[...previous,row.id]:previous.filter(id=>id!==row.id))}/>,date:`${row.date} ${row.time}`,by:row.by,med:<div>{row.med}<div style={{fontSize:11}}>Lot Number {row.lot} · Series {row.series} · Dose Size {row.dose} {row.units} · Route {row.record?.str_route??''} · Site {row.site}</div></div>}))} current={0} onCurrentChange={()=>{}} style={{flex:1}}/>{!rows.length&&<p style={{padding:10}}>No saved administered MAR records are available in this chart. Document an actual supplied historical administration before choosing it.</p>}</div><DialogButtons><CmdButton command="cih-aefi-mar-ok" disabled={!selected.length} onClick={()=>onPick(rows.filter(row=>selected.includes(row.id)))}>Ok</CmdButton><CmdButton command="cih-aefi-mar-cancel" onClick={onClose}>Cancel</CmdButton></DialogButtons></DemographicModal>
}
