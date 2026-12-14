import { daySheetJobs, daySheetPreview, isDaySheet, validSheetDate, ALL_SHEETS } from '../data/daySheet'
import {onSessionReset} from '../data/sessionStore'
import {useOpenWindow} from './areaWindowRegistry'
import {withDowntime563Print,downtime563PrintPage,recordDowntime563Print,downtime563ParameterChecks,prepareDowntime563Daily} from '../data/cih-downtime563-reports'
import {isDowntime563,observeDowntime563Preview} from '../data/cih-downtime563-source'
import {phaseI175MarPrint,phaseI175MarPrintPage,phaseI175MarPrintOutcomes,filePhaseI175MarPrint} from '../data/cih-phasei175-mar-print'
import {isPhaseI175Mar} from '../data/cih-phasei175-mar'
import {useCihMarSavedRecords} from '../data/cihMarSaved'
import {leadershipNotificationPrintSnapshot,recordLeadershipReminderReport} from '../data/cih-leadership-notification-source'
import {phaseIIClinicalSummaryPage,phaseIIClinicalSummaryOutcomes} from '../data/cih-phaseii-summary-surfaces'
import {isPhaseIICompositions} from '../data/cih-phaseii-compositions'
import {phaseIIClinicalHistoryPage,phaseIIHistoryPreviewOutcomes} from '../data/cih-phaseii-print'
import {useEncounterSession} from '../host/encounterArea'
import {useMedRows} from './medication-model'
import {cihPatientPrescriptionPrint,filePatientPrescriptionReport} from '../data/cih-patient-prescription-report'
import { Fragment, useEffect, useRef, useMemo, useState, type ReactNode, type FormEvent } from 'react'
import { useLoadedChart } from '../data/charts'
import { usePatient } from '../data/patient-context'
import type { PrintParams } from '../data/printPages'
import type { PrintField, PrintReport } from '../data/printReports'
import { PBButton, PBCheckbox, PBDataWindow, PBInput, PBLookup, PBRadio, PBSelect } from '../pb'
import { ModalWindow } from './dialogKit'
import { DialogFooter, SectionCaption } from './formKit'
import { useTickSet } from './listKit'
import { ParamFrame } from './reportKit'
import { useScreenReport } from '../host/screen-state'

/* ============================================================================
   The two windows every MOIS print goes through.

   `SelectionParameterDialog` is the parameter window a Print-menu item opens;
   `RichtextReportWindow` is the editable RTF preview its default button
   produces. Both are shells — what differs per report is the field list, the
   button caption and the page builder, which live in `data/printReports.ts`
   and `data/printPages.ts` with their provenance.

   Transcribed from `PrintInterventionsList_SelectedParams_image2.png` /
   303146 `de09b682…` (the dialog: grey `Selection Parameter` band, navy
   section headings ruled underneath, Ok / Cancel 69×22 bottom-centre with a
   19px gap), 303134 `81cf425c…` (no band, From/To on one row, View Report),
   319686 `98c198a6…` (grey note line, `Select Records to Print...`
   bottom-left) and 303082 `4e709015…` (the Include Section grid); and
   303146 `8e214ced…` for the preview (Print / Print and Attach / Fax /
   Cancel, `Print Pages:`, `Printer:`, the RTF ribbon, the page, and the
   `FILE:` line under it).
   ========================================================================= */

/** what each report's window held when its default button was pressed */
const lastParams = new Map<string, PrintParams>()
const printParamsKey=(menu:string,chart:string)=>isDowntime563(chart)?'dt563:'+chart+':'+menu:menu
onSessionReset(()=>{for(const key of lastParams.keys())if(key.startsWith('dt563:') || isDaySheet(key))lastParams.delete(key)})

/** the values a window opens with — also what the preview uses when a lesson
    opens the report directly, with no window in between */
export function defaultPrintParams(report: PrintReport): PrintParams {
  const out: PrintParams = {}
  for (const f of report.fields) {
    if (f.kind === 'text' && f.key) out[f.key] = f.value ?? ''
    if (f.kind === 'select') out[f.key]=f.value
    if (f.kind === 'range') { out.from = f.from ?? ''; out.to = f.to ?? '' }
    if (f.kind === 'check' && f.key) out[f.key] = !!f.checked
    if (f.kind === 'radio') out[f.key] = f.value
    if (f.kind === 'segments') {
      for (const r of f.rows) { out[`include:${r.label}`] = !!r.include; out[`detail:${r.label}`] = !!r.detail }
    }
  }
  return {...out,...report.defaults?.()}
}

const heading = (label: string, key: number) => (
  <SectionCaption key={key} padding="4px 10px 2px" rule="#bdbdbd" style={{ margin: '0 0 4px' }}>
    {label}
  </SectionCaption>
)

export function SelectionParameterDialog({
  report:baseReport, onOk, onClose,
}: {
  report: PrintReport
  onOk?: () => void
  onClose?: () => void
}) {
  const chart=usePatient().chart,openSourceWindow=useOpenWindow()
  const report=withDowntime563Print(baseReport,chart)
  const [values, setValues] = useState<PrintParams>(() => ({ ...defaultPrintParams(report), ...lastParams.get(printParamsKey(report.menu,chart)) }))
  useScreenReport(downtime563ParameterChecks(usePatient().chart,report.menu,values))
  const [pickRecords, setPickRecords] = useState(false)
  const set = (key: string, value: string | boolean) => setValues((v) => ({ ...v, [key]: value }))
  const band = report.band !== false
  const sheet = isDaySheet(report.menu)
  const date = String(values.date ?? '')
  const [invalidDate, setInvalidDate] = useState(false)
  useScreenReport(sheet ? { daySheetAll: report.menu === ALL_SHEETS, daySheetDate: validSheetDate(date) ? date : '' } : {})
  const ok = () => {
    if (sheet && !validSheetDate(date)) { setInvalidDate(true); return }
    lastParams.set(printParamsKey(report.menu,chart), values);const daily=report.menu==='Print Daily Appointment'?prepareDowntime563Daily(chart,values):undefined;if(daily){onClose?.();openSourceWindow('print-preview',daily);return}onOk?.() }

  const field = (f: PrintField, i: number): ReactNode => {
    if (f.kind === 'section') return heading(f.label, i)
    if(f.kind==='select')return <div key={i} className="pb-row" style={{gap:6,padding:'2px 0 2px 12px'}}><span className="pb-form__label" style={{width:92}}>{f.label}</span><PBSelect w={f.width??240} options={f.options} value={String(values[f.key]??'')} onChange={e=>set(f.key,e.target.value)} data-tutorial-id={`host.mois.field.print-${f.key}`}/></div>
    if (f.kind === 'check') {
      return (
        <div key={i} className="pb-row" style={{ padding: '2px 0 2px 12px', gap: 0 }} data-tutorial-id={f.key?`host.mois.field.print-${f.key}`:undefined}>
          {f.caption
            ? <span className="pb-form__label" style={{ width: 118 }}>{isDowntime563(chart)&&f.key==='homeRisk'?<span style={{display:'inline-block',width:100,whiteSpace:'normal'}}>{f.caption}</span>:f.caption}</span>
            : <span style={{ width: 60, flex: 'none' }} />}
          <PBCheckbox
            label={f.label}
            checked={f.key ? !!values[f.key] : f.checked}
            onChange={(c) => f.key && set(f.key, c)}
            tutorialId={f.key ? `host.mois.check.print-${f.key}` : undefined}
          />
        </div>
      )
    }
    if (f.kind === 'range') {
      return (
        <div key={i} className="pb-row" style={{ gap: 6, padding: '2px 0 2px 12px' }}>
          <span className="pb-form__label" style={{ width: 48 }}>From:</span>
          <PBInput w={80} value={String(values.from ?? '')} onChange={(e) => set('from', e.target.value)} data-tutorial-id="host.mois.field.print-from" />
          <span className="pb-form__label" style={{ marginLeft: 12 }}>To:</span>
          <PBInput w={80} value={String(values.to ?? '')} onChange={(e) => set('to', e.target.value)} data-tutorial-id="host.mois.field.print-to" />
        </div>
      )
    }
    if (f.kind === 'segments') return <SegmentGrid key={i} rows={f.rows} values={values} set={set} />
    if (f.kind === 'radio') {
      return (
        <div key={i} className="pb-row" style={{ gap: 14, padding: '2px 0 2px 72px' }}>
          {f.options.map((o) => (
            <PBRadio key={o} name={`print-${f.key}`} label={o} checked={String(values[f.key] ?? f.value) === o} onChange={() => set(f.key, o)} tutorialId={`host.mois.field.print-${f.key}-${o.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} />
          ))}
        </div>
      )
    }
    return (
      <div key={i} className="pb-row" style={{ gap: 6, padding: '2px 0 2px 12px' }}>
        <span className="pb-form__label" style={{ width: 54 }}>{f.label}</span>
        {f.dots
          ? <PBLookup w={f.width ?? 120} value={String(values[f.key ?? ''] ?? '')} onChange={(v) => f.key && set(f.key, v)} name={`print-${f.key}`} />
          : (
            <PBInput
              w={f.width ?? 120}
              value={String(f.key ? values[f.key] ?? '' : f.value ?? '')}
              onChange={(e) => f.key && set(f.key, e.target.value)}
              data-tutorial-id={f.key ? `host.mois.field.print-${f.key}` : undefined}
            />
          )}
      </div>
    )
  }

  const size = report.size ?? { width: 650, height: 530 }
  return (
    <ParamFrame
      variant="print"
      id="print-params"
      prefix="print"
      title={report.title}
      w={size.width}
      h={size.height}
      band={band}
      okLabel={report.okLabel ?? 'Ok'}
      buttonWidth={69}
      onOk={ok}
      onCancel={() => onClose?.()}
      left={report.leftButton && { label: report.leftButton.label, anchor: report.leftButton.window, onClick: () => setPickRecords(true) }}
      after={pickRecords && (
        <SelectMarRecordsWindow
          onPrint={(ids) => { set('picked', ids.join(',')); lastParams.set(printParamsKey(report.menu,chart), { ...values, picked: ids.join(',') }); setPickRecords(false); onOk?.() }}
          onClose={() => setPickRecords(false)}
        />
      )}
    >
      {report.fields.map(field)}
      {invalidDate && !validSheetDate(date) && <div role="alert" style={{ color: '#8b0000', paddingLeft: 12 }}>Use a valid date in YYYY.MM.DD format.</div>}
      {report.note && (
        <div style={{ marginTop: 'auto', padding: '8px 10px', color: '#8a8a8a' }}>{report.note}</div>
      )}
    </ParamFrame>
  )
}

/* 303082 `4e709015…`: the Include Section grid. The header's boxes select or
   clear a whole column; a row's With Detail and Custom Date boxes appear
   once the row is included. */
function SegmentGrid({ rows, values, set }: {
  rows: { label: string }[]
  values: PrintParams
  set: (key: string, value: string | boolean) => void
}) {
  const chart=usePatient().chart,phaseII=isPhaseIICompositions(chart),downtime=isDowntime563(chart)
  const allIncluded = rows.every((r) => values[`include:${r.label}`] === true)
  const allDetail = rows.every((r) => values[`detail:${r.label}`] === true)
  const cols = '26px 170px 26px 100px 90px 70px 1fr'
  const sourceRowHeight=downtime?16:20
  return (
    <div style={{ margin: '6px 0 0', borderTop: '1px solid #9a9a9a', flex: '1 1 auto', overflow: 'auto',...(downtime?{['--pb-row-h' as string]:'16px'}:{}) }}>
      <div style={{ display: 'grid', gridTemplateColumns: cols, alignItems: 'center', background: 'var(--pb-dw-head, #bcd6f5)', fontWeight: 700, height: sourceRowHeight }}>
        <PBCheckbox checked={allIncluded} onChange={(c) => rows.forEach((r) => set(`include:${r.label}`, c))} tutorialId={phaseII?'host.mois.field.phaseii-print-include-all':'host.mois.check.include-section-all'} />
        <span>Include Section</span>
        <PBCheckbox checked={allDetail} onChange={(c) => rows.forEach((r) => set(`detail:${r.label}`, c))} tutorialId={phaseII?'host.mois.field.phaseii-print-detail-all':'host.mois.check.with-detail-all'} />
        <span>With Detail</span><span>Custom Date</span><span>From</span><span>To</span>
      </div>
      {rows.map((r, i) => {
        const inc = values[`include:${r.label}`] === true
        return (
          <div key={r.label} data-tutorial-id={`host.mois.row.segment-${r.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            style={{ display: 'grid', gridTemplateColumns: cols, alignItems: 'center', height: sourceRowHeight, background: i % 2 ? '#fff' : '#ecebf0' }}>
            <PBCheckbox checked={inc} onChange={(c) => set(`include:${r.label}`, c)}
              tutorialId={(phaseII?'host.mois.field.phaseii-print-include-':'host.mois.check.include-')+r.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')} />
            <span>{r.label}</span>
            {inc ? <PBCheckbox checked={values[`detail:${r.label}`] === true} onChange={(c) => set(`detail:${r.label}`, c)} tutorialId={downtime?'host.mois.check.dt563-detail-'+r.label.toLowerCase().replace(/[^a-z0-9]+/g,'-'):undefined} /> : <span />}
            {inc&&downtime&&r.label!=='Encounters'?<span style={{gridColumn:'4 / -1'}}>All Records Will Be Printed</span>:<><span />{inc ? <PBCheckbox checked={values[`date:${r.label}`] === true} onChange={(c) => set(`date:${r.label}`, c)} /> : <span />}<span /><span /></>}
          </div>
        )
      })}
    </div>
  )
}

/* 319686 `06e789f8…`: Select MAR Record(s) to Print — the patient across the
   top, then one tickable row per administration, Print / Cancel. */
export function SelectMarRecordsWindow({ onPrint, onClose }: { onPrint: (ids: string[]) => void; onClose: () => void }) {
  const patient = usePatient()
  const data = useLoadedChart(patient.chart)
  const rows = useMemo(() => [...(data?.mar ?? [])]
    .sort((a, b) => String(b.dtm_admin_date ?? '').localeCompare(String(a.dtm_admin_date ?? '')))
    .map((r) => ({
      id: r.id_mar ?? '',
      date: (r.dtm_admin_date ?? '').replace(/\//g, '.'),
      med: r.str_generic_name ?? r.str_medication ?? '',
      series: r.str_series ?? '',
      site: r.str_site ?? '',
      lot: r.str_lot_number ?? '',
    })), [data])
  const picked = useTickSet<string>()
  const ins = [patient.insuranceBy, patient.insurance, patient.dep || '00'].filter(Boolean).join(' ')
  return (
    <ModalWindow id="select-mar-records" title="Select MAR Record(s) to Print" onClose={onClose} zIndex={81}
      windowStyle={{ width: 845, height: 'min(575px, calc(100vh - 60px))' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 80px 150px 55px 40px', rowGap: 2, padding: '6px 8px', background: 'linear-gradient(#ffffff, #cfe6f7)', borderBottom: '1px solid #9a9a9a', flex: 'none' }}>
        <span style={{ color: '#6d6d6d' }}>Patient:</span><span>{[patient.last, patient.first].filter(Boolean).join(', ').toUpperCase()}</span>
        <span style={{ color: '#6d6d6d', textAlign: 'right' }}>DoB:&nbsp;</span><span>{patient.dob}</span>
        <span style={{ color: '#6d6d6d' }}>Gender:</span><span>{patient.sex}</span>
        <span style={{ color: '#6d6d6d' }}>Chart:</span><span>{patient.chart}</span>
        <span style={{ color: '#6d6d6d', textAlign: 'right' }}>Insurance:&nbsp;</span><span style={{ gridColumn: 'span 3' }}>{ins}</span>
      </div>
      <div style={{ flex: '1 1 auto', minHeight: 0 }}>
        <PBDataWindow
          gutter={false}
          columns={[
            {
              key: 'print', header: 'Print', width: 44, align: 'center',
              render: (r) => <PBCheckbox checked={picked.has(r.id)} onChange={(c) => picked.set(r.id, c)} />,
            },
            { key: 'date', header: 'Date', width: 78 },
            { key: 'med', header: 'Medication / Agent', width: 300 },
            { key: 'series', header: 'Series', width: 58 },
            { key: 'site', header: 'Site', width: 170 },
            { key: 'lot', header: 'Lot Number' },
          ]}
          rows={rows}
        />
      </div>
      <DialogFooter plain gap={10} padding="10px 0">
        <PBButton style={{ width: 78 }} command="print-selected-mar" onClick={() => onPrint([...picked.ticked])}>Print</PBButton>
        {/* anchored and reported, so a lesson can send the learner back to the
            parameter window through it */}
        <PBButton style={{ width: 78 }} command="select-mar-cancel" onClick={onClose}>Cancel</PBButton>
      </DialogFooter>
    </ModalWindow>
  )
}

/* the RTF ribbon under the command row — decorative, as in the capture */
function Ribbon() {
  return (
    <div className="pb-row" style={{ gap: 4, padding: '2px 4px', borderBottom: '1px solid #9a9a9a', flex: 'none' }}>
      <PBSelect w={92} options={['[Normal]']} />
      <PBSelect w={120} options={['Lucida Console']} />
      <PBSelect w={48} options={['10', '11']} />
      <PBButton size="sm" style={{ fontWeight: 700, minWidth: 22 }}>B</PBButton>
      <PBButton size="sm" style={{ fontStyle: 'italic', minWidth: 22 }}>I</PBButton>
      <PBButton size="sm" style={{ textDecoration: 'underline', minWidth: 22 }}>U</PBButton>
      {['\u2261', '\u2261', '\u2261', '\u2261'].map((g, i) => (
        <PBButton key={i} size="sm" style={{ minWidth: 22 }}>{g}</PBButton>
      ))}
      <PBSelect w={64} options={['100%', '75%', '50%']} />
      <PBButton size="sm" style={{ minWidth: 22 }}>&bull;</PBButton>
      <PBButton size="sm" style={{ minWidth: 22 }}>1.</PBButton>
      <PBButton size="sm" style={{ minWidth: 22 }}>&rarr;</PBButton>
      <PBButton size="sm" style={{ minWidth: 22 }}>&para;</PBButton>
    </div>
  )
}

/** `**bold**` runs inside a page line */
function inline(text: string): ReactNode {
  const parts = text.split(/\*\*/)
  return parts.map((p, i) => (i % 2 ? <b key={i} style={{ fontSize: '1.08em' }}>{p}</b> : <Fragment key={i}>{p}</Fragment>))
}

/** Renders the page markup `data/printPages.ts` documents. */
export function ReportPage({ page, font = 'mono',sourceDowntime563=false }: { page: string; font?: 'mono' | 'sans';sourceDowntime563?:boolean }) {
  const out: ReactNode[] = []
  let cols: number[] | null = null
  page.split('\n').forEach((line, i) => {
    const colMatch = /^%COLS:([\d,]+)%$/.exec(line)
    if (colMatch) { cols = colMatch[1]!.split(',').map(Number); return }
    if (line.startsWith('%TR%') || line.startsWith('%TH%')) {
      const head = line.startsWith('%TH%')
      const cells = line.slice(4).split('|')
      out.push(
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: (cols ?? cells.map(() => 10)).map((c) => `${c}%`).join(' '),
          padding: '3px 0', borderBottom: head ? '2px solid #000' : '1px solid #b8b8b8',
        }}>
          {cells.map((c, j) => <span key={j} style={sourceDowntime563?{minWidth:0,overflowWrap:'anywhere',paddingRight:4}:undefined}>{inline(c)}</span>)}
        </div>,
      )
      return
    }
    /* %LINE:w,w…%a|b — cells at set widths with no rule under them (the
       Encounter Note and WCB Physician Report printouts, user capture
       2026-09-25 #23/#24/#31) */
    const lineMatch = /^%LINE:([\d,]+)%(.*)$/.exec(line)
    if (lineMatch) {
      const widths = lineMatch[1]!.split(',').map(Number)
      out.push(
        <div key={i} style={{ display: 'grid', gridTemplateColumns: widths.map((c) => `${c}%`).join(' '), minHeight: '1.35em' }}>
          {lineMatch[2]!.split('|').map((c, j) => <span key={j} style={{ whiteSpace: sourceDowntime563?'pre-wrap':'pre',...(sourceDowntime563?{minWidth:0,overflowWrap:'anywhere',paddingRight:4}: {}) }}>{inline(c)}</span>)}
        </div>,
      )
      return
    }
    cols = null
    if (line.startsWith('%BAND%')) {
      /* a page's header band between two rules: left / centre / right (#24) */
      const [a = '', b = '', c = ''] = line.slice(6).split('|')
      out.push(
        <div key={i} style={{ display: 'grid', gridTemplateColumns: '50% 20% 30%', borderTop: '2px solid #000', borderBottom: '1px solid #000', padding: '3px 0', margin: '4px 0 3px' }}>
          <span>{inline(a)}</span><span>{inline(b)}</span><span>{inline(c)}</span>
        </div>,
      )
    } else if (line.startsWith('%MONO%')) {
      out.push(<div key={i} style={{ fontFamily: '"Courier New", Courier, monospace', whiteSpace: 'pre', minHeight: '1.35em' }}>{line.slice(6)}</div>)
    } else if (line === '%HR%') {
      out.push(<div key={i} style={{ borderTop: '1px solid #a0a0a0', margin: '3px 0' }} />)
    } else if (line === '%RULE%') {
      out.push(<div key={i} style={{ borderTop: font === 'sans' ? '2px solid #000' : '1px solid #000', margin: '2px 0', width: sourceDowntime563||font === 'sans' ? '100%' : '93ch' }} />)
    } else if (line.startsWith('%G%')) {
      out.push(<div key={i} style={{ color: '#6d6d6d', minHeight: '1.35em' }}>{inline(line.slice(3))}</div>)
    } else if (line.startsWith('%S%')) {
      out.push(<div key={i} style={{ fontWeight: 700, fontSize: '1.12em', marginTop: 8 }}>{line.slice(3)}</div>)
    } else if (line.startsWith('%U%')) {
      out.push(<div key={i} style={{ borderBottom: '1px solid #000', width: '93ch' }}>{line.slice(3)}</div>)
    } else if (line.startsWith('%TITLE%')) {
      out.push(<div key={i} style={{ fontWeight: 700, fontSize: '1.45em', textAlign: 'center' }}>{line.slice(7)}</div>)
    } else if (line.startsWith('%SUB%')) {
      out.push(<div key={i} style={{ fontWeight: 700, textAlign: 'center', padding: '2px 0 6px' }}>{line.slice(5)}</div>)
    } else {
      out.push(<div key={i} style={{ minHeight: '1.35em',...(sourceDowntime563?{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}:{}) }}>{inline(line) || '\u00a0'}</div>)
    }
  })
  return <>{out}</>
}

export function RichtextReportWindow({
  report, onClose,
}: {
  report: PrintReport
  onClose?: () => void
}) {
  /* The page is the report as MOIS lays it out, filled from the chart that
     is open: the identity block is this patient's and the rows are this
     chart's records, never a sample patient's. */
  const patient = usePatient()
  const data = useLoadedChart(patient.chart)
  const prescriptions=useMedRows('rx')
  const longTerm=useMedRows('ltm'),encounterArea=useEncounterSession()
  const phaseII=isPhaseIICompositions(patient.chart)&&report.menu==='Clinical History Segment'
  const phaseIISummary=isPhaseIICompositions(patient.chart)&&report.menu==='Clinical Summary'
  const [phaseIIPrintAttempted,setPhaseIIPrintAttempted]=useState(false)
  const localPrint=cihPatientPrescriptionPrint.use()
  const [printer,setPrinter]=useState('\\\\print01\\Office')
  const sourceReport=report.menu==='Prescriptions for Patient'
  const sourceMar=isPhaseI175Mar(patient.chart)&&['MAR History','Clinical History Segment'].includes(report.menu)
  const sourceMarEditable=sourceMar&&report.menu==='Clinical History Segment'
  const [sourceMarEdited,setSourceMarEdited]=useState<string|null>(null)
  const sourceMarSaved=useCihMarSavedRecords();phaseI175MarPrint.use()
  const params={ ...defaultPrintParams(report), ...lastParams.get(printParamsKey(report.menu,patient.chart)) }
  useScreenReport({cihPatientPrescriptionReportPrinted:sourceReport&&localPrint.jobs.some(j=>j.chart===patient.chart&&j.rowIds.length>0),cihPatientPrescriptionReportPdf:sourceReport&&localPrint.jobs.some(j=>j.chart===patient.chart&&j.pdf.startsWith('%PDF-1.4'))})
  const sourcePage = useMemo(() => {
    if (!report.build) return report.page ?? ''
    const params = { ...defaultPrintParams(report), ...lastParams.get(printParamsKey(report.menu,patient.chart)) }
    return downtime563PrintPage({patient,data,params,prescriptions},report.menu,longTerm)??(sourceMar?phaseI175MarPrintPage({patient,data,params,prescriptions},report.menu):null)??(phaseIISummary?phaseIIClinicalSummaryPage({patient,data,params,prescriptions},longTerm):null)??(phaseII?phaseIIClinicalHistoryPage({patient,data,params,prescriptions},longTerm,encounterArea.session.measureRows):null)??report.build({ patient, data, params, prescriptions })
  }, [data, patient, report, prescriptions,phaseII,phaseIISummary,longTerm,encounterArea.session.measureRows,sourceMar,sourceMarSaved])
  const sourceMarPageRef=useRef<HTMLDivElement|null>(null)
  useEffect(()=>{if(sourceMar&&sourceMarPageRef.current)sourceMarPageRef.current.textContent=sourcePage},[sourceMar,sourcePage])
  const page=sourceMarEdited??sourcePage
  const sheet = isDaySheet(report.menu)
  const date = String(params.date ?? '')
  daySheetJobs.use()
  const sheetPreview = daySheetPreview(report.menu, date, page)
  useScreenReport(sheetPreview)
  useEffect(()=>{if(isDowntime563(patient.chart)&&['Print Daily Appointment','Clinical History Segment'].includes(report.menu)){recordDowntime563Print({patient,data,params,prescriptions},report.menu,longTerm,page);observeDowntime563Preview(patient.chart,report.menu==='Print Daily Appointment'?'daily':'history',[page])}},[patient.chart,report.menu,page,longTerm])
  useScreenReport(sourceMar?phaseI175MarPrintOutcomes({patient,data,params,prescriptions},report.menu,page,sourceMarEdited!==null):{})
  useScreenReport(report.snapshot?.({patient,data,prescriptions,params:{...defaultPrintParams(report),...lastParams.get(printParamsKey(report.menu,patient.chart))}})??{})
  useScreenReport(phaseII?phaseIIHistoryPreviewOutcomes({patient,data,params,prescriptions},longTerm,encounterArea.session.measureRows,page,phaseIIPrintAttempted):{})
  useScreenReport(phaseIISummary?phaseIIClinicalSummaryOutcomes({patient,data,params,prescriptions},longTerm,page,phaseIIPrintAttempted):{})
  useScreenReport(report.menu==='Reminder List for Patient'?leadershipNotificationPrintSnapshot({patient,data,params,prescriptions},page):{})
  const closeReport=()=>{recordLeadershipReminderReport(patient.chart,report.menu,params,page);onClose?.()}
  const sans = report.font === 'sans'
  const file = `C:\\Users\\${'MOIS'}\\AppData\\Local\\Temp\\MOIS09\\${patient.chart}.rtf`
  return (
    <ModalWindow
      id="print-report"
      title={`Richtext Report: ${report.reportTitle}`}
      onClose={closeReport}
      zIndex={80}
      windowStyle={{ width: 'min(870px, calc(100vw - 60px))', height: 'min(720px, calc(100vh - 60px))' }}
    >
      <div className="pb-row" style={{ gap: 4, padding: '3px 4px', borderBottom: '1px solid #9a9a9a', flex: 'none' }}>
        <PBButton command="print" onClick={()=>{
          if (sheet) daySheetJobs.set(jobs => [...jobs, { menu: report.menu, date, page }])
          if(phaseII||phaseIISummary)setPhaseIIPrintAttempted(true);if(sourceMar)filePhaseI175MarPrint({patient,data,params,prescriptions},report.menu,page,sourceMarEdited!==null);if(sourceReport)filePatientPrescriptionReport(patient.chart,prescriptions,params,printer,page);if(isDowntime563(patient.chart)&&['Print Daily Appointment','Clinical History Segment'].includes(report.menu))observeDowntime563Preview(patient.chart,report.menu==='Print Daily Appointment'?'daily':'history',[page],true)}}>Print</PBButton>
        <PBButton command="print-and-attach">Print and Attach</PBButton>
        <PBButton>Fax</PBButton>
        <PBButton onClick={closeReport} command={sheet ? 'day-sheet-close' : report.menu==='Reminder List for Patient'&&leadershipNotificationPrintSnapshot({patient,data,params,prescriptions},page).leadershipReminderReportPreview?'leadership-reminder-report-close':phaseIISummary?'phaseii-summary-close':phaseII?'phaseii-history-close':report.menu==='Print Daily Appointment'?'cih-daily-report-close':undefined}>Cancel</PBButton>
        <span className="pb-form__label" style={{ marginLeft: 12 }}>Print Pages:</span>
        <PBInput w={80} />
        <span className="pb-form__label" style={{ marginLeft: 8 }}>Printer:</span>
        <PBSelect w={190} value={printer} onChange={e=>setPrinter(e.target.value)} data-tutorial-id="host.mois.field.patient-report-printer" options={['\\\\print01\\Office', 'CutePDFWriter']} />
      </div>
      {sheet && sheetPreview.daySheetPrinted && <div role="status" style={{ padding: '3px 8px', background: '#ffffc0' }}>Training copy printed locally. No output sent to a printer.</div>}
      <Ribbon />
      <div
        ref={sourceMar?sourceMarPageRef:undefined}
        data-tutorial-id="host.mois.field.report-page"
        {...(sourceMar?{contentEditable:sourceMarEditable,suppressContentEditableWarning:true,role:"textbox","aria-readonly":!sourceMarEditable,onInput:(event:FormEvent<HTMLDivElement>)=>{if(sourceMarEditable)setSourceMarEdited(event.currentTarget.textContent??'')}}:{})}
        style={{
          flex: '1 1 auto',
          minHeight: 0,
          overflow: 'auto',
          background: '#fff',
          padding: '10px 14px',
          fontFamily: sans ? 'Arial, "Helvetica Neue", sans-serif' : '"Lucida Console", "DejaVu Sans Mono", Menlo, monospace',
          fontSize: 12,
          lineHeight: 1.35,
          whiteSpace: sans ? 'normal' : 'pre',
          /* the kit's text mode widens word gaps (pb/text.css); a fixed-pitch
             page lines its columns up with spaces, so it keeps them exact */
          wordSpacing: 'normal',
          letterSpacing: 'normal',
        }}
      >
        {sourceMar?null:<ReportPage page={page} font={report.font} sourceDowntime563={isDowntime563(patient.chart)}/>}
      </div>
      <div className="pb-row" style={{ padding: '2px 6px', borderTop: '1px solid #9a9a9a', flex: 'none', color: '#404040' }}>
        FILE: {file}
      </div>
    </ModalWindow>
  )
}
