import {useState} from 'react'
import part1 from '../data/cih-antenatal-rasters/part1.png'
import reference1 from '../data/cih-antenatal-rasters/reference1.png'
import part2 from '../data/cih-antenatal-rasters/part2.png'
import reference2 from '../data/cih-antenatal-rasters/reference2.png'
import {ANTENATAL_RASTER_CHART,ANTENATAL_RASTER_PAGES,ANTENATAL_RASTER_EDITION,ANTENATAL_RASTER_NOTICE,type AntenatalRasterPageId} from '../data/cih-antenatal-raster-contract'
import {antenatalSourceRecords} from '../data/cih-antenatal-source'
import {rasterMark,saveAntenatalRaster,antenatalRasterOutcomes,type AntenatalRasterMark} from '../data/cih-antenatal-raster'
import {usePatient} from '../data/patient-context'
import {useEncounterSession} from '../host/encounterArea'
import {useScreenReport} from '../host/screen-state'
import {SESSION_USER} from '../data/session'
import {PBButton,PBSelect,PBInput,PBDataWindow} from '../pb'
import {CihPdfInk,useCihPdfPenStyle} from './cih-pdf-ink'
import {ModalWindow} from './dialogKit'
import {registerAreaWindow,useOpenWindow,type AreaWindowProps} from './areaWindowRegistry'
// Vite returns a URL; Next static imports return an object containing that URL.
const rasterUrl=(image:string|{src:string})=>typeof image==='string'?image:image.src
const pageImages={part1:rasterUrl(part1),reference1:rasterUrl(reference1),part2:rasterUrl(part2),reference2:rasterUrl(reference2)}
export function CihAntenatalRasterDocuments(){
 const patient=usePatient(),records=antenatalSourceRecords.use().filter(record=>record.chart===patient.chart),open=useOpenWindow()
 useScreenReport(antenatalRasterOutcomes(patient.chart))
 return <div style={{padding:12}}><PBDataWindow rows={records.map(record=>({date:record.created,description:'Antenatal July2022 captured reference raster',encounter:record.encounter}))} columns={[{key:'date',header:'Original Creation Date',width:160},{key:'description',header:'Document',width:540},{key:'encounter',header:'Encounter',width:180}]} current={0} onCurrentChange={()=>{}} onActivate={()=>open('cih-antenatal-raster-source')} rowTutorialId={()=>'host.mois.row.source-antenatal-raster-1'}/><PBButton command="cih-antenatal-raster-open" disabled={records.length!==1} onClick={()=>open('cih-antenatal-raster-source')}>View Detail</PBButton><p>Source reference captures; approved fillable PDF bytes are unavailable.</p></div>
}
export function CihAntenatalRasterWindow({close}:AreaWindowProps){
 const patient=usePatient(),area=useEncounterSession(),records=antenatalSourceRecords.use(),record=records.find(item=>item.chart===patient.chart)
 const [page,setPage]=useState<AntenatalRasterPageId>('part1'),[zoom,setZoom]=useState(65),[pencil,setPencil]=useState(false),[dirty,setDirty]=useState(false),[saved,setSaved]=useState(false),[error,setError]=useState(false)
 const [values,setValues]=useState<Record<string,string>>({...record?.values}),[marks,setMarks]=useState<AntenatalRasterMark[]>(record?.marks.filter(rasterMark).map(mark=>({...mark}))??[])
 const [penStyle]=useCihPdfPenStyle(),definition=ANTENATAL_RASTER_PAGES.find(item=>item.id===page)!
 const owned=patient.chart===ANTENATAL_RASTER_CHART&&!!record&&record.encounter==='500001'
 useScreenReport({...antenatalRasterOutcomes(patient.chart),cihAntenatalRasterPage:page,cihAntenatalRasterPageSha256:definition.sha256,cihAntenatalRasterReady:owned,cihAntenatalRasterDirty:dirty,cihAntenatalRasterVisibleMarks:marks.filter(mark=>mark.sourcePageId===page).length,cihAntenatalRasterZoom:zoom,cihAntenatalRasterSaveRejected:error})
 if(!owned)return <p role="alert">Open the same actual attached source reference document in its original chart and Encounter.</p>
 const save=()=>{if(!dirty)return;const ok=saveAntenatalRaster(patient.chart,area.activeEncounter??record.encounter,SESSION_USER,values,marks,area.session.saved.map(encounter=>encounter.id));setError(!ok);setSaved(ok);if(ok)setDirty(false)}
 return <ModalWindow id="cih-antenatal-raster-source" title="MOIS Viewer — Antenatal captured reference" onClose={close} zIndex={98} windowStyle={{width:1100,height:860,maxWidth:'100%',maxHeight:'100%'}}>
  <div style={{padding:6,background:'#e7edf5',fontSize:12}}>{ANTENATAL_RASTER_EDITION}<br/>{ANTENATAL_RASTER_NOTICE}</div>
  <div style={{display:'flex',alignItems:'center',gap:8,padding:6,background:'#ddd'}}><PBButton command="viewer-save" onClick={save}>Save</PBButton><PBButton command="viewer-pencil" onClick={()=>setPencil(value=>!value)}>Pencil Tool {pencil?'On':'Off'}</PBButton><label>Page <PBSelect w={200} value={page} options={ANTENATAL_RASTER_PAGES.map(item=>({value:item.id,label:item.label}))} onChange={event=>{setPage(event.target.value as AntenatalRasterPageId);setPencil(false)}} data-tutorial-id="host.mois.field.antenatal-raster-page"/></label><label>Zoom <PBSelect w={75} value={String(zoom)} options={['50','65','80','100']} onChange={event=>setZoom(Number(event.target.value))} data-tutorial-id="host.mois.field.antenatal-raster-zoom"/>%</label><span>{saved&&!dirty?'Saved':dirty?'Unsaved changes':''}</span></div>
  <div style={{padding:5,display:'flex',alignItems:'center',gap:8}}><label>Supplied administrative note</label><PBInput w={510} value={values['raster-training-note']??''} onChange={event=>{setValues({'raster-training-note':event.target.value});setDirty(true);setSaved(false)}} data-tutorial-id="host.mois.field.antenatal-raster-note"/><span>Original creation: {record.created}</span></div>
  {error&&<p role="alert">The document was not saved. Use its original actual chart and Encounter.</p>}
  <div style={{flex:1,minHeight:0,overflow:'auto',background:'#777',padding:14}} data-tutorial-id="host.mois.field.antenatal-raster-scroll"><div style={{position:'relative',width:definition.width*zoom/100,height:definition.height*zoom/100,margin:'0 auto',background:'#fff'}} data-source-reference-sha256={definition.sha256} data-source-attachment-id={definition.attachmentId}>
   <img src={pageImages[page]} alt={`${definition.label} — captured July2022 source reference`} width={definition.width} height={definition.height} style={{display:'block',width:'100%',height:'100%'}}/>
   <CihPdfInk key={page} marks={marks.filter(mark=>mark.sourcePageId===page)} setMarks={update=>setMarks(all=>[...all.filter(mark=>mark.sourcePageId!==page),...update(all.filter(mark=>mark.sourcePageId===page)).map(mark=>({...mark,sourcePageId:page}))])} enabled={pencil} colour={penStyle.colour} width={penStyle.width} viewWidth={definition.width} viewHeight={definition.height} onDirty={()=>{setDirty(true);setSaved(false)}}/>
  </div></div><div style={{padding:6,textAlign:'right'}}><PBButton command="cih-antenatal-raster-close" onClick={close}>Close</PBButton></div>
 </ModalWindow>
}
registerAreaWindow('cih-antenatal-raster-source',CihAntenatalRasterWindow)
