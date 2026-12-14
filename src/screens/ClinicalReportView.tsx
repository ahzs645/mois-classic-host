import {phaseI175ChartReviewDraftOutcomes} from '../data/cih-phasei175-chart-review'
import {paper2023Readonly,isPaperRecovery2023} from '../data/cih-paper-recovery2023-source'
import {PAPER2023_ORIGINAL} from '../data/cih-paper-recovery2023-contract'
import {isCurrentPreviousAefi,currentPreviousAefi} from '../data/cih-current-aefi-previous-documentary'
import{isDental280,dental280}from'../data/cih-dental280-reaction'
import {currentAefiReturn,isCurrentAefiReturn,projectCurrentAefiReturn,inspectCurrentAefiReturn} from '../data/cih-current-aefi-return'
import {isSource770,source770,projectSource770,reviewSource770} from '../data/cih-source770'
import {phaseI175ViolencePreference} from '../data/cih-phasei175-preferences'
import {isTbCurrentConsentPaper} from '../data/cih-tb-current-consent-paper'
import {isHarbourFax} from '../data/cih-harbour-fax-source'
import {HARBOUR_FAX_DOC} from '../data/cih-harbour-fax-contract'
import {isHarbourRoi} from '../data/cih-harbour-roi-source'
import {HARBOUR_ROI_RECORD} from '../data/cih-harbour-roi-contract'
import {isPanel268} from '../data/cih-historical-panel268'
import {useHistoricalPanel268} from './useHistoricalPanel268'
import {isPath251Papers} from '../data/cih-programme251-path-paper-source'
import {root40ConditionPapers,root40ConditionParent,root40ConditionPaperOutcomes} from '../data/cih-root40-condition-papers'
import {CihRoot40ConditionPapers} from './CihRoot40ConditionPapers'
import {nhvcViolencePreference} from '../data/cih-nhvc-violence-draft'
import {isMeasures70457124} from '../data/cih-measures-70457124-source'
import {sourceMeasureNavigation,sourceMeasureConcepts} from '../data/cih-measures-70457124-navigation'
import {CihSourceMeasureTrend247} from './CihSourceMeasureNavigation247'
import {isMhaLeaveSource,mhaLeaveSourceOutcomes} from '../data/cih-mha-leave-source'
import {scp2017ReportProfile} from '../data/cih-scp2017-records'
import {tbRecommendationEnabled} from '../data/cih-tb-recommendation-followups'
import {CihTbRecommendationsConsults} from './CihTbRecommendationWindows'
import {isCihMhsu2017} from '../data/cih-mhsu-2017-source'
import {aefiReturnOutcomes} from '../data/cih-aefi-recommendation-return'
import {useScreenReport} from '../host/screen-state'
import {isClericalSource,CLERICAL_REVIEW,clericalOutcomes} from '../data/cih-clerical-phase-two'
import {CihHistoricalConsultsView} from './CihHistoricalReferralWindows'
import {cihMultiReportPriorAck,CIH_MULTI_ACK} from '../data/cih-multi-report-source'
import {AddAttachmentDialog} from './AddAttachmentDialog'
import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { useNodeRecords } from '../data/chart-records'
import { bindReportField, stamp } from '../data/charts/detail'
import type { MoisRecord } from '../data/charts'
import { rowsFromExport } from '../data/charts/to-rows'
import { ChartHeaderIdentity, usePatient } from '../data/patient-context'
import type { PaintedField, ReportField, ReportScreen } from '../data/reportScreens'
import {
  PBBand, PBButton, PBCheckbox, PBCommandRow, PBDataWindow, PBDropDownDataWindow, PBDropField, PBInput, PBLookup,
  PBSelect, PBTabs, PBTextArea, PBViewHeader, type PBColumn, type PBCommand,
  pbSlug,
} from '../pb'
import { PreferencesDetail } from './PreferencesDetail'
import { PREFERENCE_SEARCH_FIELDS, preferenceCommands, usePreferenceFolder } from './PreferenceWindows'
import { useCihReactionRiskEdits } from './CihReactionRiskEdits'
import { CarePlanNoteFolder } from './CarePlanNoteFolder'
import { useNoKnown } from './NoKnown'
import { SearchForBand, searchFieldsFor, useFolderSearch } from './SearchForBand'
import { ChartIdentityStrip } from './patientKit'
import { PreferenceEncounterDialog } from './PreferenceEncounterDialog'
import { MeasurePanelPane, MeasureReportPane } from './MeasureReportPane'
import { useMeasuresFolder } from './measuresFolder'
import {isPhaseI175Aefi,phaseI175AefiMessageArgs} from '../data/cih-phasei175-aefi'
import {isPhaseI175Reactions} from '../data/cih-phasei175-reactions'
import {MOIS_TODAY} from '../data/patients'
import { SignatureLink, recordKeyOf, useReportRecordEdits } from './reportRecordEdits'
import { RECORD_FOLDERS, useReportRecords } from './reportRecords'
import { useFolderReviews } from '../data/folder-reviews'
import { AdverseEventTab, ALLERGY_WINDOWS, AllergyFolderWindows, ReactionRiskTab } from './AllergyWindows'
import { ADVERSE_WINDOWS, LinkedEventsPane, NoKnownMark } from './AdverseEventWindows'
import { useScreenWindow, useSessionState } from '../host/screen-windows'
import { useOpenWindow } from './areaWindowRegistry'
import { useRecordOptionList } from './RecordOptionList'
import { PaperFormsView } from './PaperFormsView'
import { useDocumentsDistribution } from './documentsDistribution'
import { reviewKeyOf } from './RecordOptionWindows'
import { useWorkspaceStore } from '../data/workspaceStore'
import { CURRENT_USER } from '../data/tasks'


/* One component for Imaging Reports, Consult Reports, Procedure and Paper
   Forms — they are the same PowerBuilder window with a different binding. */

function Field({ f }: { f: ReportField }) {
  if (f.kind === 'gap') return <><span /><span /></>
  const label = (
    <span className="pb-form__label pb-form__label--right" style={{ lineHeight: '19px', whiteSpace: 'pre-line' }}>
      {f.label}
    </span>
  )
  switch (f.kind) {
    case 'lookup':
      return <>{label}<PBLookup w={f.w ?? '100%'} defaultValue={f.value} /></>
    case 'area':
      return <>{label}<PBTextArea rows={f.rows ?? 4} w={f.w ?? '100%'} defaultValue={f.value} style={freeText(f.label)} /></>
    case 'check':
      return <>{label}<PBCheckbox checked={f.value === 'Y'} /></>
    case 'range':
      return (
        <>{label}
          <div className="pb-row">
            <PBInput w={92} style={{ background: 'var(--pb-dw-flag)' }} />
            <span>to</span>
            <PBInput w={92} style={{ background: 'var(--pb-dw-flag)' }} />
            <span style={{ marginLeft: 10 }}>Status:</span>
            <PBInput w={44} align="center" defaultValue="" />
          </div>
        </>
      )
    case 'date':
      return (
        <>{label}
          <div className="pb-row">
            <PBInput w={f.w ?? 92} align="center" defaultValue={f.value} />
            {f.time && <PBInput w={38} align="center" defaultValue=":" />}
          </div>
        </>
      )
    default:
      return <>{label}<PBInput w={f.w ?? '100%'} defaultValue={f.value} /></>
  }
}

/* MOIS types a free-text Report: or Comment: body in Courier New — "Bug
   testing 101" in Consults' Report (evidence/MATRIX-R0579-reason), "Saw last
   year." in Intervention's Comment (MATRIX-R0634-date), 7px a character. */
const FREE_TEXT: CSSProperties = { fontFamily: '"Courier New", Courier, monospace', fontSize: 12 }
const freeText = (label: string): CSSProperties | undefined => (/^(Report|Comments?):/.test(label) ? FREE_TEXT : undefined)

/** a painted tick box, ticked from the record and the learner's to change */
function PaintedCheck({ checked, caption, style }: { checked: boolean; caption?: string; style: CSSProperties }) {
  const [on, setOn] = useState(checked)
  return <span style={{ ...style, display: 'flex', alignItems: 'center' }}><PBCheckbox label={caption} checked={on} onChange={setOn} /></span>
}

/** Captured painted DDDWs keep a choice on this record for this
    training session. They never modify the imported export or a MOIS site. */
const paintedDraftKeys = new WeakMap<object, string>()
let paintedDraftSequence = 0
function paintedChoiceKey(chart: string, node: string, record: MoisRecord | undefined, row: object | undefined) {
  if (record || !row) return recordKeyOf(chart, node, record)
  // New rows have no clinical record id. Their backing row objects stay
  // stable through insertion/deletion; an index would move with the list.
  let local = paintedDraftKeys.get(row)
  if (!local) { local = `painted-draft-${++paintedDraftSequence}`; paintedDraftKeys.set(row, local) }
  return `${chart}:${node}:${local}`
}
function PaintedChoice({ field, choiceKey, node, value, style, onCommit }: { field: PaintedField; choiceKey: string; node: string; value: string; style: CSSProperties; onCommit?:(value:string)=>void }) {
  const choice = field.choices!
  const name = pbSlug(field.label.replace(/:$/, ''))
  const [selected, setSelected] = useSessionState<string | null>(`painted-choice:${choiceKey}:${name}`, null)
  return <span style={style}><PBDropDownDataWindow
    w="100%" listW={365} disabled={field.disabled}
    value={onCommit?value:selected ?? value}
    tutorialId={`host.mois.field.${node}-${name}`}
    columns={choice.singleColumn ? [{ key: 'value', header: choice.heading }] : [{ key: 'value', header: choice.heading, width: 124 }, { key: 'description', header: 'Description' }]}
    rows={choice.values.map((item, i) => ({ value: item, description: choice.descriptions?.[i] ?? '' }))}
    onSelect={(row) => {if(onCommit)onCommit(row.value);else setSelected(row.value)}}
  /></span>
}

/* A detail page painted field by field (reportScreens' PaintedField): each
   caption and box at the x / y / width the capture measures, 16px boxes on
   the window face. */
function PaintedForm({ fields, record, choiceKey, node, onSearch, onChange, onChoiceChange, choiceFields, tab }: { fields: PaintedField[]; record?: MoisRecord; choiceKey: string; node: string; onSearch: (preset: string) => void; onChange?: (label: string, value: string, index?: number, tab?: string) => void; tab?: string;onChoiceChange?:(label:string,value:string)=>void;choiceFields?:string[] }) {
  const phaseI175PaintedChart=usePatient().chart
  const at = (f: PaintedField): CSSProperties => ({ position: 'absolute', left: f.x, top: f.y, width: f.w, height: f.h ?? 16 })
  return (
    <div className="pb-painted" style={{ position: 'relative', flex: '1 1 auto', minHeight: 0, minWidth: 0 }}>
      {fields.map((f, i) => {
        const bound = f.kind === 'time' || f.kind === 'dots' ? f.value ?? '' : bindReportField({ label: f.label, kind: f.kind === 'date' ? 'date' : f.kind === 'check' ? 'check' : 'text' }, record)
        /* a fixed caption the capture prints inside the box (Reaction Risks'
           "Agent Category:" selector) wins over the record */
        const persisted = node === 'consults' && f.label === 'Date:' ? record?.[tab === 'Detail' ? i === 4 ? 'dtm_transcribed_date' : 'dtm_report_date' : i === 2 ? 'dtm_finish_date' : 'dtm_report_date'] : undefined
        const stored = persisted ?? (typeof bound === 'string' ? bound : ('value' in bound ? bound.value ?? '' : ''))
        const value = f.value !== undefined && f.kind !== 'time' ? f.value : stored
        const caption = f.cap === false ? null : (
          <span
            className="pb-form__label"
            style={{
              position: 'absolute', top: f.y, lineHeight: '16px', whiteSpace: 'pre-line',
              ...(f.cap && 'right' in f.cap ? { right: `calc(100% - ${f.cap.right}px)`, textAlign: 'right' } : { left: f.cap ? f.cap.left : 3 }),
            }}
          >
            {f.label}
          </span>
        )
        if (f.kind === 'rule') return <div key={`${f.label}:${i}`} style={{ position: 'absolute', left: f.x, top: f.y, right: 0, borderTop: '1px solid #a0a0a0' }} />
        /* a tick's `value` is its caption; the record decides the tick */
        const box = f.kind === 'check'
          ? <PaintedCheck checked={stored === 'Y' || stored === '1' || stored === '✓'} caption={f.value} style={at(f)} />
          : f.kind === 'combo'
          ? f.choices
            ? <PaintedChoice field={f} choiceKey={choiceKey} node={node} value={value} style={at(f)} onCommit={onChoiceChange&&choiceFields?.includes(f.label)?value=>onChoiceChange(f.label,value):undefined} />
            : <span style={at(f)}><PBDropField w="100%" defaultValue={value} disabled={f.disabled} /></span>
          : f.kind === 'lookup'
          ? <span style={at(f)}><PBLookup w="100%" defaultValue={value} fieldId={onChange ? `host.mois.field.${node}-${pbSlug(f.label)}-${i}` : undefined} onChange={onChange ? value => onChange(f.label, value, i, tab) : undefined} disabled={f.disabled} name={f.search ? `${f.search}-search` : undefined} onDots={f.search ? () => onSearch(f.search!) : undefined} /></span>
          : f.kind === 'area'
            ? <PBTextArea w={f.w} defaultValue={value} data-tutorial-id={onChange ? `host.mois.field.${node}-${pbSlug(f.label)}-${i}` : undefined} onChange={onChange ? event => onChange(f.label, event.target.value, i, tab) : undefined} style={{ ...at(f), resize: 'none', ...freeText(f.label) }} />
            : f.kind === 'dots'
              ? <PBButton bare className="pb-inputgroup__btn pb-inputgroup__btn--dots" style={{ ...at(f), height: 16 }}>…</PBButton>
              : <PBInput w={f.w} align={f.kind === 'date' || f.kind === 'time' ? 'center' : undefined} defaultValue={value} onKeyDown={isPhaseI175Reactions(phaseI175PaintedChart)&&node==='reaction'&&f.label==='Stop Date:'?event=>{if(event.ctrlKey&&event.key.toLowerCase()==='t'){event.preventDefault();event.currentTarget.value=MOIS_TODAY;onChange?.(f.label,MOIS_TODAY,i,tab)}}:undefined} data-tutorial-id={onChange ? `host.mois.field.${node}-${pbSlug(f.label)}-${i}` : undefined} onChange={onChange ? event => onChange(f.label, event.target.value, i, tab) : undefined} disabled={f.disabled} style={at(f)} />
        return <Fragment key={`${f.label}:${i}`}>{caption}{box}</Fragment>
      })}
    </div>
  )
}

/** cihSession: a CIH lesson fixture, whose Documents and Consults folders keep their source record workflow (screens/reportRecordEdits.tsx) */
type ReportViewProps = { screen: ReportScreen; node?: string; initialRecordId?: string; cihSession?: boolean }

/** "JALIL, AHMAD" → "AJ" */
const initialsOf = (name: string) => name.split(',').map((p) => p.trim()).reverse().filter(Boolean).map((p) => p[0]).join('')

/** a footer line: 20px under a hairline, text 3px in (captures c12, c16) */
/* white-space: pre keeps the two spaces MOIS prints between a stamp's date,
   time and user (data/charts/detail.ts stamp(), goal-saved.png) */
const FOOT_ROW: CSSProperties = { height: 20, padding: '0 5px 0 3px', gap: 0, flex: 'none', borderTop: '1px solid #d9d9d9', whiteSpace: 'pre' }
/** the rail's captions are plain weight on the face (captures c01, c12, c16) */
const RAIL_CAPTION: CSSProperties = { fontWeight: 400, background: 'var(--pb-face)' }
/** greyed, over a linked document (evidence/MATRIX-R0792-date, sampled #868686) */
const RAIL_CAPTION_OFF: CSSProperties = { ...RAIL_CAPTION, color: '#868686' }

/* Paper Forms has its own window since the v02.31.23 captures (no Code
   caption, full-width Comment, File Name, the MOIS Viewer on double-click):
   screens/PaperFormsView.tsx. A different component per node, so switching
   folders remounts rather than changing the hooks this one calls. */
export function ClinicalReportView(props: ReportViewProps) {
  const historicalPatient=usePatient()
  if(props.node==='consults'&&tbRecommendationEnabled(historicalPatient.chart))return <CihTbRecommendationsConsults/>
  if(props.node==='consults'&&historicalPatient.chart==='900149')return <CihHistoricalConsultsView/>
  if (props.node === 'barriers' || props.node === 'resources') {
    /* Barriers to Care / Patient Resources: entered in the grid, Note on
       Detail (screens/CarePlanNoteFolder.tsx, art. 303512 / 303513) */
    return <CarePlanNoteFolder key={props.node} screen={props.screen} node={props.node} />
  }
  return props.node === 'paper' ? <PaperFormsView screen={props.screen} node="paper" /> : <ReportView key={props.node} {...props} />
}

function ReportView({ screen: layout, node = '', initialRecordId, cihSession = false }: ReportViewProps) {
  useScreenReport(aefiReturnOutcomes())
  const nodeRecords = useNodeRecords(node)
  /* Preferences: this session's (New Preference, Quick Entry) first, saved
     edits and deletions applied, sortable (PreferenceWindows.tsx); a newly
     filed one becomes the current row */
  const prefs = usePreferenceFolder(node === 'prefs', nodeRecords, () => setCur(0))
  const records: MoisRecord[] = prefs.records
  const encounters = useNodeRecords('encounters')
  // Preference edits stay pending here until Save files them (data/carePlanRecords.ts), never export writes.
  const [drafts, setDrafts] = useState<Record<string, MoisRecord>>({})
  const [encounterOpen, setEncounterOpen] = useState(false)
  const [sourcePreferenceAttachment,setSourcePreferenceAttachment]=useState(false)
  /* "… have not been reviewed for this patient" stands until a review is
     filed; then the title carries its date and a Last Reviewed line takes the
     banner's place (303791 `7d42bca7…png`, data/folder-reviews.ts) */
  const [nodeReviews] = useFolderReviews(node)
  const reviewed = layout.banner ? nodeReviews[0] : undefined
  const historicalChart=usePatient().chart
  const screen = { ...layout,...(node==='measures'&&isPanel268(historicalChart)?{filters:undefined,viewSelect:['Panel View','List View']}:{}), banner: reviewed ? undefined : layout.banner, title: reviewed ? `${layout.title} - (${reviewed.date})` : layout.title }

  const patient = usePatient()
  useScreenReport(node==='prefs'&&isMhaLeaveSource(patient.chart)?mhaLeaveSourceOutcomes(patient.chart):{})
  const { open: openScreenWindow } = useScreenWindow()
  /* a "…" that searches codes opens the Universal Search Window on the
     field's preset (CodeLookupDialogs' `preset`, captures c11 / c13) */
  const openArea = useOpenWindow()
  const searchCodes = (preset: string) => openArea('universal-search-window', { preset })
  const [tab, setTab] = useState(screen.tabs?.[0] ?? '')
  const [cur, setCur] = useState(() => initialRecordId && node === 'prefs' ? Math.max(0, records.findIndex(r => r.id_chart_preference === initialRecordId)) : 0)
  /* Measures' own taskbar, flag painting, filter and Panel tab (measuresFolder.tsx) */
  const sourceTbCondition=node==='conditions'&&patient.chart==='900238'&&!!root40ConditionPapers.get().kind
  const measures = useMeasuresFolder(node, sourceTbCondition?rowsFromExport('conditions',records).map((row,index)=>({...row,source2016Icd9:records[index]?.str_icd??''})):screen.rows, cur)
  /* New Record / Delete Record on the other report folders (reportRecordEdits.tsx) */
  /* New Record / Delete Record / Save / Undo, with Reaction Risks' New
     Reaction Risk window, on the allergy, adverse-event, condition and
     intervention folders (reportRecords.tsx). Where it is active it owns the
     rows, and the generic handler below passes straight through. */
  const own = useReportRecords({
    node: RECORD_FOLDERS.has(node) && !scp2017ReportProfile(patient.chart,node) && !(node==='interventions'&&isCihMhsu2017(patient.chart)) ? node : '', rows: measures.rows, records, columns: layout.columns, cur, setCur,
    newWindow: node === 'reaction' || node === 'allergy' ? ALLERGY_WINDOWS.newRisk : node === 'events' ? ADVERSE_WINDOWS.newEvent : undefined,
  })
  const edits = useReportRecordEdits(own.active ? 'measures' : node, measures.rows, records, cur, setCur, cihSession)
  const tabs = measures.active ? screen.tabs?.map((t) => (t.startsWith('Panel (') ? measures.panel.caption : t)) : screen.tabs
  const activeTab = measures.active && tab.startsWith('Panel (') ? measures.panel.caption : tab
  const preferenceGrid = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (node !== 'prefs') return
    preferenceGrid.current?.querySelectorAll('tbody tr')[cur]?.scrollIntoView?.({ block: 'nearest' })
  }, [cur, node, records.length])
  const sourceRecord = node==='prefs' ? records[cur] : own.active ? own.recordAt(cur) : measures.active ? measures.record : edits.records[cur]
  const recordId = sourceRecord?.id_chart_preference ?? ''
  // Read the selected preference's actual attachment log. Only expose training
  // paper matches, never names from other records or the file picker.
  const [papers] = useSessionState<{ file?: string }[]>(
    `attachment-log:${patient.chart}:preference:${recordId}`, [],
  )
  useScreenReport(node === 'prefs' && recordId ? {
    preferenceRiskPaperLinked: papers.some(row => row.file === 'RISK-SUPPORT-TRAINING.pdf'),
    preferenceRoiPaperLinked: papers.some(row => row.file === 'ROI-SUPPORT-TRAINING.pdf'),
    preferenceForm6Linked: papers.some(row => row.file === 'MHA-FORM6-PROVIDED-TRAINING.pdf'),
  } : {})
  const rawRecord = node === 'prefs' && sourceRecord ? { ...sourceRecord, ...drafts[recordId] } : sourceRecord
  const reactionEdits = useCihReactionRiskEdits(node, rawRecord)
  const record = projectCurrentAefiReturn(patient.chart,node,tab,projectSource770(patient.chart,node,tab,reactionEdits.record))
  useScreenReport(phaseI175ChartReviewDraftOutcomes(patient.chart,node,record,drafts))
  useScreenReport(node==='documents'&&isPaperRecovery2023(patient.chart)?{paper2023OriginalSelected:record?.id_document===PAPER2023_ORIGINAL}:{})
  useEffect(()=>inspectCurrentAefiReturn(patient.chart,node,tab,rawRecord?.id_adverse_event??''),[patient.chart,node,tab,rawRecord?.id_adverse_event])
  useEffect(()=>reviewSource770(patient.chart,node,tab,rawRecord?.id_adverse_event??''),[patient.chart,node,tab,rawRecord?.id_adverse_event])
  root40ConditionPapers.use();const [sourceConditionAttachment,setSourceConditionAttachment]=useState(false);useScreenReport(root40ConditionPaperOutcomes(patient.chart))
  /* Documents: Distribute, the editable Document Type, the Distribution tab (documentsDistribution.tsx, 303445) */
  const docs = useDocumentsDistribution({ node, record, records: edits.records, cur })
  const changePreference = (field: string, value: string) => {
    if (recordId) setDrafts(previous => ({ ...previous, [recordId]: { ...previous[recordId], [field]: value } }))
  }
  const encounterId = record?.id_encounter && record.id_encounter !== '-1' && record.id_encounter !== '0' ? record.id_encounter : ''
  const form = screen.forms?.[tab] ?? screen

  /* Conditions' No Known and its ** NO KNOWN ** assertion (NoKnown.tsx, art. 303447) */
  const noKnown = useNoKnown(node === 'conditions' ? 'conditions' : '', own.rows.length)
  const base: PBCommand[] = screen.commands.map((c) => (c === null ? null : { label: c, disabled: screen.disabled?.includes(c) }))
  let commands: PBCommand[] = noKnown.commands(own.commands(edits.commands(measures.commands(node !== 'prefs' ? base
    /* Preferences: New Record opens New Preference; Delete / Save / Undo /
       Refresh and Quick Entry as PreferenceWindows.tsx describes */
    : preferenceCommands(base, prefs, {
      record,
      drafts,
      clearDrafts: () => setDrafts({}),
      undoDraft: () => setDrafts(({ [recordId]: _undone, ...rest }) => rest),
    })))))
  const historicalPanel268=useHistoricalPanel268(node,measures.rows,cur,setCur)
  commands = historicalPanel268.commands(reactionEdits.commands(commands))
  /* the record's right-click Option List (RecordOptionList.tsx) */
  const options = useRecordOptionList({ node, record, commands, setCur })
  if(node==='prefs'&&(isTbCurrentConsentPaper(patient.chart)||isHarbourRoi(patient.chart)||isPath251Papers(patient.chart)||['900140','900174','900224'].includes(patient.chart)||isMhaLeaveSource(patient.chart)||!!nhvcViolencePreference(patient.chart,recordId)))commands=commands.map(command=>command?.label==='Attachment'?{...command,disabled:!recordId,onClick:()=>setSourcePreferenceAttachment(true)}:command)
  if(node==='conditions'&&root40ConditionParent(patient.chart,record))commands=commands.map(command=>command?.label==='Attachment'?{...command,disabled:false,onClick:()=>setSourceConditionAttachment(true)}:command)
  if (node === 'documents' || node === 'consults' || node === 'measures') commands = commands.map(command => command?.label === 'Attachment' ? { ...command, onClick: options.openAttachments } : command)
  if(node==='documents'&&isHarbourRoi(patient.chart)&&record?.id_document===HARBOUR_ROI_RECORD)commands=commands.map(command=>command?.label==='Attachment'?{...command,onClick:()=>openArea('cih-harbour-roi-attachments')}:command)
  /* the rail's Acknowledgements: a Mark for Review filed on this record
     (RecordOptionWindows' reviewKeyOf, the same key its Workflow Summary reads) */
  const ws = useWorkspaceStore()
  useScreenReport(clericalOutcomes())
  if(isClericalSource(patient.chart)&&node==='measures')commands=commands.map(c=>c?.label==='Mark for Review'?{...c,label:'Set Aside',onClick:()=>openArea('mark-for-review',{rowKey:CLERICAL_REVIEW})}:c)
  const marked = !!record && ws.reviews.includes(reviewKeyOf(recordKeyOf(patient.chart, node, record)))
  const sourcePriorAck = patient.chart==='900145' && cihMultiReportPriorAck(record)
  const acknowledgements = (marked ? 1 : 0) + (sourcePriorAck ? 1 : 0)
  /* a drop-down cell's pick (Family Hx's Relationship), per row, while the
     folder is open */
  const [picks, setPicks] = useState<Record<string, string>>({})
  const columns: PBColumn<Record<string, string>>[] = measures.columns(screen.columns.map((c) => ({
    key: c.key,
    auditId: c.auditId,
    header: c.header,
    width: c.width,
    align: c.align,
    dots: c.dots,
    render: c.check ? (r,i) => node==='prefs'&&c.key==='s'?<PBCheckbox checked={r[c.key] === '✓' || r[c.key] === 'Y'} tutorialId={'host.mois.field.preference-grid-sensitive-'+(records[shown[i]?.index??i]?.id_chart_preference??'')} onChange={value=>{const index=shown[i]?.index??i,id=records[index]?.id_chart_preference;if(!id)return;setCur(index);setDrafts(previous=>({...previous,[id]:{...previous[id],str_sensitive:value?'Y':'N'}}))}}/>:<PBCheckbox checked={r[c.key] === '✓' || r[c.key] === 'Y'} />
      /* the current row's cell is the drop-down DataWindow; the others print
         their value (evidence/MATRIX-R0645-relationship) */
      : c.ddw ? (r, i) => {
        const index = shown[i]?.index ?? i
        const value = picks[`${index}:${c.key}`] ?? r[c.key] ?? ''
        return index !== cur ? value : (
          <PBDropDownDataWindow
            key={`${detailKey}:${index}`}
            w="100%"
            listW={c.ddw!.listW}
            value={value}
            tutorialId={`host.mois.field.${c.key}`}
            columns={[{ key: 'option', header: c.ddw!.header }]}
            rows={c.ddw!.options.map((option) => ({ option }))}
            onSelect={(pick) => setPicks((all) => ({ ...all, [`${index}:${c.key}`]: pick.option }))}
          />
        )
      }
      : c.search ? () => (
        <PBButton bare command={`${c.search}-search`} onClick={(e) => { e.stopPropagation(); searchCodes(c.search!) }}
          style={{ border: 0, background: 'transparent', padding: 0, font: 'inherit', color: 'inherit', lineHeight: 'inherit' }}>...</PBButton>
      ) : undefined,
  })))
  if(sourceTbCondition)columns.splice(Math.max(0,columns.findIndex(column=>column.key==='problem')),0,{key:'source2016Icd9',header:'ICD9',width:64})
  if(scp2017ReportProfile(patient.chart,node))for(let i=0;i<columns.length;i++){
    const column=columns[i]!
    if(['date','performed'].includes(column.key))columns[i]={...column,render:(row,index)=>index===cur?<PBInput w="100%" value={row[column.key]??''} data-tutorial-id="host.mois.field.scp2017-report-date" onChange={event=>edits.sourcePatch({[node==='procedures'?'dtm_finish_date':'dtm_date']:event.target.value})}/>:row[column.key]}
    else if(column.key==='by')columns[i]={...column,render:(row,index)=>index===cur?<PBInput w="100%" value={row.by??''} data-tutorial-id="host.mois.field.scp2017-report-by" onChange={event=>edits.sourcePatch({str_performed_by:event.target.value})}/>:row.by}
    else if(column.key===(node==='procedures'?'d':'d2'))columns[i]={...column,render:(_row,index)=><PBButton bare command={index===cur?'scp2017-report-code':'scp2017-report-code-row-'+index} onMouseDown={()=>setCur(index)} onClick={edits.sourceLookup}>...</PBButton>}
  }
  if(node==='documents'&&patient.chart==='900145')for(let i=0;i<columns.length;i++){const column=columns[i]!;if(column.key==='date')columns[i]={...column,render:(row,index)=>index===cur?<PBInput w="100%" defaultValue={row.date??''} data-tutorial-id="host.mois.field.cih-multi-document-date" onChange={event=>edits.change?.('Date:',event.target.value)}/>:row.date}}
  /* Search For filters the grid (SearchForBand.tsx) without renumbering it:
     `cur` and the row anchors keep addressing the folder's own list */
  const searchFields = useMemo(() => (node === 'prefs' ? PREFERENCE_SEARCH_FIELDS
    : searchFieldsFor(layout.title, layout.columns, { concept: true })), [node, layout.title, layout.columns])
  const search = useFolderSearch(layout.title, searchFields)
  const sourceNavigation=sourceMeasureNavigation.use(),sourceMeasures=node==='measures'&&isMeasures70457124(patient.chart)
  const [sourceTrend,setSourceTrend]=useState(false)
  const gridRows = docs.rows(node === 'prefs' ? rowsFromExport('prefs', records.map(r => ({ ...r, ...drafts[r.id_chart_preference ?? ''] }))) : own.active ? own.rows : edits.rows)
  /* Measurements' Show: ticks. Show All ticks or clears the other three,
     and cleared it leaves the grid empty (2026-09-29 TRAINING capture c10).
     INFERRED: which class each tick admits — Direct Clinical Obs the DCOBS
     rows, Pathology the pathology / cytology ones, Laboratory the rest. */
  const [ticks, setTicks] = useState<Record<string, boolean>>(() => Object.fromEntries((screen.filters ?? []).map((f) => [f.label, !!f.checked])))
  const tick = (label: string, on: boolean) => setTicks((t) => label === 'Show All'
    ? Object.fromEntries(Object.keys(t).map((k) => [k, on]))
    : { ...t, [label]: on, 'Show All': on && Object.entries(t).every(([k, v]) => k === 'Show All' || k === label || v) })
  const admits = (row: Record<string, string>) => {
    if (!screen.filters || ticks['Show All']) return true
    const cls = (row.category ?? '').toUpperCase()
    if (cls === 'DCOBS') return !!ticks['Direct Clinical Obs']
    if (/PATH|CYTO|HISTO/.test(cls)) return !!ticks.Pathology
    return !!ticks.Laboratory
  }
  const sourceRows:Record<string,string>[]=sourceMeasures?gridRows.map((row):Record<string,string>=>({...row,concept:sourceMeasureConcepts(row)})):gridRows
  const sourceCategories=[...new Set(sourceRows.map(row=>row.category??'').filter(Boolean))].map(category=>category==='DCOBS'?'DCO':category).sort()
  const shown = sourceRows.map((row, index) => ({ row, index })).filter((x) => search.test(x.row) && admits(x.row)&&(!sourceMeasures||!sourceNavigation.category||(x.row.category==='DCOBS'?'DCO':x.row.category)===sourceNavigation.category))
  if(sourceMeasures&&sourceNavigation.view==='Panel View')shown.sort((a,b)=>(a.row.panel??a.row.id??'').localeCompare(b.row.panel??b.row.id??''))
  useLayoutEffect(()=>{if(!sourceMeasures)return;sourceMeasureNavigation.set(state=>state.visible===shown.length&&state.filter===!!measures.filtering?state:{...state,visible:shown.length,filter:!!measures.filtering})},[sourceMeasures,shown.length,measures.filtering])

  /* the detail fields are uncontrolled (defaultValue), so they remount per
     record, not per row index: a record filed at the top of the list (New
     Reaction Risk, Quick Entry) arrives while the current index stays 0 */
  /* the grid ends on the same line in every 2026-09-29 TRAINING capture
     (Imaging, Consults: 244px; Measurements, whose Show: row sits above it:
     216px). */
  /* a review-banner folder's grid is 242 (set 3 c04 Reaction Risks, c34
     Condition — 220 was an older capture's) */
  const gridHeight = screen.gridHeight ?? (node === 'prefs' ? 278 : screen.banner || reviewed ? 242 : screen.filters ? 216
    /* a plain folder (Family Hx, c15) gives the grid most of the window */
    : screen.plain && screen.painted ? 396 : 244)
  const detailKey = recordKeyOf(patient.chart, node, record)
  const choiceKey = paintedChoiceKey(patient.chart, node, record, (own.active ? own.rows : edits.rows)[cur])
  const painted = tab && tab !== screen.tabs?.[0] ? screen.forms?.[tab]?.painted : screen.painted
  /* with no row at the cursor the detail page is bare — no fields, no
     footer (set 3 c01, set 2 c10, imaging-empty-screen.png). A New Record
     row has no export record behind it yet and still paints every field
     (TRAINING c12, Imaging Detail on a new record). */
  const sourcePaperReadonly=node==='documents'&&paper2023Readonly(patient.chart,record)
  const paintedDetail = painted ? <PaintedForm key={`${detailKey}:${cur}:${tab}:${scp2017ReportProfile(patient.chart,node)?record?.str_code_term??'':''}`} fields={painted} record={docs.detail(record)} choiceKey={choiceKey} node={node} onSearch={searchCodes} onChoiceChange={reactionEdits.choiceChange} choiceFields={reactionEdits.choiceFields} onChange={(label,value,index,activeTab)=>{if(!reactionEdits.change(label,value))edits.change?.(label,value,index,activeTab)}} tab={tab} /> : null
  const detail = !gridRows[cur] && painted ? null : painted ? (sourcePaperReadonly ? <fieldset disabled style={{border:0,padding:0,margin:0,minWidth:0,display:'flex',flex:'1 1 auto'}}>{paintedDetail}</fieldset> : paintedDetail) : (
    <div style={{ display: 'flex', gap: 10, padding: '6px 8px', alignItems: 'flex-start', minWidth: 0 }}>
      <div className="pb-form" style={{ padding: 0, gridTemplateColumns: '104px 1fr', flex: '1 1 auto', minWidth: 0, alignItems: 'start' }}>
        {form.left.map((f, i) => <Fragment key={`${detailKey}:${cur}:${tab}:${i}`}><Field f={bindReportField(f, record)} /></Fragment>)}
      </div>
      <div className="pb-form" style={{ padding: 0, gridTemplateColumns: 'auto 1fr', flex: 'none', alignItems: 'start' }}>
        {form.right.map((f, i) => <Fragment key={`${detailKey}:${cur}:${tab}:${i}`}><Field f={bindReportField(f, record)} /></Fragment>)}
      </div>
    </div>
  )

  /* tabs whose page runs to the bottom of the window, both footer lines
     gone: Office Notes (evidence/MATRIX-R0601-date) and Documents'
     Distribution, which takes the rail's width too (MATRIX-R0818-method) */
  const distribution = docs.active && tab.startsWith('Distribution')
  const fullPage = distribution || tab === 'Office Notes (0)'
  const line = screen.createdLine
  /* a document whose Link column is set points at another record */
  const linked = docs.active && !!record?.str_link

  return (
    <>
      {historicalPanel268.window}
      {sourceMeasures&&sourceTrend&&<CihSourceMeasureTrend247 panelName={measures.panel.name} onClose={()=>{setSourceTrend(false);sourceMeasureNavigation.set(state=>({...state,trend:false}))}}/>}
      <PBViewHeader title={screen.title} right={<ChartHeaderIdentity />} />
      <PBCommandRow commands={docs.commands(commands)} />

      <ChartIdentityStrip
        search={<SearchForBand context={layout.title} fields={searchFields} value={search.text} onChange={search.setText} style={{ padding: 0, flex: '1 1 auto' }}
          right={screen.viewSelect ? <PBSelect options={screen.viewSelect} w={120} {...(historicalPanel268.active?historicalPanel268.viewProps:sourceMeasures?{value:sourceNavigation.view,'data-tutorial-id':'host.mois.field.source-measure-view',onChange:(event:import('react').ChangeEvent<HTMLSelectElement>)=>sourceMeasureNavigation.set(state=>({...state,view:event.target.value}))}:{})}/>
            : screen.hideLinked ? <span style={{ marginLeft: 12, whiteSpace: 'nowrap' }}><PBCheckbox label="Hide Linked Elsewhere" /></span> : undefined} />}
      />

      {screen.filters && (
        <div className="pb-row pb-row--gap-lg" style={{ padding: '0 8px 3px' }}>
          <span>Show:</span>
          {screen.filters.map((f) => <PBCheckbox key={f.label} label={f.label} checked={!!ticks[f.label]} onChange={(on) => tick(f.label, on)} tutorialId={sourceMeasures?'host.mois.field.source-measure-show-'+pbSlug(f.label):undefined}/>)}
          <span className="pb-row__spacer" />
          <span>Category:</span><PBSelect options={sourceMeasures?['',...sourceCategories]:['', 'PSYCH', 'LAB', 'VITALS']} w={130} {...(sourceMeasures?{value:sourceNavigation.category,'data-tutorial-id':'host.mois.field.source-measure-category',onChange:(event:import('react').ChangeEvent<HTMLSelectElement>)=>sourceMeasureNavigation.set(state=>({...state,category:event.target.value}))}:{})}/>
        </div>
      )}

      {/* 303131 `8ed81b2c…`: a No Known assertion prints at the right of this line */}
      {/* 23px from the Search For rule to the grid (set 3 c34) */}
      {screen.banner && <div className="pb-row" style={{ padding: '3px 0 4px 8px', flex: 'none' }}><span data-tutorial-id="host.mois.field.review-banner">{screen.banner}</span><NoKnownMark node={node} />{noKnown.label}</div>}
      {reviewed && (
        <div className="pb-row" style={{ padding: '0 8px 3px', gap: 18, flex: 'none' }} data-tutorial-id="host.mois.field.last-reviewed">
          <span>Last Reviewed</span><span>{reviewed.date}</span><span>{reviewed.name}</span><NoKnownMark node={node} />{noKnown.label}
        </div>
      )}

      <div ref={preferenceGrid} tabIndex={isPhaseI175Aefi(patient.chart)&&node==='events'?0:undefined} data-tutorial-id={isPhaseI175Aefi(patient.chart)&&node==='events'?'host.mois.field.phasei175-aefi-source':undefined} onKeyDown={isPhaseI175Aefi(patient.chart)&&node==='events'?event=>{if(event.ctrlKey&&event.key.toLowerCase()==='m'){const args=phaseI175AefiMessageArgs(patient.chart,record?.id_adverse_event??'');if(args){event.preventDefault();event.stopPropagation();openArea('create-message',args)}}}:undefined} onContextMenu={options.active ? options.onContextMenu : undefined} style={{ padding: '0 3px', height: gridHeight, flex: 'none', display: 'flex', position: 'relative' }}>
        <PBDataWindow
          columns={docs.columns(columns)}
          rows={shown.map((x) => x.row)}
          groupBy={sourceMeasures&&sourceNavigation.view==='Panel View'?row=>row.panel||'individual:'+row.id:undefined}
          groupLabel={sourceMeasures&&sourceNavigation.view==='Panel View'?(_group,group)=>[group[0]?.collected,group[0]?.by,group[0]?.cih_source_panel??group[0]?.test].filter(Boolean).join(' — '):undefined}
          current={Math.max(0, shown.findIndex((x) => x.index === cur))}
          rowTutorialId={(r, i) => {
            const index = shown[i]?.index ?? i
            if(isCurrentPreviousAefi(patient.chart)&&node==='events'&&(own.active?own.recordAt(index):records[index])?.id_adverse_event===currentPreviousAefi.get().event)return 'host.mois.row.current-previous-aefi-event'
            if(isCurrentAefiReturn(patient.chart)&&node==='events'&&(own.active?own.recordAt(index):records[index])?.id_adverse_event===currentAefiReturn.get().event)return 'host.mois.row.current-aefi-return-event'
            if(isSource770(patient.chart)){const actual=own.active?own.recordAt(index):records[index];if(node==='events'&&actual?.id_adverse_event===source770.get().event)return 'host.mois.row.source770-event';if(node==='reaction'&&actual?.str_substance_code==='02362384')return 'host.mois.row.source770-risk'}
            if(sourceTbCondition&&records[index]?.id_health_issue)return `host.mois.row.root40-condition-${records[index]!.id_health_issue}`
            if(node==='reaction'&&isDental280(patient.chart)){const actual=own.active?own.recordAt(index):records[index];if(actual?.id_allergy===dental280.get().target)return 'host.mois.row.dental280-source-risk'}
            if(node==='reaction'&&isPhaseI175Reactions(patient.chart)){const agent=(own.active?own.recordAt(index):records[index])?.str_substance; if(agent==='LATEX')return 'host.mois.row.phasei175-risk-latex';if(agent==='PENICILLIN')return 'host.mois.row.phasei175-risk-penicillin'}
            if (node === 'prefs') return phaseI175ViolencePreference(patient.chart,records[index]?.id_chart_preference)?'host.mois.row.phasei175-violence-preference':`host.mois.row.preference-${records[index]?.id_chart_preference}`
            /* Documents rows: host.mois.row.documents-<n>, for activateRow */
            if(docs.active&&isHarbourFax(patient.chart)&&edits.records[index]?.id_document===HARBOUR_FAX_DOC)return 'host.mois.row.harbour-fax-special-authority'
            if(docs.active&&isHarbourRoi(patient.chart)&&edits.records[index]?.id_document===HARBOUR_ROI_RECORD)return 'host.mois.row.harbour-roi-sensitive-record'
            if (docs.active) return `host.mois.row.documents-${index}`
            return (measures.rowTutorialId ?? options.rowTutorialId)?.(r, index)
          }}
          onCurrentChange={i => { setCur(shown[i]?.index ?? 0); setEncounterOpen(false) }}
          /* Documents: a double-click opens the record's file (DocumentFileWindows.tsx) */
          onActivate={docs.onActivate && ((_r,i)=>{const index=shown[i]?.index??i;if(isHarbourFax(patient.chart)&&edits.records[index]?.id_document===HARBOUR_FAX_DOC){openArea('cih-harbour-fax-paper',{file:edits.records[index]!.str_link});return}if(isHarbourRoi(patient.chart)&&edits.records[index]?.id_document===HARBOUR_ROI_RECORD){openArea('cih-harbour-roi-paper',{file:edits.records[index]!.str_link});return}docs.onActivate!(index)})}
          rowStatus={(r) => (!measures.active && screen.flagKey && r[screen.flagKey] === 'H' ? 'flag' : 'normal')}
          /* Preferences' blue column titles sort (art. 300925 step 3 note) */
          onSort={node === 'prefs' ? prefs.onSort : undefined}
          /* a folder with no records is its white grid body, nothing more
             (2026-09-29 TRAINING captures: Imaging, Consults, Measurements) */
          empty={false}
          /* the frame fills the pane even when every column is sized: the
             blue band stops after the last column and the white body runs on
             to the frame (imaging-empty-screen.png, evidence/MATRIX-R0605,
             R1135, R0634, R0643, R0784, R1234) */
          style={{ flex: '1 1 auto' }}
        />
        {options.menu}
      </div>

      {/* detail body and footer, with the acknowledgement rail alongside
          where present — the rail runs down beside the Source / Created
          lines to the bottom of the window (user capture 2026-09-25 #34,
          #35 (v02.31.23)) */}
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', gap: 4, padding: '4px 3px 0' }}>
        <div style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
            {screen.tabs ? (
              <PBTabs tabs={docs.tabs(tabs ?? screen.tabs) ?? []} active={docs.active && activeTab.startsWith('Distribution') ? docs.tabs([activeTab])![0]! : activeTab} onChange={setTab} compact={!screen.fixedTabs}
                tabWidth={screen.tabWidth}
                /* NOTE: MOIS DEV greys a result's Panel (0) tab
                   (evidence/MATRIX-R0480-collected, R0490, R0502; PBTabs
                   `disabled`), but the "Read a measure panel" lesson selects
                   Panel (0) on chart 87288, whose first result has no panel —
                   greyed, its step cannot run. Left clickable until the lesson
                   picks a result that came in a panel. */
                /* the detail page is the window face, grey behind white
                   boxes (2026-09-29 TRAINING captures c01, c12, c16) */
                face>
                {docs.active && tab.startsWith('Distribution') ? docs.page(tab) : tab === 'Office Notes (0)' ? (
                  <>
                    <PBBand right={<><PBButton size="sm">New</PBButton><PBButton size="sm">Delete</PBButton></>}>
                      Office Notes
                    </PBBand>
                    {/* MOIS DEV, evidence/MATRIX-R0601-date (1x): the row
                        gutter, Date 83 · Author 134 · Note, and no rows is the
                        grid's bare white body */}
                    <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
                      <PBDataWindow
                        flush rows={[]}
                        columns={[
                          { key: 'date', header: 'Date', width: 83, align: 'center' },
                          { key: 'author', header: 'Author', width: 134, align: 'center' },
                          { key: 'note', header: 'Note' },
                        ]}
                        empty={false}
                      />
                    </div>
                  </>
                ) : node === 'events' ? (
                  <AdverseEventTab tab={tab} record={record} />
                ) : tab === 'Reactions' ? (
                  /* Reaction Risks ▸ Reactions: New Reaction | Delete
                     Reaction over Code · … · Reaction · Rank — no Severity or
                     Comment column (evidence/MATRIX-R0681-code) */
                  <ReactionRiskTab tab={tab} record={record} />
                ) : tab === 'Linked Events' ? (
                  /* 303131 `1a8f753b…`: Link Event(s) · Unlink Event(s) over the EVENTS band */
                  <LinkedEventsPane key={record?.id_allergy} record={record}
                    onLink={() => openScreenWindow(ADVERSE_WINDOWS.linkEvents, { risk: record?.id_allergy ?? '' })} />
                ) : measures.active && activeTab === measures.panel.caption ? (
                  <MeasurePanelPane panel={measures.panel} onTrend={sourceMeasures&&measures.panel.name&&measures.panel.name!=='POCT ACUTE'?()=>{sourceMeasureNavigation.set(state=>({...state,trend:true}));setSourceTrend(true)}:undefined}/>
                ) : tab === 'Panel (0)' ? (
                  <div className="pb-dw__empty" style={{ padding: 24 }}>No panel detail available.</div>
                ) : node === 'prefs' ? <PreferencesDetail key={recordId} record={record} records={records} onChange={changePreference} /> : screen.title === 'Measurements' ? <MeasureReportPane onChange={measures.reportChange} detail={tab === 'Detail'} row={measures.rows[cur]} /> : detail}
              </PBTabs>
            ) : (
              <div style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', ...(painted ? { borderTop: '1px solid var(--pb-border)' } : { background: 'var(--pb-window)', border: '1px solid var(--pb-border)', overflow: 'auto' }) }}>
                {detail}
              </div>
            )}
          </div>

          {/* the signature / provenance footer, as the 2026-09-29 TRAINING
              captures (c12, c16) rule and space it: two 20px lines, each under
              a hairline — Source · Sent Date · Code with UNSIGNED at the right,
              then Created · Last Modified with ENC# at the right. A plain
              folder (Family Hx) prints Created and ENC# only. */}
          {record && screen.footer && !screen.plain && !fullPage && (
            <div className="pb-row" style={FOOT_ROW}>
              <span style={{ width: 67 }}>Source:</span>
              {/* MOIS's Source is the record's interface — SYSTEM, MOISFORM,
                  EXC … (str_interface in a chart export; `str_source` is a
                  different field, the table a document came from) */}
              <span style={{ width: 56 }}>{record?.str_interface ?? ''}</span>
              {/* set 3 c31: `Sent Date:` 123 in, its value 180, `Code:` 246,
                  the code 286 */}
              <span style={{ width: 57 }}>Sent Date:</span>
              <span style={{ width: 66 }}>{record?.dtm_sent ?? ''}</span>
              <span style={{ width: 40 }}>Code:</span><span>{record?.str_code || docs.code(record) || '-'}</span>
              <span className="pb-row__spacer" />
              <SignatureLink key={recordKeyOf(patient.chart, node, record)} recordKey={recordKeyOf(patient.chart, node, record)} source={record?.str_interface} hidden={!record} />
            </div>
          )}
          {record && !fullPage && !(line?.detailOnly && tab !== screen.tabs?.[0]) && <div className="pb-row" style={line ? { ...FOOT_ROW, paddingLeft: 8 } : FOOT_ROW}>
            {line ? (
              /* MOIS DEV v02.31.23 (ReportScreen.createdLine): Created in line
                 with the page's captions, its stamp 76px after it, Last
                 Modified 348px after it (evidence/MATRIX-R0652-onset,
                 R0689-onset, R0634-date, R1234-start) */
              <>
                <span style={{ width: 76, flex: 'none' }}>Created:</span>
                <span style={{ width: 272, flex: 'none', overflow: 'hidden', whiteSpace: 'nowrap' }}>{stamp(record)}</span>
                {(line.modified === 'always' || stamp(record, 'modify')) && <span>Last Modified:&nbsp;{stamp(record, 'modify')}</span>}
              </>
            ) : (
              <>
                <span style={{ width: 67 }}>Created:</span>
                <span>{stamp(record)}</span>
                {!screen.plain && <><span style={{ width: 30 }} /><span>Last Modified:&nbsp;{stamp(record, 'modify')}</span></>}
              </>
            )}
            <span className="pb-row__spacer" />
            {/* every record carries the link, EMPTY when it hangs off no
                encounter (#34, #35: "ENC# EMPTY") */}
            {node === 'measures'
              ? record && <PBButton bare className="pb-link" command="measure-change-encounter" disabled={!record.id_measure||measures.rows[cur]?.id==='new'} onClick={()=>openArea('cih-change-measure-encounter',{chart:patient.chart,measure:record.id_measure,record})}>ENC# {encounterId||'EMPTY'}</PBButton>
              : node === 'prefs'
              ? record && <button type="button" className="pb-link" onClick={() => setEncounterOpen(true)}>ENC# {encounterId || 'EMPTY'}</button>
              : record && <button type="button" className="pb-link">ENC# {encounterId || 'EMPTY'}</button>}
          </div>}
        </div>

        {screen.rail && !screen.plain && !distribution && (
          /* the rail starts level with the detail page, under the tab strip */
          <div style={{ width: 156, flex: 'none', display: 'flex', flexDirection: 'column', paddingBottom: 3, paddingTop: screen.tabs ? 'var(--pb-tabstrip-h)' : 0 }}>
            {/* who has acknowledged the record: a Mark for Review filed on it
                lists its reviewer (#34 lists one name) */}
            <div className="pb-groupbox" style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', flexDirection: 'column', background: '#fff' }}>
              <div className="pb-band" style={linked ? RAIL_CAPTION_OFF : RAIL_CAPTION}>Acknowledgement History</div>
              {/* a document that points at another record keeps its
                  acknowledgements there: the rail greys and says so
                  (evidence/MATRIX-R0792-date, R0803-note; patient-chart.md
                  Documents) */}
              {linked && (
                <div style={{ textAlign: 'center', padding: '6px 4px 0' }}>
                  See&nbsp; <button type="button" className="pb-link">linked</button> &nbsp;record<br />for more detail.
                </div>
              )}
              <div data-tutorial-id="host.mois.group.acknowledgement-history" style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto', padding: '2px 6px 0 14px' }}>
                {/* a review filed and not yet checked: a yellow line with an
                    empty tick, the reviewer, and "R" and their initials in
                    grey under it (2026-09-29 TRAINING capture c01; c03's
                    tooltip) */}
                {sourcePriorAck && !linked && <div title={CIH_MULTI_ACK} style={{padding:'2px 0'}}><PBCheckbox label="TRAINING REVIEWER" checked disabled /><div style={{color:'#a0a0a0'}}>2026.09.17 · supplied prior acknowledgment</div></div>}
                {marked && !linked && (
                  <div title={'Marked for Review - Not Checked\nRecord age: 0 days old'} style={{ margin: '0 -6px 0 -14px', padding: '2px 4px 1px', background: '#ffff5f' }}>
                    <PBCheckbox label={CURRENT_USER.name} checked={false} />
                    <div style={{ color: '#a0a0a0', paddingLeft: 2 }}>R&nbsp;&nbsp;{initialsOf(CURRENT_USER.name)}</div>
                  </div>
                )}
              </div>
            </div>
            <div className="pb-groupbox" style={{ flex: 'none' }}>
              <div className="pb-band" style={linked ? RAIL_CAPTION_OFF : RAIL_CAPTION}>Workflow Summary</div>
              {/* linked: the box keeps its height and shows no counts (R0792) */}
              <div style={{ padding: '4px 6px', visibility: linked ? 'hidden' : undefined }}>
                {[['Messages:', '0'], ['Tasks:', '0'], ['Acknowledgements:', acknowledgements ? String(acknowledgements) : '0']].map(([k, v]) => (
                  <div className="pb-row" key={k} style={{ gap: 0 }}>
                    <span>{k}</span><span className="pb-row__spacer" /><span style={{ paddingRight: 18 }}>{v}</span>
                  </div>
                ))}
                <div style={{ textAlign: 'center', marginTop: 2 }}>
                  {/* 303741 / #34: the rail's View Detail... opens the record's Workflow Summary */}
                  <button className="pb-link" data-tutorial-id="host.mois.command.view-detail" onClick={options.active && record ? options.openWorkflowSummary : undefined}>View Detail...</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {node === 'prefs' && record && encounterOpen && <PreferenceEncounterDialog key={recordId} encounterId={encounterId}
        encounters={encounters} onChange={id => changePreference('id_encounter', id)} onClose={() => setEncounterOpen(false)} />}
      {own.active && <AllergyFolderWindows record={record} onMark={own.mark} />}
      {sourceConditionAttachment&&node==='conditions'&&record&&<CihRoot40ConditionPapers record={record} onClose={()=>setSourceConditionAttachment(false)}/>}
      {sourcePreferenceAttachment&&node==='prefs'&&recordId&&<AddAttachmentDialog target={`preference:${recordId}`} fileLocation="OneDrive" onOk={()=>setSourcePreferenceAttachment(false)} onClose={()=>setSourcePreferenceAttachment(false)}/>}
      {node==='prefs'&&prefs.notice}
      {options.windows}
      {measures.sourceValuePicker}
      {edits.windows}
      {docs.windows}
      {noKnown.windows}
    </>
  )
}
