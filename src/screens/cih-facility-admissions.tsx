import {isCihIptNotificationSource,cihIptCanTask,CIH_IPT_MEMBER} from '../data/cih-ipt-notification-source'
import {useOpenWindow} from './areaWindowRegistry'
import {contextPoint,RowContextMenu,type ContextMenuAt} from './RowContextMenu'
import { useState } from 'react'
import { ChartHeaderIdentity, usePatient } from '../data/patient-context'
import { useScreenReport } from '../host/screen-state'
import { PBCommandRow, PBDataWindow, PBInput, PBLookup,PBTabs, PBTextArea, PBViewHeader, PBBand } from '../pb'
import { ChartIdentityStrip } from './patientKit'
import { entries,type Admission,cihFacilitySourceProfile } from '../data/cihFacilitySource'
import { CihFacilityCodeLookup } from './CihFacilityCodeLookup'

export {seedCihFacilityAdmissions,cihSavedFacilityAdmissions} from '../data/cihFacilitySource'
/** An opt-in CIH training surface; the regular Facility Admissions screen
 * continues to display its chart export. Every editable value is session-only. */
export function CihFacilityAdmissions() {
  const patient = usePatient()
  const openWindow=useOpenWindow(),[context,setContext]=useState<ContextMenuAt>(null)
  const sourceProfile=cihFacilitySourceProfile.use(),[lookup,setLookup]=useState(false)
  const all = entries.use()
  const entry = all[patient.chart] ?? { draft: [], saved: [] }
  const rows = entry.draft
  const [cur, setCur] = useState(0)
  const [tab, setTab] = useState('Report')
  const row = rows[cur]
  const dirty = JSON.stringify(entry.draft) !== JSON.stringify(entry.saved)
  const write = (next: Admission[]) => entries.set(s => ({ ...s, [patient.chart]: { draft: next, saved: s[patient.chart]?.saved ?? [] } }))
  const change = (key: keyof Admission, value: string) => write(rows.map((r, i) => i === cur ? { ...r, [key]: value } : r))
  const save = () => entries.set(s => ({ ...s, [patient.chart]: { draft: rows, saved: rows } }))
  const undo = () => entries.set(s => ({ ...s, [patient.chart]: { draft: entry.saved, saved: entry.saved } }))
  const newRecord = () => { write([...rows, { id: `cih-admission-${rows.length + 1}`, admitted: '', discharged: '', by: '', facility: '', desc: '', report: '', attending: '', diag: '', copies: '', clip: '-', m: '' }]); setCur(rows.length) }
  const task=()=>{if(row&&!dirty&&cihIptCanTask(patient,row.id))openWindow('create-task',{chart:patient.chart,patient:`${patient.last}, ${patient.first}`,linkedTo:'Facility Admission - record id: '+row.id,assigneeOptions:[CIH_IPT_MEMBER,'PCIPT 1 PRG','PCIPT 2 PRG']})}
  const field = (key: keyof Admission, w?: number | string) => <PBInput w={w ?? '100%'} aria-label={key} value={row?.[key] ?? ''} disabled={!row} data-tutorial-id={`host.mois.field.cih-admission-${key}`} onChange={e => change(key, e.target.value)} />
  useScreenReport({
    saved: !dirty, cihAdmissionSaved: !dirty && !!row?.admitted && !!row?.facility && !!row?.desc && !!row?.report,
    cihAdmissionDischarged: !dirty && !!row?.discharged,
    cihAdmissionSourceCodeSaved:!dirty&&!!row?.code&&!!row.admitted&&!!row.facility&&!!row.report,
    cihAdmissionLtc: row?.desc === 'LTC Home Services', cihAdmissionAl: row?.desc === 'ASSISTED LIVING', cihAdmissionAdh: row?.desc === 'DEMENTIA HOUSING', rows: rows.length,
  })
  return <>
    <PBViewHeader title="Facility Admissions" right={<ChartHeaderIdentity />} />
    <PBCommandRow commands={[
      { label: 'New Record', onClick: newRecord }, { label: 'Delete Record', onClick: () => write(rows.filter((_, i) => i !== cur)) },
      { label: 'Save', onClick: save }, { label: 'Undo', onClick: undo }, { label: 'Refresh', onClick: undo },
    ]} />
    <ChartIdentityStrip />
    <div className="pb-row" style={{ padding: '4px 6px', gap: 4 }}><span>Search For:</span><PBInput style={{ flex: 1 }} /></div>
    <div style={{ flex: 1, minHeight: 80, display: 'flex', padding: '0 4px',position:'relative' }} onContextMenu={isCihIptNotificationSource(patient.chart)?event=>{const tr=(event.target as HTMLElement).closest('tbody tr'),index=tr?.parentElement?Array.from(tr.parentElement.children).indexOf(tr):-1;if(!rows[index])return;setCur(index);setContext(contextPoint(event))}:undefined} onKeyDown={isCihIptNotificationSource(patient.chart)?event=>{if(event.ctrlKey&&event.key.toLowerCase()==='k'){event.preventDefault();task()}}:undefined}>
      <PBDataWindow rows={rows} current={cur} onCurrentChange={setCur} rowTutorialId={(_r, i) => `host.mois.row.cih-admission-${i + 1}`} columns={[
        { key: 'admitted', header: 'Admitted', width: 88 }, { key: 'discharged', header: 'Discharged', width: 88 }, { key: 'by', header: 'Admit By', width: 120 }, { key: 'facility', header: 'Facility', width: 150 }, { key: 'desc', header: 'Description' }, { key: 'm', header: 'M', width: 20 }, { key: 'clip', header: '📎', width: 20 },
      ]} />
      {context&&<RowContextMenu at={context} items={[{label:'Create Task',key:'Ctrl+K',disabled:dirty||!row||!cihIptCanTask(patient,row.id),onSelect:task}]} onClose={()=>setContext(null)} reportDialog='record-option-list'/>}
    </div>
    <div style={{ height: 315, flex: 'none', display: 'flex', gap: 4, padding: '4px' }}>
      <PBTabs tabs={['Report', 'Detail']} active={tab} onChange={setTab} compact>
        <div className="pb-form" style={{ gridTemplateColumns: '65px 1fr 72px 1fr', padding: '8px 4px', gap: '3px 6px' }}>
          <span>Description:</span>{sourceProfile?<PBLookup name="cih-facility-description" value={row?.desc??''} readOnly onDots={()=>setLookup(true)} fieldId="host.mois.field.cih-admission-desc"/>:field('desc')}<span>Admit Date:</span>{field('admitted', 90)}
          <span>Attending:</span>{field('attending')}<span>Admitted By:</span>{field('by')}
          <span>Diag Desc.:</span>{field('diag')}<span>Copies To:</span>{field('copies')}
          {tab === 'Detail' && <><span>Facility:</span>{field('facility')}<span>Discharged:</span>{field('discharged', 90)}</>}
        </div>
        {tab === 'Report' && <div style={{ display: 'flex', flex: 1, minHeight: 0, padding: '0 4px 6px', gap: 6 }}><span style={{ width: 65 }}>Report:</span><PBTextArea style={{ flex: 1 }} disabled={!row} value={row?.report ?? ''} data-tutorial-id="host.mois.field.cih-admission-report" onChange={e => change('report', e.target.value)} /></div>}
        <div className="pb-row" style={{ padding: '4px 6px', borderTop: '1px solid #aaa' }}><span>Source: SYSTEM</span><span style={{ marginLeft: 20 }}>Sent Date:</span></div>
      </PBTabs>
      <div style={{ width: 150, border: '1px solid #aaa', display: 'flex', flexDirection: 'column' }}>
        <PBBand>Acknowledgements</PBBand><div style={{ flex: 1 }} /><PBBand>Workflow Summary</PBBand>
        <div style={{ padding: 6 }}>Messages: 0<br />Tasks: 0<br />Acknowledgements: 0</div>
      </div>
    </div>
    {lookup&&<CihFacilityCodeLookup close={()=>setLookup(false)} select={term=>write(rows.map((record,index)=>index===cur?{...record,desc:term.description,code:term.code}:record))}/>}
  </>
}
