import {SRSP259_PICK,SRSP259_SOURCE} from '../data/cih-srsp259-contract'
import {isSrsp259} from '../data/cih-srsp259-source'
import {CIH_CORE_BENEFIT_SOURCES,isCihCoreDataset,coreDatasetKind} from '../data/cih-core-datasets'
import {isCensusDeceased} from '../data/cih-census-closure'
import {CIH_MRR_ASSISTANCE,isCihMrrSource} from '../data/cih-mrr-source'
import { useState } from 'react'
import { useScreenReport } from '../host/screen-state'
import { SESSION_LOGIN, nowStamp } from '../data/chart-basics-state'
import { usePatient } from '../data/patient-context'
import { updatePatient } from '../data/patient-edits'
import type { BenefitEntry } from '../data/patients'
import {
  PBButton, PBCheckbox, PBDataWindow, PBInput, PBPatientBannerBlue, PBSection, PBSelect, PBTextArea,
} from '../pb'
import { CmdButton } from './CmdButton'
import { DemographicModal } from './DemographicDialogs'
import { DialogFooter } from './formKit'

/* ============================================================================
   Demographics ▸ Benefits: the windows behind New and Edit.

   New opens "Select a Benefit Source / Service" — a tree of sources with
   their services under them — and Continue opens "New Benefit Source /
   Service" with the chosen source and service filled in. For BC-PBF the save
   button reads Request Enrollment: the record starts as a change request the
   clinic's PBF Administrator must approve (art. 2951102 `e0dfce68…png`,
   `d06560e9…png`; art. 2257761).

   Edit opens "Edit Benefit Source / Service", which carries the patient
   banner. On a Registered BC-PBF record a blue Request Unenrollment link sits
   under the Start Date; it opens Stop Date and Stop Reason, and the Save
   button becomes Request Unenrollment (art. 2951461 `32b23d3c…png`,
   `ee172cd4…png`). A stop date can only be requested once the start date is
   Registered (art. 2257761).

   The v02.31 DEV capture of Edit on a non-PBF record (benefit-editor-
   populated.png, evidence/MATRIX-R0255-source; MSP ▸ BASIC COVERAGE) has
   only Save and Cancel — History is the PBF transaction history, so it is
   offered on a BC-PBF record only — and a 334px Note memo, narrower than the
   source memos above it. Coverage Description and Deductible are the
   record's own Coverage and Deductible, the two columns the Benefits grid
   prints.
   ========================================================================= */

/** Select a Benefit Source / Service, transcribed from `e0dfce68…png`. */
export const BENEFIT_SOURCES: { source: string; name: string; services: { service: string; description: string }[] }[] = [
  { source: 'MSP', name: 'BC Medical Service Plan', services: [
    { service: 'BASIC COVERAGE', description: 'Basic MSP Coverage' },
    { service: 'BC-PBF', description: 'BC Population Based Funding' },
  ] },
  { source: 'BLUE CROSS', name: 'Blue Cross Insurance', services: [
    { service: 'BASIC COVERAGE', description: 'Basic Coverage' },
    { service: 'PREMIUM COVERAGE', description: 'Premium Coverage' },
  ] },
  { source: 'SUNLIFE', name: 'SunLife Insurance', services: [
    { service: 'BASIC', description: 'Basic Coverage' },
    { service: 'DENTAL', description: 'Dental Insurance' },
    { service: 'ENHANCED', description: 'Enhanced Coverage' },
    { service: 'HSP', description: 'Health Spending Plan' },
  ] },
]

const isPbf = (service: string) => service === 'BC-PBF'

export function SelectBenefitSourceDialog({ onContinue, onClose }: {
  onContinue: (pick: { source: string; service: string; description: string }) => void
  onClose: () => void
}) {
  const patient = usePatient()
  const sources = (isCihCoreDataset(patient.chart)||patient.chart==='900162') ? [...BENEFIT_SOURCES,...CIH_CORE_BENEFIT_SOURCES] : isCihMrrSource(patient.chart) ? [...BENEFIT_SOURCES,{source:'ASSISTANCE',name:'Supplement or Assistance Benefits',services:CIH_MRR_ASSISTANCE}] : BENEFIT_SOURCES
  const srsp=isSrsp259(patient.chart)
  const actualSources=srsp?[...sources,SRSP259_PICK]:sources
  const [collapsed,setCollapsed]=useState<Set<string>>(()=>new Set(srsp?actualSources.map(source=>source.source):[]))
  const rows = actualSources.flatMap((s) => s.services.map((v) => ({ ...v, source: s.source, sourceName: s.name })))
  const [cur, setCur] = useState(srsp?-1:0)
  const pick = rows[cur]
  useScreenReport(srsp?{srspPickerExpanded:!collapsed.has('ASSISTANCE'),srspPickerHasSelection:!!pick}:{})
  return (
    <DemographicModal title="Select a Benefit Source / Service" width={640} height={520} onClose={onClose} dialog="select-benefit-source">
      <div style={{ padding: 8, flex: '1 1 auto', minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        <div className="pb-band" style={{ background: '#0b3b73', color: '#fff' }}><span>Select Benefit Source / Service</span></div>
        <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
          <PBDataWindow
            gutter={false}
            rows={rows}
            current={cur}
            onCurrentChange={setCur}
            onActivate={() => pick && onContinue(pick)}
            groupBy={(r) => r.source}
            collapsed={srsp?collapsed:undefined}
            onCollapsedChange={srsp?setCollapsed:undefined}
            groupLabel={(g) => srsp&&g==='ASSISTANCE'?<CmdButton command="srsp-expand-assistance" className="pb-link" style={{padding:0,fontWeight:'bold'}} onClick={()=>setCollapsed(previous=>{const next=new Set(previous);next.has(g)?next.delete(g):next.add(g);return next})}>ASSISTANCE  ( Supplement or Assistance Benefits )</CmdButton>:`${g}  ( ${actualSources.find((s) => s.source === g)?.name ?? ''} )`}
            rowTutorialId={(r) => `host.mois.row.benefit-${r.source.toLowerCase().replace(/\s+/g, '-')}-${r.service.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            columns={[
              { key: 'service', header: '', width: 190, render: (r) => <>{r.service}{isPbf(r.service) ? '*' : ''}</> },
              { key: 'description', header: '' },
              { key: 'status', header: '', width: 90, render: () => 'ACTIVE' },
            ]}
          />
        </div>
      </div>
      <DialogFooter fixed={false} gap={10} padding={12}>
        <CmdButton command="benefit-continue" wide disabled={!pick} onClick={() => pick && onContinue(pick)}>Continue</CmdButton>
        <CmdButton command="benefit-select-cancel" wide onClick={onClose}>Cancel</CmdButton>
      </DialogFooter>
    </DemographicModal>
  )
}

/** New or Edit Benefit Source / Service. `index` is the row being edited. */
export function BenefitSourceServiceWindow({ mode, entry, index, onClose }: {
  mode: 'new' | 'edit'
  entry: BenefitEntry
  index?: number
  onClose: () => void
}) {
  const patient = usePatient()
  const [start, setStart] = useState(entry.start ?? (mode === 'new' ? nowStamp().date : ''))
  const [stop, setStop] = useState(entry.stop ?? '')
  const censusBenefit=isCensusDeceased(patient.chart)
  const srsp=isSrsp259(patient.chart)&&entry.source==='ASSISTANCE'&&entry.service==='SRSP'
  const [sourceContactInfo,setSourceContactInfo]=useState(entry.sourceContactInfo??'')
  const [note,setNote]=useState(entry.note??'')
  const [reason, setReason] = useState(entry.stopReason ?? '')
  const [unenrolling, setUnenrolling] = useState(false)
  const [demo, setDemo] = useState(entry.demo ?? (mode === 'new' && isPbf(entry.service)))
  const [carePlan, setCarePlan] = useState(entry.carePlan ?? false)
  const [coverage, setCoverage] = useState(entry.coverage ?? entry.description ?? '')
  const [deductible, setDeductible] = useState(entry.deductible ?? '')
  const [history, setHistory] = useState(false)
  const pbf = isPbf(entry.service)
  const registered = entry.status === 'Registered'
  const mrrAssistance = isCihMrrSource(patient.chart) && entry.source === 'ASSISTANCE'
  const coreBenefit = isCihCoreDataset(patient.chart) && CIH_CORE_BENEFIT_SOURCES.some(source=>source.source===entry.source)
  const hccBenefit = coreBenefit && coreDatasetKind(patient.chart)==='hcc'
  const [hccSource,setHccSource]=useState(entry.source)
  const [hccService,setHccService]=useState(entry.service)
  const hccSources=CIH_CORE_BENEFIT_SOURCES
  const hccChoice=hccSources.find(source=>source.source===hccSource)

  useScreenReport(history ? { prompt: 'benefit-history' } : {})
  useScreenReport(srsp?{srspEditorOpen:true}:{})

  const save = (patch: Partial<BenefitEntry>) => {
    const list = patient.benefits ?? []
    const next = { ...entry, start, demo, carePlan, coverage, deductible, ...(mrrAssistance || coreBenefit || censusBenefit || srsp ? {stop} : {}),...(censusBenefit||srsp?{note}:{}),...(srsp?{sourceContactInfo,sourcePageId:SRSP259_SOURCE,sourceLiteralOnly:true}:{}), ...patch }
    updatePatient(patient.chart, {
      benefits: mode === 'new' || index === undefined ? [...list, next] : list.map((b, i) => (i === index ? next : b)),
    })
    onClose()
  }
  // Source24814655/41267459 shows the source list beside the service form.
  // Reuse the already supplied native dictionary and existing benefit save.
  // Unexported EHB/HOP/client-contribution services remain unavailable.
  if(hccBenefit)return <DemographicModal title={mode==='new'?'New Benefit Source / Service':'Edit Benefit Source / Service'} width={850} onClose={onClose} dialog={mode==='new'?'new-benefit-source':'edit-benefit-source'}>
    <div style={{display:'flex',minHeight:390,background:'var(--pb-face)'}}>
      <div style={{width:290,flex:'none',borderRight:'1px solid #666',display:'flex',flexDirection:'column'}}>
        <div style={{background:'#0066a1',color:'#fff',fontWeight:'bold',padding:6}}>Select Benefit Source</div>
        <PBDataWindow gutter={false} rows={hccSources} rowTutorialId={source=>'host.mois.row.cih-core-benefit-source-'+source.source.toLowerCase().replaceAll(' ','-')} current={hccSources.findIndex(source=>source.source===hccSource)} onCurrentChange={index=>{const source=hccSources[index];if(source){setHccSource(source.source);setHccService(source.services[0].service);setCoverage('');setDeductible('')}}} columns={[{key:'source',header:'',render:source=><div style={{padding:'5px 3px',minHeight:40}}><div>{source.source}</div><div style={{marginTop:6,marginLeft:18,color:'var(--pb-text-dim)'}}>{source.name}</div></div>}]}/>
      </div>
      <div style={{flex:1,minWidth:0,padding:'0 6px'}}>
        <PBSection><div className="pb-form" style={{padding:0,gridTemplateColumns:'70px minmax(0,1fr)',alignItems:'start'}}>
          <b>Source:</b><b>{hccSource}</b>
          <span>Patient ID:</span><div className="pb-row"><PBInput w={160} readOnly title="Patient ID was not supplied for this exercise"/><span style={{margin:'0 6px'}}>ID Type:</span><PBInput w={118} readOnly title="ID Type was not supplied for this exercise"/></div>
          <span>Source Contact Info:</span><PBTextArea rows={3} w="100%" readOnly title="No source contact or note was supplied for this exercise"/>
          <span>Source Note:</span><PBTextArea rows={3} w="100%" readOnly title="No source contact or note was supplied for this exercise"/>
        </div></PBSection>
        <PBSection><div className="pb-form" style={{padding:0,gridTemplateColumns:'70px minmax(0,1fr)'}}>
          <b>Service:</b><PBSelect options={(hccChoice?.services??[]).map(service=>service.service)} value={hccService} w="100%" aria-label="Benefit service" onChange={event=>setHccService(event.target.value)} data-tutorial-id="host.mois.field.cih-core-benefit-service"/>
          <span>Start:</span><PBInput aria-label="Benefit start date" w={106} align="center" value={start} onChange={event=>setStart(event.target.value)} data-tutorial-id="host.mois.field.benefit-start-date"/>
          <span>End:</span><div className="pb-row" style={{gap:6}}><PBInput aria-label="Benefit stop date" w={106} align="center" value={stop} onChange={event=>setStop(event.target.value)} data-tutorial-id="host.mois.field.benefit-stop-date"/><span style={{color:'var(--pb-text-dim)'}}>(last full day of the service)</span></div>
        </div></PBSection>
        <PBSection><div className="pb-form" style={{padding:0,gridTemplateColumns:'70px minmax(0,1fr)'}}>
          <b>Coverage:</b><PBInput aria-label="Benefit coverage description" w="100%" value={coverage} onChange={event=>setCoverage(event.target.value)} data-tutorial-id="host.mois.field.cih-core-benefit-coverage"/>
          <span>Deductible:</span><PBInput aria-label="Benefit deductible" w={96} value={deductible} onChange={event=>setDeductible(event.target.value)}/>
        </div></PBSection>
        <PBSection><div className="pb-form" style={{padding:0,gridTemplateColumns:'70px minmax(0,1fr)'}}>
          <b>Other:</b><PBCheckbox label="Include on Demographics" checked={demo} onChange={setDemo}/><span/><PBCheckbox label="Include on Care Plan Summary" checked={carePlan} onChange={setCarePlan}/>
        </div></PBSection>
      </div>
    </div>
    <div className="pb-row" style={{justifyContent:'flex-end',gap:8,padding:10}}><CmdButton command="benefit-save" wide disabled={!hccChoice?.services.some(service=>service.service===hccService)} onClick={()=>save({source:hccSource,service:hccService})}>Save</CmdButton><CmdButton command="benefit-cancel" wide onClick={onClose}>Cancel</CmdButton></div>
  </DemographicModal>
  const label = { color: 'var(--pb-text-dim)', lineHeight: '19px' }
  return (
    <DemographicModal
      title={mode === 'new' ? 'New Benefit Source / Service' : 'Edit Benefit Source / Service'}
      width={520}
      onClose={onClose}
      dialog={mode === 'new' ? 'new-benefit-source' : 'edit-benefit-source'}
    >
      {mode === 'edit' && (
        <PBPatientBannerBlue
          top={[
            { label: 'CHART NO.', value: patient.chart, w: 88 },
            { label: 'PATIENT (F/M/L)', value: patient.full, w: 196 },
            { label: 'DATE OF BIRTH', value: <>{patient.dob}&nbsp;&nbsp;{patient.age}</>, w: 152 },
            { label: 'GENDER', value: patient.sex },
          ]}
          bottom={[]}
        />
      )}
      <div style={{ background: 'var(--pb-face)', padding: '0 6px' }}>
        <PBSection>
          <div className="pb-form" style={{ padding: 0, gridTemplateColumns: '104px 1fr', alignItems: 'start' }}>
            <span style={label}>Source:</span><b style={{ lineHeight: '19px' }}>{entry.source}</b>
            <span className="pb-form__label">Patient ID:</span>
            <div className="pb-row"><PBInput w={190} /><span style={{ marginLeft: 10 }}>ID Type:</span><PBInput w={124} /></div>
            <span className="pb-form__label">Source Contact<br />Info:</span><PBTextArea rows={2} w="100%" value={srsp?sourceContactInfo:undefined} onChange={srsp?e=>setSourceContactInfo(e.target.value):undefined} data-tutorial-id={srsp?'host.mois.field.srsp-contact-info':undefined} />
            <span className="pb-form__label">Source Note:</span><PBTextArea rows={2} w="100%" />
          </div>
        </PBSection>
        <PBSection>
          <div className="pb-row"><span style={{ ...label, width: 104 }}>Service:</span><b>{entry.service}</b></div>
        </PBSection>
        <PBSection>
          <div className="pb-form" style={{ padding: 0, gridTemplateColumns: '104px 110px 1fr', alignItems: 'center' }}>
            <b>Enrollment:</b><span /><span style={label}>Status</span>
            <span className="pb-form__label">Start Date:</span>
            <PBInput data-tutorial-id="host.mois.field.benefit-start-date" aria-label="Benefit start date" w={106} align="center" value={start} disabled={mode === 'edit' && pbf} onChange={(e) => setStart(e.target.value)} />
            <span style={label}>{entry.status ? `(${entry.status})` : ''}</span>
            {mode === 'edit' && pbf && registered && !unenrolling && (
              <CmdButton command="request-unenrollment-link" className="pb-link" style={{ gridColumn: '1 / span 2', justifySelf: 'start', border: 0, background: 'none', padding: 0 }}
                onClick={() => { setUnenrolling(true); if (!stop) setStop(nowStamp().date) }}>Request Unenrollment</CmdButton>
            )}
            {(unenrolling || entry.stop || mrrAssistance || coreBenefit || censusBenefit || srsp) && <>
              <span className="pb-form__label">Stop Date:</span>
              <PBInput aria-label="Benefit stop date" w={106} align="center" value={stop} onChange={(e) => setStop(e.target.value)} data-tutorial-id="host.mois.field.benefit-stop-date" />
              <span style={label}>{unenrolling ? '(Requested)' : ''}</span>
              {!mrrAssistance && !coreBenefit && !censusBenefit && !srsp && <><span className="pb-form__label">Stop Reason:</span>
              {/* the only reason code any capture shows is L */}
              <span data-tutorial-id="host.mois.field.benefit-stop-reason" style={{ display: 'inline-flex' }}>
                <PBSelect aria-label="Benefit stop reason" options={['', 'L']} w={80} value={reason} onChange={(e) => setReason(e.target.value)} />
              </span>
              <PBInput w="100%" readOnly /></>}
            </>}
          </div>
        </PBSection>
        <PBSection>
          <div className="pb-form" style={{ padding: 0, gridTemplateColumns: '104px 1fr' }}>
            <b>Coverage:</b><span />
            <span className="pb-form__label">Description:</span><PBInput aria-label="Benefit coverage description" data-tutorial-id={srsp?'host.mois.field.srsp-coverage':coreBenefit?'host.mois.field.cih-core-benefit-coverage':undefined} w="100%" value={coverage} onChange={(e) => setCoverage(e.target.value)} />
            <span className="pb-form__label">Deductible:</span><PBInput aria-label="Benefit deductible" data-tutorial-id={srsp?'host.mois.field.srsp-deductible':undefined} w={96} align="right" value={deductible} onChange={(e) => setDeductible(e.target.value)} />
          </div>
        </PBSection>
        <PBSection>
          <div className="pb-form" style={{ padding: 0, gridTemplateColumns: '104px 1fr' }}>
            <b>Other:</b><PBCheckbox tutorialId={srsp?'host.mois.field.srsp-demo':undefined} label="Include on Demographics" checked={demo} onChange={setDemo} />
            <span /><PBCheckbox tutorialId={srsp?'host.mois.field.srsp-careplan':undefined} label="Include on Care Plan Summary" checked={carePlan} onChange={setCarePlan} />
          </div>
        </PBSection>
        <PBSection>
          <div className="pb-form" style={{ padding: 0, gridTemplateColumns: '104px 1fr', alignItems: 'start' }}>
            <b>Note:</b><PBTextArea rows={3} w={334} value={censusBenefit||srsp?note:undefined} onChange={censusBenefit||srsp?e=>setNote(e.target.value):undefined} data-tutorial-id={srsp?'host.mois.field.srsp-note':censusBenefit?'host.mois.field.census-benefit-note':undefined} />
          </div>
        </PBSection>
        <div style={{ padding: '4px 4px 6px', color: 'var(--pb-text-dim)' }}>
          <div>Record Created:&nbsp; {mode === 'new' ? `${nowStamp().date} ${nowStamp().time}   ${SESSION_LOGIN}` : ''}</div>
          <div>Last Modified:</div>
        </div>
      </div>
      <div className="pb-row" style={{ gap: 8, padding: 10 }}>
        <span className="pb-row__spacer" />
        {mode === 'edit' && pbf && <CmdButton command="benefit-history" wide onClick={() => setHistory(true)}>History</CmdButton>}
        {mode === 'new' && pbf
          ? <CmdButton command="request-enrollment" onClick={() => save({ status: 'Requested' })}>Request Enrollment</CmdButton>
          : unenrolling
            ? <CmdButton command="request-unenrollment" disabled={!stop || !reason} onClick={() => save({ stop, stopReason: reason, status: 'Unenrollment Requested' })}>Request Unenrollment</CmdButton>
            : <CmdButton command="benefit-save" wide onClick={() => save({})}>Save</CmdButton>}
        <CmdButton command="benefit-cancel" wide onClick={onClose}>Cancel</CmdButton>
      </div>
      {/* art. 2951102 `b5132326…png`: Date / Type / Description / Action / By,
          one row per change request and PBF claim behind the status, Close
          bottom right. A Registered record's own request and the claim that
          registered it are not in the export, so the one row is the record's
          status as this chart holds it. */}
      {history && (
        <DemographicModal title="Benefit Service Transaction History" width={620} height={360} onClose={() => setHistory(false)}>
          <div style={{ padding: 8, flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
            <PBDataWindow
              gutter={false}
              rows={entry.status ? [{ date: entry.start ?? '', type: 'Change Request', description: entry.stop ? 'Unenrollment Request' : 'Enrollment Request', action: entry.status, by: SESSION_LOGIN }] : []}
              columns={[
                { key: 'date', header: 'Date', width: 80, align: 'center' },
                { key: 'type', header: 'Type', width: 110 },
                { key: 'description', header: 'Description', width: 180 },
                { key: 'action', header: 'Action', width: 120 },
                { key: 'by', header: 'By' },
              ]}
              empty=" "
            />
          </div>
          <div className="pb-row" style={{ padding: 10 }}>
            <span className="pb-row__spacer" />
            <PBButton wide onClick={() => setHistory(false)}>Close</PBButton>
          </div>
        </DemographicModal>
      )}
    </DemographicModal>
  )
}
