import { PBButton } from '../pb'
import { useScreenReport } from '../host/screen-state'
import { registerAreaWindow,type AreaWindowProps } from './areaWindowRegistry'
import { WorkspaceDialogFrame } from './WorkspaceDialogFrame'
import { dayRows,useSchedulerStore } from '../data/schedulerStore'
/** 66034580 source attachment image2020-1-24_14-17-21.png supplies this
 * worksheet, not the full CHR/Tableau dashboard. Fictional dated case only. */
function ChrStarter({close}:AreaWindowProps){
 const state=useSchedulerStore(),row=dayRows(state,'TECHNICAL SUPPORT',0).find(r=>r.key==='1830')
 const saved=state.savedRowEdits['1830']?.code==='X'&&row?.code==='X'&&!row.chart
 useScreenReport({cihChrStarterSnapshot:true,cihChrNonCareCorrectionSaved:saved})
 const headings=['Source System','Calendar Name','Appointment Date','Appointment Booked By','Encounter #','Visit Reason','Visit Code','']
 return <WorkspaceDialogFrame id="cih-chr-starter-dashboard" title="CHR Dashboard — Chart Attachment Drilldown · fictional snapshot" width={1200} height={500} controls={false} onClose={close} style={{background:'#fff',fontFamily:'Arial,sans-serif',fontSize:11}}>
  <div style={{padding:8,color:'#888',fontSize:18}}>Encounters with No Chart Attached</div>
  <table style={{borderCollapse:'collapse',width:'100%',textAlign:'left'}}><thead><tr>{headings.map((h,i)=><th key={i} style={{fontWeight:400,fontSize:10,color:'#666',borderBottom:'1px solid #ccc',padding:'3px 4px',whiteSpace:'nowrap'}}>{h}</th>)}</tr></thead><tbody><tr style={{background:'#f5f5f5'}}>{['TRAINING MOIS','TECHNICAL SUPPORT','2026.08.11','TRAINING BOOKER','1830','HOSPITAL ROUNDS','G','Group Medical/Education'].map((value,i)=><td key={i} style={{padding:'3px 4px',fontSize:10,whiteSpace:'nowrap',color:'#777',borderBottom:'1px solid #ccc'}}>{value}</td>)}</tr></tbody></table>
  <div style={{flex:1}}/><p style={{padding:'0 12px',color:'#555'}}>Fictional dated snapshot: 2026.08.11. Review the confirmed encounter facts before correcting its visit code. The dashboard does not refresh with a local edit.</p>
  <div className="pb-row" style={{padding:8,justifyContent:'center'}}><PBButton command="cih-chr-starter-close" onClick={close}>Close</PBButton></div>
 </WorkspaceDialogFrame>
}
registerAreaWindow('cih-chr-starter-dashboard',ChrStarter)
