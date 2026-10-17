import {useState} from 'react'
import {PBViewHeader,PBCommandRow,PBDataWindow,PBInput,PBBand} from '../pb'
import {usePatient,ChartHeaderIdentity} from '../data/patient-context'
import {useScreenReport} from '../host/screen-state'
import {cihFullQuality,cihFullQualitySnapshot,CIH_QUALITY_FIELDS,CIH_QUALITY_FAMILY_LABELS,saveCihQualitySourceRecord,type CihQualityFamily,type CihQualitySourceRecord} from '../data/cih-quality-full-source'
/** Actual retained, explicitly fictional received records. Field labels come
 * from source16061338; LOCAL identifiers have no vendor/clinical mapping. */
export function CihFullQualityRecords({family}:{family:CihQualityFamily}){
 const patient=usePatient(),state=cihFullQuality.use(),rows=state.records.filter(r=>r.chart===patient.chart&&r.family===family)
 const [draft,setDraft]=useState<CihQualitySourceRecord|null>(null),[error,setError]=useState('')
 const selected=rows.find(r=>r.id===state.selectedId)??rows[0]
 const current=selected?rows.findIndex(r=>r.id===selected.id):-1
 const edit=(record:CihQualitySourceRecord)=>{cihFullQuality.set(s=>({...s,selectedId:record.id}));setDraft({...record,fields:{...record.fields}});setError('')}
 const record=draft??selected
 useScreenReport({...cihFullQualitySnapshot(patient.chart),cihFullQualityDraft:!!draft,cihFullQualityFolder:family})
 return <><PBViewHeader title={CIH_QUALITY_FAMILY_LABELS[family]} right={<ChartHeaderIdentity/>}/><PBCommandRow commands={[{label:'Edit',disabled:!selected,onClick:()=>selected&&edit(selected)},{label:'Save',disabled:!draft,onClick:()=>{if(draft&&saveCihQualitySourceRecord(patient.chart,draft.id,draft.fields)){setDraft(null);setError('')}else setError('Save requires an existing record on this chart.')}},{label:'Undo',disabled:!draft,onClick:()=>{setDraft(null);setError('')}},{label:'Refresh'}]}/>
 <PBDataWindow rows={rows} current={current} rowTutorialId={r=>'host.mois.row.'+r.id} onCurrentChange={index=>{const row=rows[index];if(row)edit(row)}} columns={[{key:'downloaded',header:'Downloaded',width:100},{key:'description',header:'Description',render:r=>r.fields.name||r.fields.reason||r.fields.description||'Received record — missing description'},{key:'createdBy',header:'Created By',width:140},{key:'savedAt',header:'Saved',width:150}]}/>
 {record&&<><PBBand>{draft?'Edit Record':'Saved Record'}</PBBand><div className="pb-form" style={{padding:8,gap:6}}>{CIH_QUALITY_FIELDS[family].map(field=><label key={field.key} className="pb-row" style={{gap:6}}><span style={{width:150}}>{field.label}:</span><PBInput w="100%" readOnly={!draft} value={record.fields[field.key]??''} data-tutorial-id={'host.mois.field.qr-'+family+'-'+field.key} onChange={event=>setDraft(old=>old?{...old,fields:{...old.fields,[field.key]:event.target.value}}:old)}/></label>)}</div><PBBand>Received Report</PBBand><div style={{whiteSpace:'pre-wrap',padding:8,fontFamily:'var(--pb-font-mono)',overflow:'auto'}}>{record.report}</div></>}
 {error&&<div role="alert">{error}</div>}</>
}
