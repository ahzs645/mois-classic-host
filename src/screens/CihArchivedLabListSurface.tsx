import {useState} from 'react'
import {PBButton,PBCommandRow,PBDataWindow,PBInput,PBSelect,PBTabs,PBViewHeader} from '../pb'
import {useScreenReport} from '../host/screen-state'
import {cihArchivedLabs} from '../data/cih-archived-labs'
import {ARCHIVED_LAB_BATCH,ARCHIVED_LAB_DATE} from '../data/cih-archived-labs-contract'
import {archivedLabHandoffArgs,archivedLabListRows,archivedLabListSnapshot,cihArchivedLabList,printArchivedLabList,refreshArchivedLabList,setArchivedLabListField,type ArchivedLabListFilters} from '../data/cih-archived-lab-list'
import {useWorkspaceStore} from '../data/workspaceStore'
import {GreenBand,Lbl} from './ExchangeKit'
import {QualityReviewTab,refreshSourceQualityReviews} from './CdxMessageViews'
import {ModalWindow} from './dialogKit'
import {useOpenWindow} from './areaWindowRegistry'

export function CihArchivedLabListReporter(){
 cihArchivedLabs.use();cihArchivedLabList.use();useWorkspaceStore()
 useScreenReport(archivedLabListSnapshot());return null
}
/** Source84882890's exact command order, six filter controls and native grid
 * columns. One local packet does not establish a multi-message print contract. */
export function CihArchivedLabListSurface({onOpenDetail,onTearOff,onClose}:{onOpenDetail:()=>void;onTearOff?:()=>void;onClose?:()=>void}){
 const source=cihArchivedLabs.use(),state=cihArchivedLabList.use(),open=useOpenWindow()
 const [tab,setTab]=useState('Messages'),[warnings,setWarnings]=useState(true)
 const rows=archivedLabListRows()
 useScreenReport({rows:rows.length})
 const text=(key:keyof ArchivedLabListFilters,w:number)=><PBInput w={w} value={state.draft[key]} onChange={event=>setArchivedLabListField(key,event.target.value)} data-tutorial-id={'host.mois.field.archived-lab-filter-'+key}/>
 const refresh=()=>{refreshArchivedLabList();refreshSourceQualityReviews()}
 return <><PBViewHeader title="Lab Results"/><PBCommandRow commands={[
  {label:'Open Detail (F4)',disabled:!rows.length,onClick:onOpenDetail},
  {label:'Refresh List (F5)',onClick:refresh},
  {label:'Print List',disabled:!rows.length,onClick:()=>printArchivedLabList('list')},
  {label:'Create Task',disabled:!rows.length,onClick:()=>open('create-task',archivedLabHandoffArgs())},
  {label:'Create Message',disabled:!rows.length,onClick:()=>open('create-message',archivedLabHandoffArgs())},
  {label:'Close Window',onClick:onClose},
 ]} right={<PBButton command="print-all-reports" disabled={!rows.length} onClick={()=>printArchivedLabList('all')}>Print ALL Reports</PBButton>}/>
 <PBTabs tabs={['Messages','Quality Review']} active={tab} onChange={setTab} compact>{tab==='Messages'?<>
  <GreenBand style={{display:'grid',gridTemplateColumns:'78px 82px 130px 130px 80px 1fr',gap:3}}>
   <Lbl>Date Range:</Lbl>{text('from',78)}<Lbl>Processing Status:</Lbl><PBSelect w={125} options={['ALL','UNMATCHED','PROCESSED','PRINTED','IGNORED']} value={state.draft.status} onChange={e=>setArchivedLabListField('status',e.target.value)} data-tutorial-id="host.mois.field.processing-status"/><Lbl>Patient Name:</Lbl>{text('patient',250)}
   <span style={{paddingLeft:15}}>(optional)</span>{text('to',78)}<Lbl>Batch Ref.:</Lbl><PBSelect w={125} options={['',ARCHIVED_LAB_BATCH]} value={state.draft.batch} onChange={e=>setArchivedLabListField('batch',e.target.value)} data-tutorial-id="host.mois.field.archived-lab-filter-batch"/><Lbl>Chart Num.:</Lbl>{text('chart',130)}
  </GreenBand>
  <PBDataWindow rows={rows} current={0} onActivate={onOpenDetail} rowTutorialId={row=>'host.mois.row.'+row.id} columns={[
   {key:'patient',header:'Patient Name',width:190},{key:'sex',header:'Sex',width:40},{key:'dob',header:'DOB',width:80},{key:'provider',header:'Provider',width:120},
   {key:'alias01',header:'Alias 01',width:75},{key:'alias01Value',header:'Alias 01',width:95},{key:'alias02',header:'Alias 02',width:75},{key:'alias02Value',header:'Alias 02',width:100},
   {key:'status',header:'Status',width:95},{key:'msgs',header:'Msgs',width:40},{key:'chart',header:'Chart No.',width:80},
  ]} empty="No lab results match the applied filter."/>
 </>:<QualityReviewTab includeWarnings={warnings} onIncludeWarnings={setWarnings} onTearOff={()=>onTearOff?.()} empty={!source.target?{from:ARCHIVED_LAB_DATE,to:ARCHIVED_LAB_DATE}:undefined}/>}</PBTabs>
 {state.preview&&<ModalWindow id="archived-lab-list-preview" title={state.preview.kind==='list'?'Print Preview — Lab Results List':'Print Preview — Lab Reports'} onClose={()=>cihArchivedLabList.set(s=>({...s,preview:null}))} zIndex={100} windowStyle={{width:780,height:650}}>
  <PBButton command="archived-lab-output-close" onClick={()=>cihArchivedLabList.set(s=>({...s,preview:null}))}>Close</PBButton><iframe title="Actual local Lab Results print PDF" src={'data:application/pdf;base64,'+btoa(state.preview.pdf)} style={{width:'100%',height:'100%'}}/>
 </ModalWindow>}
 </>
}
