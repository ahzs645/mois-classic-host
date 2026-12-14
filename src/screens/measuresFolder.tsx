import {sourceMoca247,refreshSourceMoca247} from '../data/cih-source-moca247'
import {useOpenWindow} from './areaWindowRegistry'
import {isMeasures70457124} from '../data/cih-measures-70457124-source'
import {sourceMeasureSynonymHit} from '../data/cih-measures-70457124-navigation'
import {cihCcmMeasureOutcomes} from '../data/cih-ccm-measure-source'
import {CihCcmRiskLookup} from './CihCcmRiskLookup'
import {commitNhvcOrder,nhvcResultsOutcomes,nhvcResultsSource} from '../data/cih-nhvc-results-source'
import {isCihCcmSource,CIH_CCM_MEASURE_CODES,CIH_CCM_VARIANTS,cihCcmOutcomes} from '../data/cih-ccm-source'
import {CihCcmVariantLookup} from './CihCcmVariantLookup'
import {sourceMeasureLinkSnapshot} from '../data/cih-source-measure-link'
import {cihMeasuresSourceSnapshot} from '../data/cih-measures-source'
import {useRecordSignature} from './ChartBasicsWindows'
import {useSignatureHistory} from '../data/chart-basics-state'
import {cihSourceMeasureOutcomes} from '../data/cih-source-measure-panels'
import {cihReportMove} from '../data/cih-report-move'
import {measureReportRecord,saveMovedMeasure,movedMeasureSnapshot,localMeasureRows,localMeasureRecord,localMeasureFieldPatch,saveLocalMeasureRecord} from '../data/cih-moved-measures'
import {documentAttachmentBinding,useCihDocumentAttachments} from '../data/cih-document-attachments'
import { useEffect, useMemo, useState, type KeyboardEvent, type ReactNode } from 'react'
import { useChartRecords, useNodeRecords } from '../data/chart-records'
import {
  FORM_WINDOW, MEASURE_FORMS, clearDraft, longDate, nextEntryId, patchDraft, resolveLabCode, saveRowForm,
  setDraftCode, startDraft, useMeasureEntry,
} from '../data/measureEntry'
import { inPanelOrder, panelFor } from '../data/charts/panels'
import { usePatient } from '../data/patient-context'
import { MOIS_TODAY } from '../data/patients'
import { DESKTOP_USER, useEncounterSession } from '../host/encounterArea'
import { useScreenReport } from '../host/screen-state'
import { cihMergedForms } from '../data/cihMergedForms'
import { PBButton, PBDropDownDataWindow, PBInput, pbSlug, type PBColumn, type PBCommand } from '../pb'
import { ABNORMAL_FLAGS, RESULT_STATUSES } from '../data/resultCodes'

/* ============================================================================
   The Patient Chart ▸ Measures folder's own behaviour, layered over the
   shared ClinicalReportView (which draws Imaging, Consults, Procedures and
   Paper Forms from the same window).

   Transcribed from art. 302837 (Patient Chart ▸ Measures):
   - "Flagged Items" (`c366c16b…`): a flagged result is highlighted yellow in
     four cells — Test Name, Value, Flag and Units — for any flag (H, HH, L,
     LL, A …), not the whole row and not only H.
   - the Taskbar: New Record opens a blank row at the top with Save / Undo
     lit; Graph plots every value of the selected code; Attachment adds a
     file to the selected result.
   - Action ▸ Filter Measures (Ctrl+F) cuts the list to the selected code.
   - the Report tab's Order # fills in once the result is linked to its order
     (Taskbar ▸ Link to Order, art. 303792).
   Rows filed this session (here, from a template, or from an encounter's
   Measurements tab) come from the frame's session copy (host/encounterArea).

   New Record (302837 "Dynamic Measures Calculators", `46bf7ec5…`): the blank
   row is editable — Code takes a code or quick code (Tab or Enter resolves
   it; F4 or the "…" right of it opens Lab Code Selection), Value takes the
   reading (F4, or the "…" in the unnamed column, opens the measure's form
   when it has one; a "-" there means it has none), and Save (F2) files it.
   A saved form turns the marker into `.*.` (`2f044971…`), which reopens it.
   The unsaved row lives in data/measureEntry.ts so the windows it opens can
   write to it.

   Patient Questionnaires (302837, v02.31.27): a PHQ-9 row sent to the
   patient through Create Message ▸ Send msg to patient shows the
   myhealthkey icon in the unnamed column and a highlighted `O` status
   (`9e6a95fb…`), and its Comments read "Sent to patient to complete on …"
   (`dd25de05…`).
   ========================================================================= */

const FLAGGED_CELLS = new Set(['test', 'value', 'flag', 'units'])
const flagged = (r: Record<string, string>) => !!r.flag && r.flag !== '-'

/** the myhealthkey mark: an orange heart with a key through it (`9e6a95fb…`) */
function MyHealthKeyIcon() {
  return (
    <svg width="14" height="13" viewBox="0 0 14 13" aria-label="myhealthkey" role="img" style={{ verticalAlign: 'middle' }}>
      <path d="M7 12 1.6 6.6A3.1 3.1 0 0 1 7 2.4a3.1 3.1 0 0 1 5.4 4.2Z" fill="none" stroke="#f08030" strokeWidth="1.4" />
      <path d="M3 11 8.6 5.4" stroke="#707070" strokeWidth="1.4" />
      <circle cx="9.4" cy="4.6" r="1.4" fill="none" stroke="#707070" strokeWidth="1.1" />
    </svg>
  )
}

/* the grid's "…" and ".*." are plain black text on the row, not links
   (2026-09-29 TRAINING captures c01, c06) */
const dotsButton = (command: string, onClick: () => void, label = '...') => (
  <PBButton bare command={command} onClick={(e) => { e.stopPropagation(); onClick() }}
    style={{ border: 0, background: 'transparent', padding: 0, font: 'inherit', color: 'inherit', lineHeight: 'inherit' }}>{label}</PBButton>
)

export function useMeasuresFolder(node: string, rows: Record<string, string>[], cur: number) {
  const active = node === 'measures'
  const mocaOpen=useOpenWindow();sourceMoca247.use()
  const localMeasureState=cihReportMove.use()
  const { session, update, open, activeEncounter } = useEncounterSession()
  const patient = usePatient()
  const chart = patient.chart
  nhvcResultsSource.use()
  useScreenReport(nhvcResultsOutcomes(chart,session.orderLinks))
  useScreenReport({...cihSourceMeasureOutcomes(chart,session.measureRows),...cihMeasuresSourceSnapshot(chart,session.measureRows)})
  const attachments = useCihDocumentAttachments()
  const entry = useMeasureEntry(chart)
  const records = useNodeRecords(active ? 'measures' : '')
  const panels = useChartRecords('panel')
  /* the measures a saved dynamic form hangs from (dform_header.id_object) */
  const formHeaders = useChartRecords('dform_header')
  const formFor = useMemo(() => new Map(formHeaders.filter((h) => h.str_object === 'tdt_measure').map((h) => [h.id_object ?? '', h.id_dform_window ?? ''])), [formHeaders])
  /* a `.*.` reopens only when its saved window is one this stage draws:
     a session row's own form, or the export's window 100 / 104 instance */
  const reopens = (r: Record<string, string>) => {
    const kind = MEASURE_FORMS[r.code ?? '']
    if (!kind) return false
    const window = formFor.get(r.id ?? '')
    return window === undefined || window === FORM_WINDOW[kind]
  }
  const draftRow = entry.draft
  const draft = !!draftRow
  /* Flag and Status are edited in the grid: a click on either cell of the
     current row drops its Code | Description list (captures c06, c07).
     INFERRED: the change stands for the session, like the folder's other
     in-grid edits. */
  const [localDrafts,setLocalDrafts]=useState<Record<string,import('../data/charts').MoisRecord>>({})
  const chartDrafts=Object.fromEntries(Object.values(localDrafts).filter(record=>record.id_chart===chart).map(record=>[String(record.id_measure),record]))
  const [cellEdits, setCellEdits] = useState<Record<string, { flag?: string; status?: string }>>({})
  const [editing, setEditing] = useState<{ id: string; col: string } | null>(null)
  const [ccmValuePicker,setCcmValuePicker]=useState(false)
  useScreenReport({...cihCcmOutcomes(chart),...cihCcmMeasureOutcomes(chart)})

  const all = useMemo((): Record<string, string>[] => {
    if (!active) return rows
    const withLinks = rows.map((r, i): Record<string, string> => {
      const id = records[i]?.id_measure ?? r.id ?? ''
      return {
        ...r,
        ...cellEdits[id],
        id,
        panel: records[i]?.id_panel ?? '',
        marker: formFor.has(id) ? '.*.' : MEASURE_FORMS[r.code ?? ''] || /CALCULATOR/.test(records[i]?.str_interface ?? '') ? '…' : '-',
        /* linked to an order this session: the Report tab's Order # */
        orderNumber: session.orderLinks[id] ?? r.orderNumber ?? '',
        encounter: session.measureLinks[id] ?? r.encounter ?? '',
      }
    })
    const filed:Record<string,string>[] = session.measureRows.filter(row=>!row.chart||row.chart===chart).map((r):Record<string,string> => ({ marker: '-', ...r }))
    const blank: Record<string, string>[] = draftRow ? [{
      collected: draftRow.collected ?? MOIS_TODAY, by: draftRow.by ?? DESKTOP_USER, code: draftRow.code, test: draftRow.test, value: draftRow.value,
      flag: draftRow.flag, units: draftRow.units, status: '', clip: '-', id: 'new', marker: draftRow.marker,
      reservedId:draftRow.reservedId??'',facility:draftRow.facility??'',facilityReference:draftRow.facilityReference??'',comments:draftRow.comments??'',report: draftRow.report, lower: draftRow.lower, upper: draftRow.upper, category: draftRow.category,
    }] : []
    /* a questionnaire sent to the patient: status O, highlighted, and the
       comment MOIS writes (302837 `9e6a95fb…`, `dd25de05…`) */
    const sent = (r: Record<string, string>): Record<string, string> => {
      const s = entry.sent[r.id ?? '']
      return s ? { ...r, status: 'O', sent: 'Y', comments: `Sent to patient to complete on ${longDate(s.date)}` } : r
    }
    const localRows=localMeasureRows(chart,chartDrafts).map((row):Record<string,string>=>({...row,orderNumber:session.orderLinks[row.id??'']??row.orderNumber??''}))
    const existing:Record<string,string>[]=[...filed,...withLinks].map((row):Record<string,string>=>({...row,...localRows.find(local=>local.id===row.id)}))
    const extras=localRows.filter(local=>!existing.some(row=>row.id===local.id))
    const list = [...blank,...extras,...existing].map(sent).map(row=>{const binding=documentAttachmentBinding(chart,measureReportRecord(chart,row),attachments,'measures');return binding.file?{...row,clip:String(binding.otherAttachments+1)}:row})
    return session.measureFilter ? list.filter((r) => isMeasures70457124(chart)?sourceMeasureSynonymHit(session.measureFilter!,r):r.code === session.measureFilter) : list
  }, [active, rows, records, session.orderLinks, session.measureLinks, session.measureRows, session.measureFilter, draftRow, entry.sent, formFor, cellEdits,attachments,chart,localMeasureState,localDrafts])

  const current = active ? all[cur] : undefined
  const signatureKey=`${chart}:measures:${current?.id??'new'}`
  const currentInterface=localMeasureRecord(chart,current?.id??'')?.str_interface??records.find(record=>record.id_measure===current?.id)?.str_interface
  const signed=useRecordSignature(signatureKey,currentInterface)
  const signatureHistory=useSignatureHistory(signatureKey)
  useScreenReport(active?{cihMeasureSigned:signed,cihMeasureSignatureHistoryCount:signatureHistory.length,...sourceMeasureLinkSnapshot(chart,current?.id??'')}:{})
  /* the folder's current row, for Graph Measures / Filter Measures and the
     Order Linking Service / Add Attachment it opens */
  const currentKey = current ? `${current.id}|${current.code}` : ''
  useEffect(() => {
    if (!active) return
    update((s) => ({
      ...s,
      measureSelected: current ?? null,
      attachTarget: current?.id && current.id !== 'new' ? `measure:${current.id}` : s.attachTarget,
    }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, currentKey])

  useScreenReport(active ? {
    cihMergedMeasureRetained:cihMergedForms.get().enabled&&cihMergedForms.get().chart===chart&&localMeasureRecord(chart,'cih-merged-preserved-measure')?.str_value==='TRAINING RETAINED VALUE',
    ...movedMeasureSnapshot(),
    draft:draft||Object.keys(chartDrafts).length>0,
    cihMeasureSaved: session.measureRows.length > 0,
    cihNonNhMeasureFiled: session.measureRows.some(row =>
      row.chart === chart && row.code === 'TRAIN-CT-NON-NH' && !!row.test && row.status === 'F'),
    cihFirstFaxMeasureFiled: session.measureRows.some(row =>
      row.chart === chart && row.code === 'TRAIN-RCD-A' && !!row.test && !!row.value && row.status === 'F'),
    cihVatProvidedSaved: session.measureRows.some(r=>r.code==='NH0023'&&r.collected==='2026.07.14'&&r.by==='TRAINING CLINICIAN'&&r.value==='10'),
    cihTitreSaved: session.measureRows.some(r => r.code === '238' && r.collected === '2026.07.14' && r.by === 'TRAINING CLINICIAN' && r.encounter === '531588' && r.value === 'TRAINING RESULT' && r.flag === 'A'),
    cihSuicideProvidedRiskSaved:session.measureRows.some(row=>row.code==='42762'&&row.collected==='2026.07.14'&&row.by==='TRAINING CLINICIAN'&&row.encounter==='531588'&&row.value==='HIGH'),
    draftCode: draftRow?.code ?? '',
    draftForm: draftRow?.marker === '.*.',
    questionnairesSent: Object.keys(entry.sent).length,
    linked: Object.keys(session.measureLinks).length,
    orderLinked: Object.keys(session.orderLinks).length,
    measureFilter: session.measureFilter !== null,
    rows: all.length,
  } : {})

  /* the Panel tab: every result that came in the selected one's panel, and
     their count in the caption — `Panel (5)` over five rows (302837
     `91cd8d02…`), so a result that stands alone reads Panel (0) */
  /* listed in the panel's own order, its results' num_set_id (OBX-1) */
  const panelRows = current?.panel ? inPanelOrder(all.filter((r) => r.panel === current.panel)) : []
  const panelRecord = panelFor(panels, current?.panel)

  /* Save (F2): the New Record row becomes a record of the folder */
  const fileDraft = () => {
    commitNhvcOrder(chart,session.orderLinks)
    const d = draftRow
    if (!d) {for(const record of Object.values(chartDrafts))saveLocalMeasureRecord(chart,record);setLocalDrafts({});return}
    if (d.code && d.test) {
      const id = d.reservedId ?? nextEntryId(chart)
      const filedRow={id,chart, encounter: activeEncounter ?? '', collected:d.collected??MOIS_TODAY,by:d.by??DESKTOP_USER,code:d.code,test:d.test,value:d.value,flag:d.flag||'-',units:d.units,status:'F',clip:'-',marker:d.marker,report:d.report,lower:d.lower,upper:d.upper,category:d.category,facility:d.facility??'',facilityReference:d.facilityReference??'',comments:d.comments??''}
      saveMovedMeasure(chart,filedRow,(patient.last+', '+patient.first).toUpperCase(),patient.age??'')
      update((s) => ({
        ...s,
        measureRows: [{
          id,chart, encounter: activeEncounter ?? '', collected: d.collected ?? MOIS_TODAY, by: d.by ?? DESKTOP_USER, code: d.code, test: d.test, value: d.value,
          flag: d.flag || '-', units: d.units, status: 'F', clip: '-', marker: d.marker, report: d.report,
          lower: d.lower, upper: d.upper, category: d.category,facility:d.facility??'',facilityReference:d.facilityReference??'',comments:d.comments??'',
        }, ...s.measureRows],
      }))
      if (d.marker === '.*.') saveRowForm(chart, id, { phq9: d.phq9, modified: d.formModified })
    }
    clearDraft(chart)
  }

  const commands = (base: PBCommand[]): PBCommand[] => {
    if (!active) return base
    return base.map((c) => {
      if (!c) return c
      switch (c.label) {
        case 'Refresh': return isMeasures70457124(chart)?{...c,onClick:()=>{const changed=refreshSourceMoca247(chart);if(changed.length)update(state=>({...state,measureRows:state.measureRows.map(row=>{const record=changed.find(value=>value.id_measure===row.id);return record?{...row,value:record.str_value??'',report:record.str_report??'',marker:'.*.'}:row})}));c.onClick?.()}}:c
        case 'New Record': return { ...c, onClick: () => { if (!draftRow) startDraft(chart) } }
        case 'Delete Record': return current?.id === 'new' ? { ...c, onClick: () => clearDraft(chart) } : c
        /* Save and Undo stay lit with nothing to file, as every Measurements
           capture paints them (MOIS DEV evidence/MATRIX-R0480-collected,
           MATRIX-R0490-test-name; DIS in data/reportScreens.tsx); pressed
           then, they do nothing */
        case 'Save': return { ...c, onClick: fileDraft }
        case 'Undo': return { ...c, onClick: () => {clearDraft(chart);setLocalDrafts({})} }
        case 'Graph': return { ...c, onClick: () => { if (current?.code) open('measurement-graph', { code: current.code }) } }
        case 'Attachment': return { ...c, onClick: () => { open('add-attachment') } }
        default: return c
      }
    })
  }

  /* the New Record row's cells: Code resolves a code or quick code on Tab /
     Enter / leaving it, F4 in Code or Value opens its prompt */
  const resolveCode = (typed: string) => {const source=isCihCcmSource(chart)?CIH_CCM_MEASURE_CODES.find(code=>code.code===typed||code.quick===typed.toUpperCase()):undefined;setDraftCode(chart,source?{code:source.code,klass:source.category,quick:source.quick,test:source.name}:resolveLabCode(typed),typed);if(source)patchDraft(chart,{marker:'…'})}
  const openForm = () => { if(isCihCcmSource(chart)&&['84762','X0076'].includes(draftRow?.code??''))setCcmValuePicker(true);else if (draftRow && MEASURE_FORMS[draftRow.code]) open('measure-dynamic-form', {}) }
  const draftCell = (key: string): ReactNode => {
    if (!draftRow) return null
    switch (key) {
      case 'collected': return <PBInput w="100%" value={draftRow.collected ?? MOIS_TODAY} data-tutorial-id="host.mois.field.measure-new-collected" onChange={e => patchDraft(chart, { collected: e.target.value })} />
      case 'by': return <PBInput w="100%" value={draftRow.by ?? DESKTOP_USER} data-tutorial-id="host.mois.field.measure-new-by" onChange={e => patchDraft(chart, { by: e.target.value })} />
      case 'flag': return <PBDropDownDataWindow w="100%" columns={[{key:'code',header:'Code',width:44},{key:'description',header:'Description'}]} rows={ABNORMAL_FLAGS} value={draftRow.flag} display="code" tutorialId="host.mois.field.measure-new-flag" onSelect={r => patchDraft(chart, { flag: r.code })} />
      case 'code': return (
        <PBInput
          w="100%"
          value={draftRow.code}
          data-tutorial-id="host.mois.field.measure-new-code"
          onChange={(e) => patchDraft(chart, { code: e.target.value })}
          onBlur={(e) => resolveCode(e.target.value)}
          onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter' || e.key === 'Tab') resolveCode(e.currentTarget.value)
            if (e.key === 'F4') { e.preventDefault(); open('lab-code-selection', {}) }
          }}
        />
      )
      case 'd': return dotsButton('measure-code-lookup', () => open('lab-code-selection', {}))
      case 'value': return (
        <PBInput
          w="100%"
          align="center"
          value={draftRow.value}
          data-tutorial-id="host.mois.field.measure-new-value"
          onChange={(e) => {const value=isCihCcmSource(chart)&&draftRow.code==='84762'?CIH_CCM_VARIANTS.find(row=>row.quick===e.target.value.toUpperCase())?.value??e.target.value:e.target.value;patchDraft(chart, { value })}}
          onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => { if (e.key === 'F4') { e.preventDefault(); openForm() } }}
        />
      )
      case 'marker': return draftRow.marker === '-' ? '-' : dotsButton('measure-value-form', openForm, draftRow.marker)
      default: return undefined
    }
  }

  /* a row with no flag leaves the Flag cell empty, not "-" (c01, c06) */
  const shown = (r: Record<string, string>, key: string) => (key === 'flag' && r.flag === '-' ? '' : r[key])
  const flagCell = (r: Record<string, string>, key: string): ReactNode => (flagged(r)
    ? <span className="pb-dw__flagcell" style={{ display: 'block', margin: '0 -3px', padding: '0 3px', background: 'var(--pb-dw-flag, #ffff66)' }}>{shown(r, key)}</span>
    : shown(r, key))
  /* the current filed row's Flag or Status cell: painted text until clicked,
     then its drop-down, open */
  const codeCell = (r: Record<string, string>, col: 'flag' | 'status', painted: ReactNode): ReactNode => {
    const id = r.id ?? ''
    const isCurrent = !!id && id !== 'new' && current?.id === id
    if (!signed&&isCurrent && editing?.id === id && editing.col === col) {
      return (
        <span className="pb-dw__cellddw" style={{ display: 'block' }}>
          <PBDropDownDataWindow
            autoOpen
            wrap={col === 'status'}
            w="100%"
            listW={col === 'status' ? 300 : 330}
            columns={[{ key: 'code', header: 'Code', width: col === 'status' ? 38 : 44 }, { key: 'description', header: 'Description' }]}
            rows={col === 'status' ? RESULT_STATUSES : ABNORMAL_FLAGS}
            value={r[col] === '-' ? '' : r[col]}
            display="code"
            tutorialId={`host.mois.field.measure-${col}-${pbSlug(id)}`}
            onSelect={(c) => { setCellEdits((e) => ({ ...e, [id]: { ...e[id], [col]: c.code } })); setEditing(null) }}
          />
        </span>
      )
    }
    return (
      /* on click, once the press is over: opened on the press, the same
         click's release would land on the list's own ▾ and shut it */
      <span style={{ display: 'block', minHeight: 14 }} onClick={() => { if (isCurrent&&!signed) setEditing({ id, col }) }}>
        {painted}
      </span>
    )
  }

  const cellFor = (key: string) => (r: Record<string, string>): ReactNode => {
    if (r.id === 'new') {
      const own = draftCell(key)
      if (own !== undefined) return own
    }
    /* every row's Code "…" opens the Master Lab Code List, on that row's
       code (2026-09-29 TRAINING capture, chart 3924) */
    if (key === 'd') return dotsButton(`measure-code-lookup-${pbSlug(r.id || r.code || '')}`, () => open('lab-code-selection', { code: r.code ?? '' }))
    if (key === 'marker') {
      if(isMeasures70457124(chart)&&r.code==='890'&&r.id)return dotsButton('source-moca-value-form-'+r.id,()=>{if(!localMeasureRecord(chart,r.id!))saveLocalMeasureRecord(chart,measureReportRecord(chart,r));mocaOpen('cih-source-moca247',{measure:r.id!})},sourceMoca247.get()[r.id]?'.*.':'…')
      if (r.sent === 'Y') return <MyHealthKeyIcon />
      /* `.*.` reopens the saved form; `…` on a saved row offers nothing new */
      if (r.marker === '.*.' && reopens(r)) {
        return dotsButton(`measure-form-${r.id || r.code}`, () => open('measure-dynamic-form', { rowId: r.id ?? '', code: r.code }), '.*.')
      }
      return r.marker
    }
    if (key === 'status' && r.sent === 'Y') {
      return <span data-tutorial-id={`host.mois.field.measure-status-${r.id}`} style={{ display: 'block', margin: '0 -3px', padding: '0 3px', background: '#ccf5ff' }}>{r.status}</span>
    }
    if (key === 'flag') return codeCell(r, 'flag', flagCell(r, key))
    if (key === 'status') return codeCell(r, 'status', r.status)
    if (FLAGGED_CELLS.has(key)) return flagCell(r, key)
    return r[key]
  }

  const OWN_CELLS = new Set([...FLAGGED_CELLS, 'code', 'd', 'marker', 'status', 'collected', 'by'])
  const columns = (base: PBColumn<Record<string, string>>[]): PBColumn<Record<string, string>>[] => {
    if (!active) return base
    return base.map((col) => (OWN_CELLS.has(col.key) ? { ...col, render: cellFor(col.key) } : col))
  }

  return {
    active,
    filtering:!!session.measureFilter,
    sourceValuePicker:active&&ccmValuePicker&&isCihCcmSource(chart)?draftRow?.code==='84762'?<CihCcmVariantLookup onSelect={value=>patchDraft(chart,{value})} onClose={()=>setCcmValuePicker(false)}/>:draftRow?.code==='X0076'?<CihCcmRiskLookup onSelect={value=>patchDraft(chart,{value})} onClose={()=>setCcmValuePicker(false)}/>:null:null,
    record: current ? (chartDrafts[current.id??'']??localMeasureRecord(chart,current.id??'')??records.find(record=>record.id_measure===current.id)??measureReportRecord(chart,current)) : undefined,
    reportChange: draftRow&&current?.id==='new' ? (key:string,value:string)=>{const names:Record<string,string>={test:'test',by:'by',collected:'collected',facility:'facility',facilityReference:'facilityReference',report:'report',comments:'comments'};if(names[key])patchDraft(chart,{[names[key]]:value})} : current&&!signed&&localMeasureRecord(chart,current.id??'') ? (key:string,value:string)=>{const id=current.id??'',record=chartDrafts[id]??localMeasureRecord(chart,id);if(record)setLocalDrafts(all=>({...all,[chart+':'+id]:{...record,...localMeasureFieldPatch(key,value)}}))} : undefined,
    rows: all,
    commands,
    columns,
    rowTutorialId: active ? (r: Record<string, string>) => `host.mois.row.measure-${r.id || r.code}` : undefined,
    panel: {
      caption: `Panel (${panelRows.length})`,
      name: panelRecord?.name ?? (isMeasures70457124(chart)?current?.cih_source_panel??'':''),
      orderedBy: panelRecord?.orderedBy ?? (isMeasures70457124(chart)?current?.by??'':''),
      rows: panelRows,
      /* the whole tdt_panel record (charts/panels.ts) */
      record: panelRecord,
    },
  }
}
