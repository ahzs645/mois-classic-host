import {isRecovery563} from '../data/cih-downtime563-recovery'
import {isCurrentImmHistoryDocument,fileCurrentImmHistoryDocument,currentImmHistoryEncounter,currentImmHistoryMar} from '../data/cih-current-immunization-history-document'
import {SESSION_USER} from '../data/session'
import {isTbCurrentConsentPaper} from '../data/cih-tb-current-consent-paper'
import {isTb2017CdHub,saveTb2017CdHubBinding} from '../data/cih-tb2017-cdhub'
import './CihNhvcViolenceDraft'
import {NHVC_VIOLENCE_DRAFT_TITLE,nhvcViolencePreference} from '../data/cih-nhvc-violence-draft'
import {WELLNESS_CSSRS_TEMPLATE,WELLNESS_PAWSS_TEMPLATE,WELLNESS_CSSRS_AUTHORITY} from '../data/cih-wellness-paper-contract'
import {localMeasureRecord,saveLocalMeasureRecord,measureReportRecord} from '../data/cih-moved-measures'
import {tbDueTitles,isTb2017Source} from '../data/cih-tb2017-source'
import {CPRP_DISCHARGE_TEMPLATE} from '../data/cih-cprp-goal-discharge-contract'
import {TB_CLIENT_LETTERS,tbRecommendationEnabled} from '../data/cih-tb-recommendation-followups'
import {OAT_RISK_PAPERS} from '../data/cih-oat-risk-papers'
import {OAT_PAPER_TITLES} from '../data/cih-oat-papers'
import {CIH_RNC_SEROLOGY_TITLE} from '../data/cih-rnc-serology'
import {RCD_SOURCE_FORM_TITLES,RCD_KNOWN_CASE_FORM_TITLES,rcdSourceFormTarget,rcdSourceRetainTarget} from '../data/cih-rcd-source-forms'
import {censusScanEnabled} from '../data/cih-census-scanning'
import {ANTENATAL_SOURCE_CHART,ANTENATAL_SOURCE_TITLE,attachAntenatalSource} from '../data/cih-antenatal-source'
import {ANTENATAL_RASTER_CHART} from '../data/cih-antenatal-raster-contract'
import {attachCihWrongNoteFile} from '../data/cihWrongNotes'
import { useState } from 'react'
import { CIH_LTSS_TEMPLATE, cihBlankLtssDraft, useCihLtssDraft } from '../data/letterDocs'
import { beginLetter, setLetterFlow } from '../data/letterFlow'
import { useCihDocuments, cihDocuments } from '../data/cih-document-session'
import { useScreenReport } from '../host/screen-state'
import { chartRowsFor } from '../data/chart-records'
import { usePatient } from '../data/patient-context'
import { MOIS_TODAY } from '../data/patients'
import { useEncounterSession } from '../host/encounterArea'
import { useOpenWindow } from './areaWindowRegistry'
import { AttachmentListWindow, useAttachmentLog } from './AttachmentListWindow'
import { PHSA_EFORM_WINDOW, phsaFormFor } from './PhsaEformWindows'
import {
  AFTER_ATTACHING, ATTACH_FILE_MODES,
  type AttachFileMode, type AttachFileRow, type FormLetterRow
} from '../data/chartUtilities'
import {CIH_SDF_POST_TEMPLATE,cihBlankSdfPostLetter,useCihSdfPostLetter} from '../data/cih-sdf-post-letter'
import { CIH_LAB_NAMING_EXAMPLES, DEFAULT_RECENT_LIMIT, attachFormRowsFor } from '../data/attachFormLetters'
import {
  PBBand, PBButton, PBCheckbox, PBDataWindow, PBInput, PBRadio, PBSelect,
  PBTabs, pbSlug,
} from '../pb'
import { ModalWindow } from './dialogKit'
import { useTickSet } from './listKit'

/* ============================================================================
   Add Attachment.

   Reached from the Encounter detail window's `Action` menu, from a
   right-click on a Scheduler or Encounters row, from the paper-clip cell on
   such a row, and from the Patient Chart's Taskbar `Attachment` button with a
   record highlighted. All of them open this one window.

   Two tabs: a form or letter template out of the library, or files off disk.
   Attaching also creates a record in the Documents folder, and the source
   row's paper-clip cell goes from `-` to the attachment count.

   PROVENANCE: `303790 / c4c825549fd1` @1.00x is the canonical capture
   (window x 371–1300, y 133–863; flat white title bar 27 tall). Tab B is
   `303790 / 2cb9854773cc`, 934x169 at ≈1.02x — a 2% overshoot the report
   leaves in its figures, so the widths below are the capture's rather than
   divided down. The XP-era build `303803 / 22f5f74485c3` labels the second
   tab `Attach File` (singular); the current build's plural is used here.

   2026-09-29 TRAINING capture c09 (chart 3924, Attachment on a chart report
   folder, 2x) is the reference for the window as it stands now: 934x732
   with a 29px title bar; the tab strip 23 tall, 5px in and 5px down, both
   captions bold on 125px tabs; one #656565 frame round the band, the filter
   row and the grid; a heart in the filter row's first cell and on every
   row; the recent list at 0, so the grid opens on FORMS; the ruleless 22px
   grid, zebra from the first row, the current row's `>` in the heart cell;
   and the bottom bar's 17px combo box and 22px buttons. Its rows are in
   data/attachFormLetters.ts. c09 shows the recent-list box without spin
   arrows, so it is a plain box here. Tab B is not in c09 and is unchanged
   apart from the shared strip and page.

   Gaps left deliberately (spec §13): the `Select Form / Letter` and
   `Letter Setup` dialogs named in `303790` step 4a were never captured, the
   Attach Form / Letter grid has no column-title cells anywhere in the corpus
   (the filter row is the only header), the Location `...` file picker is not
   shown, and the separate `Document / Attachment List` window that a second
   attachment opens is a different window and is not built here.

   Added for 303793 / 3001611 / 3001613 (stream C2):
   · A record that already carries an attachment opens the Document /
     Attachment List first (screens/AttachmentListWindow.tsx, 303793
     `0f6603c1…png`); its Add Attachment comes back here.
   · The PHSA eFORMS band (data/chartUtilities.ts): Ok on one of its rows
     opens the eForm Browser (screens/PhsaEformWindows.tsx) instead of
     filing a template, the way 3001613 `4399305d…png` and 3001611
     `17e72105…png` go on to the form.
   · An attachment filed on a chart record while an encounter is active (the
     identity strip's Active ENC#, screens/ActiveEncounterWindow.tsx) is
     associated with that encounter (303793 "These files will now be
     associated with the Active Encounter selected").
   ========================================================================= */

const W = 934
const H = 732
const TITLEBAR_H = 29
/** c09: the tab page's bottom edge to the window's bottom border */
const BAR_H = 55

const TAB_FORM = 'Attach Form / Letter'
const TAB_FILE = 'Attach File(s)'

/* --- c09 geometry ----------------------------------------------------------
   Measured off the 2x capture, halved. One frame (1px #656565) holds the
   band, the filter row and the grid; the grid has no column rules and no
   tile inset, and its rows run flush at a 22px pitch. */
const FRAME_LINE = '#656565'
/** filter boxes: the heart cell, then one box per column, 1px apart */
const FILTER = { heart: 24, description: 651, source: 81, docType: 76, spare: 76 }
/** data columns: arrow + heart, then the three the capture fills; the spare
    column (no values in any capture) takes the rest, under the spare box */
const isUnpicturedRcdCaseForm=(chart:string,row:FormLetterRow|undefined,target:string|null|undefined)=>!!row&&!!rcdSourceFormTarget(chart,target??undefined)&&row.description!==RCD_SOURCE_FORM_TITLES.case&&RCD_KNOWN_CASE_FORM_TITLES.some(title=>title.toUpperCase()===row.description)
const isCihLabNamingExample=(row:FormLetterRow|undefined)=>!!row&&CIH_LAB_NAMING_EXAMPLES.some(example=>example.description===row.description)
const COLS = { heart: 23, description: 650, source: 86, docType: 76 }
/** c09: the heart and expander grey, the band blue, the current-row salmon */
const HEART_GREY = '#9c9c9c'
const GROUP_BLUE = '#a9cef6'
const CURRENT_SALMON = '#e89c84'
const BAND_FACE = '#e0dcd7'

/* The tab labels are both bold in c09, and the two tabs are the same 125px.
   The page hangs from the strip with a #dadada hairline on its other sides. */
const SCOPE = 'pb-add-attachment'
const SCOPED_CSS = `
.${SCOPE} .pb-tabs__tab { font-weight: 700; min-width: 125px; padding: 0; }
.${SCOPE} .pb-tabs__page { border: 1px solid var(--pb-tab-line); border-top: 0; }
.${SCOPE} .pb-attach-forms .pb-dw__table > tbody > tr.pb-dw__group td { padding-left: 12px; border-bottom: 0; }
.${SCOPE} .pb-attach-forms .pb-dw__groupcell { gap: 3px; }
/* the grid's text runs ~7% wider than the kit's at the same cap height */
.${SCOPE} .pb-attach-forms .pb-dw__table > tbody > tr > td { letter-spacing: .4px; }
`

/** The favourite heart — grey on every row in c09. No kit glyph carries it. */
function Heart({ on }: { on?: boolean }) {
  return (
    <svg width="10" height="9" viewBox="0 0 10 9" aria-hidden="true" style={{ display: 'block', flex: 'none' }}>
      <path
        d="M5 8.6 L1 4.7 A2.3 2.3 0 0 1 5 1.7 A2.3 2.3 0 0 1 9 4.7 Z"
        /* the red of a favourited row is INFERRED: c09 has none */
        fill={on ? '#c02020' : HEART_GREY}
      />
    </svg>
  )
}

/** The current-row chevron, which c09 paints in the heart cell's left edge. */
const ROW_ARROW = (
  <svg width="5" height="8" viewBox="0 0 5 8" aria-hidden="true" style={{ display: 'block' }}>
    <path d="M1 1 L3.9 4 L1 7" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

/* --- Tab A ----------------------------------------------------------------
   One filter box per data column. The heart cell carries a heart and no box.
   There are no column-title cells: this row is the header. */
function FilterRow({filters,onChange}:{filters:Record<string,string>;onChange:(key:string,value:string)=>void}) {
  const box = (key: string, width: number) => (
    <PBInput
      key={key}
      w={width}
      value={filters[key]??''}
      onChange={event=>onChange(key,event.target.value)}
      data-tutorial-id={`host.mois.field.attach-filter-${key}`}
      style={{ height: 17, borderColor: '#abadb3' }}
    />
  )
  return (
    <div className="pb-row" style={{ gap: 1, flex: 'none', padding: '3px 0', alignItems: 'center' }}>
      <span style={{ width: FILTER.heart - 1, flex: 'none', display: 'flex', paddingLeft: 9 }}>
        <Heart />
      </span>
      {box('description', FILTER.description)}
      {box('source', FILTER.source)}
      {box('doc-type', FILTER.docType)}
      {box('spare', FILTER.spare)}
    </div>
  )
}

function AttachFormTab({ recentLimit, onRecentLimit, onPick }: {
  recentLimit: number
  onRecentLimit: (v: number) => void
  /** the row the cursor is on, for Ok */
  onPick?: (row: FormLetterRow | undefined) => void
}) {
  const [filters,setFilters]=useState<Record<string,string>>({})
  const {chart}=usePatient()
  const sourceRowsFor=(limit:number)=>[...(chart==='900226'?[WELLNESS_CSSRS_TEMPLATE,WELLNESS_PAWSS_TEMPLATE].map(description=>({group:'FORMS',description,source:'TRAINING; edition provenance explicit',docType:'PAPER FORM',spare:''} as FormLetterRow)):[]),...(isTb2017Source(chart)?tbDueTitles(chart).map(description=>({group:'FORMS',description,source:'TRAINING',docType:'LETTER',spare:''} as FormLetterRow)):[]),...attachFormRowsFor(limit),...(chart==='900233'?[{group:'FORMS',description:CPRP_DISCHARGE_TEMPLATE,source:'TRAINING',docType:'LETTER',spare:''} as FormLetterRow]:[]),...(tbRecommendationEnabled(chart)?TB_CLIENT_LETTERS.map(description=>({group:'FORMS',description,source:'NH',docType:'LETTER',spare:''} as FormLetterRow)):[])].filter((row,index,all)=>!isTb2017Source(chart)||all.findIndex(candidate=>candidate.description===row.description)===index)
  const rows = [...sourceRowsFor(recentLimit),...(nhvcViolencePreference(chart)?[{group:'FORMS',description:NHVC_VIOLENCE_DRAFT_TITLE,source:'TRAINING',docType:'PAPER FORM',spare:''} as FormLetterRow]:[]),...(chart==='900174'?[...Object.values(OAT_PAPER_TITLES),...OAT_RISK_PAPERS.map(p=>p.title)].map(description=>({group:'FORMS',description,source:'NH',docType:'PAPER FORM',spare:''} as FormLetterRow)):[]),...(['900167','900168'].includes(chart)?[{group:'FORMS',description:CIH_RNC_SEROLOGY_TITLE,source:'BCCDC',docType:'REQ-LAB',spare:''} as FormLetterRow]:[])].filter(row=>Object.entries(filters).every(([key,value])=>String(row[key==='doc-type'?'docType':key as keyof FormLetterRow]??'').toUpperCase().includes(value.toUpperCase())))
  useScreenReport({attachmentChooserOpen:true,cihReqLabFiltered:filters['doc-type']?.toUpperCase()==='REQ-LAB'&&rows.length>=2&&rows.every(row=>row.docType==='REQ-LAB'),cihReqLabNamed:rows.length>=2&&rows.some(row=>row.description==='NH STANDARD OUTPATIENT REQUISITION (10/2023)')&&rows.some(row=>row.description==='BCCDC VIROLOGY REQUISITION (07/2020)')})
  const [current, setCurrentRow] = useState(0)
  const setCurrent = (i: number) => { setCurrentRow(i); onPick?.(rows[i]) }
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set())
  /* which rows carry a red heart is not shown in any capture, so none do */
  const favourites = useTickSet<string>()

  const key = (r: FormLetterRow) => `${r.group}:${r.description}`
  const toggleFavourite = (r: FormLetterRow) => favourites.flip(key(r))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0, padding: '4px 3px 6px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0, border: `1px solid ${FRAME_LINE}` }}>
        <div
          style={{
            ['--pb-band' as string]: BAND_FACE, ['--pb-band-h' as string]: '21px',
            flex: 'none', borderBottom: `1px solid ${FRAME_LINE}`,
          }}
        >
          <PBBand
            right={(
              <span className="pb-row" style={{ gap: 8, fontWeight: 400, marginRight: -2 }}>
                <span>Maximum Items in Your Recent List:</span>
                {/* c09 paints a plain box here, no spin arrows */}
                <PBInput
                  w={37}
                  align="center"
                  inputMode="numeric"
                  value={String(recentLimit)}
                  data-tutorial-id="host.mois.field.attach-recent-limit"
                  style={{ height: 17 }}
                  onChange={(e) => {
                    const n = Number.parseInt(e.target.value.replace(/\D/g, '') || '0', 10)
                    const limit = Number.isFinite(n) ? n : 0
                    onRecentLimit(limit)
                    setCurrentRow(0)
                    onPick?.(sourceRowsFor(limit)[0])
                  }}
                />
              </span>
            )}
          >
            Select Form / Letter
          </PBBand>
        </div>

        <FilterRow filters={filters} onChange={(key,value)=>{const next={...filters,[key]:value};setFilters(next);setCurrentRow(0);onPick?.(sourceRowsFor(recentLimit).filter(row=>Object.entries(next).every(([key,value])=>String(row[key==='doc-type'?'docType':key as keyof FormLetterRow]??'').toUpperCase().includes(value.toUpperCase())))[0])}}/>

        <div className="pb-attach-forms" style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
          <PBDataWindow
            rows={rows}
            current={current}
            onCurrentChange={setCurrent}
            gutter={false}
            head={false}
            groupBy={(r) => r.group}
            collapsed={collapsed}
            onCollapsedChange={setCollapsed}
            groupTutorialId={(g) => `host.mois.group.${pbSlug(g)}`}
            rowTutorialId={(r) => `host.mois.row.form-${pbSlug(r.description)}`}
            /* c09 bands the rows by their place in the list: the first grey,
               the second white, and so on (the first is under the salmon) */
            rowFill={(_r, i) => (i % 2 === 0 ? '#e6e6e6' : '#ffffff')}
            columns={[
              {
                key: 'favourite',
                header: '',
                width: COLS.heart,
                render: (r, i) => (
                  <span style={{ display: 'flex', alignItems: 'center' }}>
                    <span style={{ width: 9, flex: 'none' }}>{i === current ? ROW_ARROW : null}</span>
                    <button
                      type="button"
                      style={{ border: 0, background: 'none', padding: 0, cursor: 'default', display: 'flex' }}
                      onClick={() => toggleFavourite(r)}
                      aria-label="Favourite"
                      aria-pressed={favourites.has(key(r))}
                    >
                      <Heart on={favourites.has(key(r))} />
                    </button>
                  </span>
                ),
              },
              {
                key: 'description',
                header: '',
                width: COLS.description,
                /* the current row's text sits 3px further in (c09) */
                render: (r, i) => <span style={{ paddingLeft: i === current ? 3 : 0 }}>{r.description}</span>,
              },
              { key: 'source', header: '', width: COLS.source },
              { key: 'docType', header: '', width: COLS.docType },
              { key: 'spare', header: '' },
            ]}
            style={{
              flex: '1 1 auto', minWidth: 0,
              border: 0, borderTop: `1px solid ${FRAME_LINE}`,
              ['--pb-dw-row-h' as string]: '22px',
              ['--pb-dw-pad-x' as string]: '2px',
              ['--pb-dw-cell-gap' as string]: '0px',
              ['--pb-dw-line-soft' as string]: 'transparent',
              ['--pb-dw-line' as string]: 'transparent',
              ['--pb-dw-group' as string]: GROUP_BLUE,
              ['--pb-dw-select' as string]: CURRENT_SALMON,
            }}
          />
        </div>
      </div>
    </div>
  )
}

/* --- Tab B --------------------------------------------------------------- */
function AttachFileTab({ mode, onMode, rows, onRows, fileLocation = 'Temp' }: { fileLocation?: 'Temp' | 'OneDrive'; mode: AttachFileMode; onMode: (m: AttachFileMode) => void; rows: AttachFileRow[]; onRows: (rows: AttachFileRow[]) => void }) {
  /* a blank spare row carrying only the `...` sits under the last populated
     row, which is how MOIS offers the next file */
  const documents = useCihDocuments()
  const [picker,setPicker] = useState(false)
  const [pick,setPick] = useState(0)
  const [folder, setFolder] = useState<'Temp' | 'OneDrive'>(fileLocation)
  const {chart}=usePatient()
  const sourceDate=censusScanEnabled(chart)
  const [dateSort,setDateSort]=useState<1|-1|null>(null)
  const available = documents.files.filter(f=>!f.attached && (f.folder ?? 'Temp') === folder).sort((a,b)=>sourceDate&&dateSort?(a.modified??'').localeCompare(b.modified??'')*dateSort:0)
  useScreenReport(sourceDate?{censusScanFileDateDescending:dateSort===-1}: {})
  const setRows = (fn: (all: AttachFileRow[]) => AttachFileRow[]) => onRows(fn(rows))
  useScreenReport({ attachmentFilePickerOpen: picker, attachmentFileReady: rows.some(r=>!!r.location), attachmentMoveOriginal: mode === 'Move Original File(s)', dialog: picker ? 'cih-file-picker' : 'add-attachment' })
  const [current, setCurrent] = useState(0)

  const setNote = (i: number, note: string) =>
    setRows((all) => all.map((r, j) => (j === i ? { ...r, note } : r)))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0, padding: '6px 8px 8px' }}>
      <div style={{ ['--pb-band' as string]: '#dcd7d2', ['--pb-band-h' as string]: '21px', flex: 'none' }}>
        <PBBand>Attach File(s)</PBBand>
      </div>

      {/* `Would you like to  ( ) Move Original File(s)  (o) Copy Original
          File(s)` — Copy is the default. Move deletes the original once it is
          attached; Copy leaves it where it is. The circles are measured at
          x 126 and 272 on a ≈1.02x crop, so they are laid out in flow here
          rather than pinned to those stops. */}
      <div className="pb-row" style={{ gap: 14, flex: 'none', padding: '8px 4px' }}>
        <span>Would you like to</span>
        {ATTACH_FILE_MODES.map((m) => (
          <PBRadio
            key={m}
            name="attach-file-mode"
            label={m}
            checked={mode === m}
            onChange={() => onMode(m)}
            tutorialId={`host.mois.field.cih-${m.startsWith('Move') ? 'move' : 'copy'}-original-files`}
          />
        ))}
      </div>

      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
        <PBDataWindow
          rows={rows}
          current={current}
          onCurrentChange={setCurrent}
          rowTutorialId={(_r, i) => `host.mois.row.attach-file-${i}`}
          columns={[
            { key: 'location', header: 'Location', width: 432 },
            /* opens the file picker; that picker is not in the corpus, so
               this one opens nothing */
            { key: 'pick', header: '', width: 16, render: () => <PBButton bare size="sm" command="cih-attachment-file-browse" onClick={() => setPicker(true)}>...</PBButton> },
            {
              key: 'note',
              header: 'Note',
              width: 429,
              /* editable: it renames the file as it appears in Documents */
              render: (r, i) => (
                <span data-tutorial-id={(isTbCurrentConsentPaper(chart)||isCurrentImmHistoryDocument(chart))&&i===current?'host.mois.field.cih-attachment-file-note':undefined} style={{ display: 'block', ['--pb-row-h' as string]: '14px' }}>
                  <PBInput
                    w="100%"
                    value={r.note}
                    data-tutorial-id={`host.mois.cell.note-${i}`}
                    onChange={(e) => setNote(i, e.target.value)}
                  />
                </span>
              ),
            },
            { key: 'clip', header: '\u{1F4CE}', width: 17, align: 'center' },
          ]}
          style={{
            flex: '1 1 auto', minWidth: 0,
            /* header band 17, detail band 16 — one variable drives both here,
               so the header is drawn at 16 */
            ['--pb-dw-row-h' as string]: '16px',
          }}
        />
      </div>
      {picker && <ModalWindow id="cih-file-picker" title="Select File — training session" onClose={()=>setPicker(false)} zIndex={99} windowStyle={{width:650,height:430}}>
        <div className="pb-row" style={{ padding: 8 }}>Look in:<PBSelect w={380} options={['Temp', 'OneDrive']} value={folder} data-tutorial-id="host.mois.field.cih-file-picker-folder" onChange={event => { setFolder(event.target.value as 'Temp' | 'OneDrive'); setPick(0) }} /></div><div style={{ flex: 1, minHeight: 0, display: 'flex',padding:8 }}><PBDataWindow rows={available} current={pick} onCurrentChange={setPick} columns={[{key:'name',header:'Name',width:sourceDate?300:440},...(sourceDate?[{key:'modified',header:'Date modified',width:140}]:[]),{key:'pages',header:'Pages',width:60}]} onSort={sourceDate?column=>{if(column==='modified'){setDateSort(previous=>previous===-1?1:-1);setPick(0)}}:undefined} rowTutorialId={(_r,i)=>`host.mois.row.cih-file-picker-${i}`} /></div>
        <div className="pb-row" style={{padding:8}}><PBButton command="cih-attachment-file-open" onClick={()=>{const selected=available[pick];if(selected){onRows([{location:selected.name,note:rows[0]?.note??'',clip:'1'}]);setPicker(false)}}}>Open</PBButton><PBButton command="cih-attachment-file-cancel" onClick={()=>setPicker(false)}>Cancel</PBButton></div>
      </ModalWindow>}
    </div>
  )
}

export function AddAttachmentDialog({ onOk, onClose, target, onFilesAttached, fileLocation, zIndex=80 }: {
  zIndex?:number
  /** Ok — the caller bumps the source row's paper-clip count */
  onOk?: (after: string) => void
  onClose: () => void
  /** the record the attachment hangs from (`encounter:<id>`); defaults to
      the row the folder behind had current when Attachment was pressed */
  target?: string
  /** Documents replaces its linked file on the same record; other callers retain existing behavior. */
  fileLocation?: 'Temp' | 'OneDrive'
  onFilesAttached?: (files: { file: string; note: string }[], move: boolean) => void
}) {
  /* Ok files the attachment: the source row's paper-clip count goes up
     (303793) — kept in the frame's session copy (host/encounterArea) */
  const encounters = useEncounterSession()
  const attachTo = target ?? encounters.session.attachTarget
  const { chart } = usePatient()
  const [,setLtssDraft]=useCihLtssDraft(chart)
  const [,setSdfPostDraft]=useCihSdfPostLetter(chart)
  const openWindow = useOpenWindow()
  const [log, setLog] = useAttachmentLog(attachTo)
  const [picked, setPicked] = useState<FormLetterRow | undefined>(() => attachFormRowsFor(DEFAULT_RECENT_LIMIT)[0])
  /* what the chart export already counts on an encounter row's paper clip */
  const exported = attachTo?.startsWith('encounter:')
    ? Number(chartRowsFor(chart, 'encounters').find((r) => `encounter:${r.id}` === attachTo)?.attach) || 0
    : 0
  const existing = exported + (attachTo ? encounters.session.attachments[attachTo] ?? 0 : 0)
  const [stage, setStage] = useState<'list' | 'add'>(() => (existing > 0 && !onFilesAttached ? 'list' : 'add'))
  const file = () => {
    if (tab === TAB_FILE && !fileRows.some(r=>!!r.location) || tab===TAB_FORM&&(!picked||isCihLabNamingExample(picked)||isUnpicturedRcdCaseForm(chart,picked,attachTo))) return
    if(tab===TAB_FORM&&picked?.description===NHVC_VIOLENCE_DRAFT_TITLE&&chart==='900235'&&attachTo?.startsWith('preference:')&&nhvcViolencePreference(chart,attachTo.slice(11))){onClose();openWindow('cih-nhvc-violence-draft',{target:attachTo});return}
    if(tab===TAB_FORM&&chart==='900226'&&picked?.description===WELLNESS_CSSRS_TEMPLATE&&attachTo?.startsWith(chart+':measures:')){const id=attachTo.slice((chart+':measures:').length),row=encounters.session.measureRows.find(value=>value.id===id&&value.chart===chart);if(!localMeasureRecord(chart,id)&&row)saveLocalMeasureRecord(chart,measureReportRecord(chart,row));const record=localMeasureRecord(chart,id);if(record?.str_code===WELLNESS_CSSRS_AUTHORITY.measure&&!record.str_value){onClose();openWindow('cih-wellness-cssrs-draft',{measure:id})}return}
    if(tab===TAB_FORM&&chart==='900226'&&picked?.description===WELLNESS_PAWSS_TEMPLATE&&attachTo?.startsWith('encounter:')){const encounter=attachTo.slice(10);if(encounters.session.saved.some(row=>row.id===encounter)){onClose();openWindow('cih-wellness-pawss-paper',{encounter})}return}
    if(tab===TAB_FORM&&picked&&isTb2017Source(chart)&&tbDueTitles(chart).some(title=>title===picked.description)&&attachTo?.startsWith('encounter:')){onClose();openWindow('cih-tb2017-due-letter',{title:picked.description,target:attachTo});return}
    if(tab===TAB_FORM&&picked&&tbRecommendationEnabled(chart)&&TB_CLIENT_LETTERS.some(title=>title===picked.description)&&attachTo?.startsWith('encounter:')){onClose();openWindow('cih-tb-client-letter',{title:picked.description,target:attachTo});return}
    if(tab===TAB_FORM&&chart==='900174'&&picked&&attachTo?.startsWith('preference:')){const paper=OAT_RISK_PAPERS.find(p=>p.title===picked.description);if(paper){onClose();openWindow('cih-oat-risk-paper',{kind:paper.kind,target:attachTo});return}}
    if(tab===TAB_FORM&&chart==='900174'&&picked){const kind=Object.entries(OAT_PAPER_TITLES).find(([,title])=>title===picked.description)?.[0];if(kind){const encounter=attachTo?.startsWith('encounter:')?attachTo.slice(10):encounters.activeEncounter;if(encounter&&encounters.session.saved.some(e=>e.id===encounter)){onClose();openWindow('cih-oat-paper',{kind,encounter})}return}}
    if(tab===TAB_FORM&&picked?.description===CIH_RNC_SEROLOGY_TITLE&&['900167','900168'].includes(chart)){const encounter=attachTo?.startsWith('encounter:')?attachTo.slice(10):encounters.activeEncounter;if(encounter&&encounters.session.saved.some(e=>e.id===encounter)){onClose();openWindow('cih-rnc-serology',{encounter})}return}
    if(tab===TAB_FORM&&picked){const kind=Object.entries(RCD_SOURCE_FORM_TITLES).find(([,title])=>title===picked.description)?.[0];if(kind&&(kind==='case'?rcdSourceFormTarget(chart,attachTo??undefined):rcdSourceRetainTarget(chart,attachTo??undefined,encounters.session))){onClose();openWindow('cih-rcd-source-form',{kind,target:attachTo});return}}
    if(tab===TAB_FORM&&picked?.description===ANTENATAL_SOURCE_TITLE&&[ANTENATAL_SOURCE_CHART,ANTENATAL_RASTER_CHART].includes(chart)){const encounter=attachTo?.startsWith('encounter:')?attachTo.slice(10):encounters.activeEncounter;if(encounter&&attachAntenatalSource(chart,encounter,encounters.session.saved.map(r=>r.id))){encounters.update(s=>({...s,attachments:{...s.attachments,[`encounter:${encounter}`]:(s.attachments[`encounter:${encounter}`]??0)+1}}));onOk?.(after);openWindow(chart===ANTENATAL_RASTER_CHART?'cih-antenatal-raster-source':'cih-antenatal-source')}return}
    if(tab===TAB_FORM&&chart==='900233'&&picked?.description===CPRP_DISCHARGE_TEMPLATE&&attachTo?.startsWith(chart+':orders:')){beginLetter('consult');setLetterFlow({template:CPRP_DISCHARGE_TEMPLATE,orderId:attachTo.split(':')[2]??null});onClose();openWindow('cih-cprp-discharge-setup');return}
    if(tab===TAB_FORM&&picked?.description===CIH_SDF_POST_TEMPLATE){setSdfPostDraft(cihBlankSdfPostLetter(attachTo??null));beginLetter('misc');setLetterFlow({template:CIH_SDF_POST_TEMPLATE});onClose();openWindow('letter-writer');return}
    if(tab===TAB_FORM&&picked?.description===CIH_LTSS_TEMPLATE){setLtssDraft(cihBlankLtssDraft(attachTo));beginLetter('care-plan');setLetterFlow({template:CIH_LTSS_TEMPLATE});onClose();openWindow('cih-ltss-letter-setup');return}
    /* a PHSA eFORM is filled in the eForm Browser, which files it on Submit */
    if (tab === TAB_FORM && picked?.group === 'PHSA eFORMS') {
      openWindow(PHSA_EFORM_WINDOW, { form: phsaFormFor(picked.description), target: attachTo })
      onOk?.(after)
      return
    }
    if(isCurrentImmHistoryDocument(chart)&&tab===TAB_FILE&&!fileCurrentImmHistoryDocument(chart,attachTo,fileRows.filter(row=>!!row.location),mode==='Move Original File(s)'))return
    if(isTb2017CdHub(chart)&&tab===TAB_FILE&&!saveTb2017CdHubBinding(chart,attachTo,fileRows.filter(row=>!!row.location).map(row=>({file:row.location})),mode==='Move Original File(s)'))return
    if (attachTo) {
      const active = encounters.activeEncounter
      encounters.update((s) => ({
        ...s,
        attachments: { ...s.attachments, [attachTo]: (s.attachments[attachTo] ?? 0) + 1 },
        ...(active && !attachTo.startsWith('encounter:')
          ? { attachmentEncounters: { ...(s.attachmentEncounters ?? {}), [attachTo]: active } }
          : {}),
      }))
      setLog([...log, {
        date: MOIS_TODAY, author: isCurrentImmHistoryDocument(chart)?SESSION_USER:'', docType: tab === TAB_FORM ? 'PAPER FORM' : 'ATTACHMENT',
        note: tab === TAB_FORM ? picked?.description ?? '' : fileRows[0]?.note ?? '', file: tab === TAB_FILE ? fileRows[0]?.location ?? '' : '',
      }])
    }
    if(tab===TAB_FILE&&attachTo?.startsWith('encounter:'))for(const row of fileRows)if(row.location)attachCihWrongNoteFile(chart,attachTo.slice(10),row.location)
    if (tab === TAB_FILE) onFilesAttached?.(fileRows.filter(row => !!row.location).map(row => ({ file: row.location, note: row.note })), mode === 'Move Original File(s)')
    if (tab === TAB_FILE && mode === 'Move Original File(s)') cihDocuments.set(s=>({...s,files:s.files.filter(f=>!fileRows.some(r=>r.location===f.name))}))
    onOk?.(after)
  }
  const [fileRows,setFileRows] = useState<AttachFileRow[]>([{location:'',note:'',clip:''}])
  const [tab, setTab] = useState(TAB_FORM)
  const [recentLimit, setRecentLimit] = useState(DEFAULT_RECENT_LIMIT)
  const [mode, setMode] = useState<AttachFileMode>('Copy Original File(s)')
  useScreenReport(isRecovery563(chart)&&chart==='900326'?{rec563CopyGiven:stage!=='list'&&tab===TAB_FILE&&attachTo==='encounter:500001'&&mode==='Copy Original File(s)'}:{})
  useScreenReport(isCurrentImmHistoryDocument(chart)?{currentImmHistoricalCopyGiven:stage!=='list'&&tab===TAB_FILE&&!!currentImmHistoryMar(chart)&&attachTo==='encounter:'+currentImmHistoryEncounter(chart)?.id&&mode==='Copy Original File(s)'}:{})
  const [after, setAfter] = useState(AFTER_ATTACHING[0])
  const [saveChoice, setSaveChoice] = useState(false)

  if (stage === 'list') {
    return <AttachmentListWindow target={attachTo} exported={exported} onAddAttachment={() => setStage('add')} onClose={onClose} />
  }

  return (
    <ModalWindow
      title="Add Attachment"
      onClose={onClose}
      zIndex={zIndex}
      windowStyle={{ width: W, height: H, ['--pb-titlebar-h' as string]: `${TITLEBAR_H}px` }}
    >
      <div
        data-tutorial-id="host.mois.dialog.add-attachment"
        className={SCOPE}
        style={{
          display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0,
          background: 'var(--pb-face)',
          /* c09: the strip stands 5px under the title bar and 5px in from
             either side, and is 23 tall (the selected tab; the other 21) */
          padding: '5px 5px 0',
          ['--pb-tabstrip-h' as string]: '23px',
        }}
      >
        <style>{SCOPED_CSS}</style>
        <PBTabs tabs={[TAB_FORM, TAB_FILE]} active={tab} onChange={setTab} face>
          {tab === TAB_FORM
            ? <AttachFormTab recentLimit={recentLimit} onRecentLimit={setRecentLimit} onPick={setPicked} />
            : <AttachFileTab fileLocation={fileLocation} mode={mode} onMode={setMode} rows={fileRows} onRows={setFileRows} />}
        </PBTabs>

        {tab===TAB_FORM&&isUnpicturedRcdCaseForm(chart,picked,attachTo)&&<div style={{padding:5,fontSize:11}}>This source names the template but does not include its clinical question payload. The captured AIDS Case Report Form excerpt supports local reporting-metadata transcription and Save.</div>}
        {tab===TAB_FORM&&isCihLabNamingExample(picked)&&<div style={{padding:5,fontSize:11}}>Source naming examples only. The export does not supply their approved clinical PDF or test fields; selecting these labels does not create a clinical requisition.</div>}
        {/* --- the window's bottom bar, outside both tabs (c09) --- */}
        <div style={{ position: 'relative', flex: 'none', height: BAR_H, margin: '0 -5px' }}>
          <span className="pb-form__label" style={{ position: 'absolute', left: 5, top: 11 }}>
            After Attaching:
          </span>
          <span style={{ position: 'absolute', left: 84, top: 10, ['--pb-row-h' as string]: '17px' }}>
            <PBSelect
              w={163}
              options={AFTER_ATTACHING}
              value={after}
              data-tutorial-id="host.mois.field.after-attaching"
              onChange={(e) => setAfter(e.target.value)}
            />
          </span>
          <span style={{ position: 'absolute', left: 85, top: 26 }}>
            <PBCheckbox label="Save Choice" checked={saveChoice} onChange={setSaveChoice} />
          </span>
          <span style={{ position: 'absolute', left: 382, top: 17 }}>
            <PBButton
              style={{ width: 75, height: 22, minWidth: 0 }}
              command="add-attachment-ok"
              disabled={tab === TAB_FILE && !fileRows.some(r=>!!r.location) || tab===TAB_FORM&&(!picked||isCihLabNamingExample(picked)||isUnpicturedRcdCaseForm(chart,picked,attachTo))}
              onClick={file}
            >
              Ok
            </PBButton>
          </span>
          <span style={{ position: 'absolute', left: 462, top: 17 }}>
            <PBButton
              style={{ width: 75, height: 22, minWidth: 0 }}
              command="add-attachment-cancel"
              onClick={onClose}
            >
              Cancel
            </PBButton>
          </span>
        </div>
      </div>
    </ModalWindow>
  )
}
