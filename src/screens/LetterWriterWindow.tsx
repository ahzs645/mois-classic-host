import {isOlderCovid,olderCovidLetter} from '../data/cih-covid2020-older-source'
import {e2e267RetainSaved} from '../data/cih-e2e267-source'
import {editPhaseIILetterTable} from '../data/cih-phaseii-letter-table'
import {useRecordSignature} from './ChartBasicsWindows'
import {CihPhaseIILetterSignature} from './CihPhaseIILetterSignature'
import {phaseIILetterRecordKey,phaseIILetterAgeLocked,validPhaseIIConsultation} from '../data/cih-phaseii-letter-source'
import {isPhaseIICompositions} from '../data/cih-phaseii-compositions'
import {PHASEII_LETTER_TEMPLATE,phaseIILetterSource,phaseIILetterExport,phaseIILetterMetadata,phaseIILetterOutcomes,changePhaseIILetterTo} from '../data/cih-phaseii-letter-source'
import {phaseIICarePlanClipboard} from '../data/cih-phaseii-clipboard'
import {useMedRows} from './medication-model'
import {isPostCovidSource,postCovidLetterTaskArgs} from '../data/cih-postcovid-source'
import {isCihPowerChartCarePlanChart,useCihPowerChartCarePlanSource,setCihPowerChartDocumentDiagnosis,setCihPowerChartDocumentType,retainCihPowerChartDocument,CIH_PC_CAREPLAN_NOTE,CIH_PC_CAREPLAN_CODE,CIH_PC_CAREPLAN_CODE_SYSTEM} from '../data/cih-powerchart-careplan-source'
import {CihTemplateMediaDialog,templateMediaOutcomes} from './CihTemplateMedia'
import {CIH_RNC_TEMPLATE,isCihRncChart,cihRncLetterOutcomes,saveCihRncLetter,openCihRncLetter} from '../data/cih-rnc-letter-source'
import {CihRncOrderLetter} from './CihRncOrderLetter'
import {sourceTemplateProfile} from '../data/cih-template-media'
import {cihFallsReferralOutcomes} from '../data/cih-falls-services'
import {CreateTaskDialog} from './CreateTaskDialog'
import {CIH_SDF_POST_TEMPLATE,useCihSdfPostLetter,useCihSdfPostLetters} from '../data/cih-sdf-post-letter'
import {CihSdfPostTreatmentLetter} from './CihSdfPostTreatmentLetter'
import {useWorkspaceStore} from '../data/workspaceStore'
import { UniversalSearchDialog } from './CodeLookupDialogs'
import { cihBlankSelectionOperand,cihFilterLetterRecords,type CihSelectionOperand } from '../data/cih-letter-selection'
import { cihHealthIssueRecords, useCihHealthIssueState } from '../data/cih-health-issues'
import type { MouseEvent as ReactMouseEvent, ReactNode } from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useChartExport, useChartRows } from '../data/chart-records'
import { cihOrders,cihOrderExport, useCihOrderSession } from '../data/cih-order-records'
import { CihProgressNotePicker } from './cih-progress-note-picker'
import { cihLetterRecordList } from '../data/cih-letter-records'
import { carePlanRows, carePlanSnapshotText } from '../data/carePlanRows'
import { useChartSession } from '../data/chartSession'
import {
  CARE_PLAN_TYPES, DOC_TYPE_OF, letterBody, letterHeader, letterOrder, letterTables, setLetterFlow, useLetterFlow,
  type BodyLine, type BodyTable, type LetterDocId, type LetterHeader,
} from '../data/letterFlow'
import {
  FIELD_CATALOGUE, IMPORTED_DOCX_BODY, readLetterClipboard, useAttachedLetters, useOrderResponses,
  type DesignerStart,
} from '../data/letterDocs'
import { MOIS_TODAY } from '../data/patients'
import {
  ADVANCE_SELECTION_BLOCKS, ADVANCE_SELECTION_MODES,
  LETTER_MENUS, LETTER_TOOLBOX, LETTER_WRITER_COMMANDS,
  LW, LW_BANDS, LW_CREATED_ROW, LW_HEADER_GRID, LW_RAIL, LW_SOURCE_ROW,
  LW_STATUS, LW_TOOLBAR,
  TEMPLATE_DESIGN_COMMANDS,
  TEMPLATE_TOOLBOX,
  type LetterCommand, type LetterMenuItem, type LetterMetaRun,
  type SelectionList,
  type ToolboxGroup
} from '../data/letterWriter'
import { usePatient } from '../data/patient-context'
import { registerConfirmCurrent } from '../host/confirmCurrent'
import { useScreenReport } from '../host/screen-state'
import { CihLtssLetter } from './cih-ltss-letter'
import { CIH_LTSS_TEMPLATE, useCihLtssDraft, useCihLtssSaved } from '../data/letterDocs'
import { useEncounterSession } from '../host/encounterArea'
import { CihSignaturePad } from './cih-signature-pad'
import { useSessionState } from '../host/screen-windows'
import {
  PBButton, PBCheckbox, PBGroup, PBInput, PBLookup, PBMenuBar, PBMessageBox, PBRadio, PBSelect, PBStatusBar,
  pbSlug, usePBInstrumentation, type PBMenuBarEntry, type PBMenuItem,
} from '../pb'
import { useOpenWindow } from './areaWindowRegistry'
import { LetterEditorDialog, NewLetterDialog } from './LetterEditorDialogs'
import { TemplateCanvas, TemplatePreviewLines, useTemplateDesign } from './LetterTemplateCanvas'
import { MasterProviderListDialog } from './MasterProviderListDialog'
import { OrderLinkingServiceDialog } from './OrderLinkingServiceDialog'
import { RowContextMenu, type ContextMenuAt } from './RowContextMenu'
import { ModalWindow } from './dialogKit'

/* ============================================================================
   MOIS Letter Writer — the CURRENT FLAT generation.

   "Current" here means the newest of the help-site generations, not a
   capture of the current build: none exists for this window. See the
   CONFIRM-CURRENT notes below.

   Two modes out of one window, because MOIS really does open the same frame
   both ways:

     `letter`   — the letter the Order produced. Six command buttons, the 4+4
                  header field panel, and the six-group toolbox rail.
     `template` — the same frame opened from Administration > Letter Templates
                  to DESIGN a template. Two command buttons (`Save`,
                  `Spelling...`), NO header field panel at all — the format
                  toolbar follows the title band directly — and a completely
                  different rail.

   The two colours this window exists for:

     #ffc09c  salmon, on text populated from the source record. Read-only:
              "these fields are read-only from the top of the Letter Writer to
              encourage users to change the details only from the source
              record (the Order)".
     #bee6f8  blue, on the one field the user may edit here: "this can be
              modified in the Letter Writer by the user and will read
              back/update the Order".

   The header panel's fill is a GRADIENT, #b8d5f3 at the top to #fefeff at the
   bottom, not the flat #c8dcfa a DataWindow header uses. It only grazes
   (199,222,246) about a fifth of the way down.

   Every measurement, and the capture it was taken from, is in
   `data/letterWriter.ts`.
   ========================================================================= */

/* CONFIRM-CURRENT: the help-site captures paint this window's caption cyan
   (#66cbea) over a #f0f0f0 menu bar. Both are the older builds' Windows
   chrome — the accent colour of the Remote Desktop session they were taken
   in, not MOIS's — so the window now takes the current build's title bar and
   menu bar from the kit, like every other window measured off a current
   capture. `LW.titleBar` stays in data/letterWriter.ts as the record of
   what the old captures show. (The window keeps its `pb-window--mois-letter`
   class for anything that needs to find it.) */

/* CONFIRM-CURRENT: the whole window — command row, header panel, toolbox
   rail, menus — is laid out from help-site captures of older builds
   (304687, 303101, 304755) and the 304687 prose; no capture of the current
   build shows it. Its menus are settled in data/letterWriter.ts
   (LETTER_MENUS); the Selection Window from 304687/ba222444b2c6 and
   304687/4b38950212f4. */
registerConfirmCurrent([
  {
    target: { anchor: 'host.mois.dialog.letter-writer' },
    source: 'help-site art. 304687 imgs fe7ad734ae59, cc487e1801e4; menus from 304687 text, older builds',
    check: 'menus Edit-Action (items, separators), command row, header panel colours',
  },
  {
    target: { anchor: 'host.mois.dialog.letter-template' },
    source: 'help-site art. 303101 imgs d273caae2fcd, 57c549923ad1, a885b995b4e8, older builds',
    check: 'rail groups, two-button command row',
  },
  {
    target: { anchor: 'host.mois.dialog.selection-window' },
    source: 'help-site art. 304687 imgs ba222444b2c6, 4b38950212f4, 0f2cd512f237, older builds',
  },
])

const RULE = (colour: string) => (
  <div style={{ height: 1, background: colour, flex: 'none' }} />
)

/* --- the collapse glyph at the right of the command row -------------------
   Measured at x 836-848, y 57-68 in 304687/fe7ad734ae59: a 12x11 double
   chevron. Drawn rather than typed so it keeps its weight. */
function CollapseChevrons() {
  return (
    <svg width="12" height="11" viewBox="0 0 12 11" aria-hidden="true" style={{ flex: 'none' }}>
      <path d="M1 7 L3.5 3.5 L6 7" fill="none" stroke="#3c3c3c" strokeWidth="1.3" />
      <path d="M6 7 L8.5 3.5 L11 7" fill="none" stroke="#3c3c3c" strokeWidth="1.3" />
    </svg>
  )
}

/* --- command row ----------------------------------------------------------
   Six flat buttons at 77/77/87/77/77/77, butted, with the 2px black rule
   between neighbours that two 1px borders make. The kit's own PBCommandRow
   paints every button at MOIS's usual 80.5px Task Bar pitch and its `width`
   prop only raises a minimum, so this row is built from the same classes with
   the measured widths set explicitly.

   The run's left inset is between 0 and 6px across the four captures
   (0 / 5 / 6 / 6); 5 is used here.                                         */
function LetterCommandRow({
  commands, onCommand,
}: {
  commands: LetterCommand[]
  onCommand?: (label: string) => void
}) {
  const host = usePBInstrumentation()
  return (
    <div
      className="pb-cmdrow"
      style={{ height: LW_BANDS.commandRow, background: LW.band, paddingLeft: 5, alignItems: 'center' }}
      data-tutorial-id={host?.anchor('commandrow')}
    >
      {commands.map((c) => {
        /* Distribute... is anchored `letter-distribute`: the Care Plan's own
           command row, behind this window, has a Distribute... of its own.
           The others keep their caption slugs (`save`, `spelling`, …), which
           the existing lessons press. */
        const slug = c.label === 'Distribute...' ? 'letter-distribute' : pbSlug(c.label)
        const button = (
        <PBButton
          key={c.label}
          bare
          className="pb-cmdrow__btn"
          style={{ width: c.width, height: LW_BANDS.commandRow }}
          title={c.hint}
          command={slug}
          onClick={() => onCommand?.(c.label)}
        >
          {c.label}
        </PBButton>
        )
        return c.label === 'Save' ? <span key={c.label} data-tutorial-id="host.mois.command.cih-letter-save" style={{display:'inline-flex'}} onClick={e=>{if(e.target === e.currentTarget) onCommand?.('Save');host?.report('command',{command:'cih-letter-save'})}}>{button}</span> : button
      })}
      <span className="pb-cmdrow__spacer" />
      <span style={{ paddingRight: 8, display: 'flex', alignItems: 'center' }}>
        <CollapseChevrons />
      </span>
    </div>
  )
}

/* --- the Source and Created rows ------------------------------------------
   Both were measured run by run, so each run is placed at its own x rather
   than flowed. The signed indicator (`UNSIGNED`) is #000000 BOLD on this
   window and is NOT a hyperlink — it is a blue link on the classic consult
   variant and on Order Detail, which is why it is not drawn as one here.  */
function MetaRow({ runs, height, anchor }: { runs: LetterMetaRun[]; height: number; anchor: string }) {
  return (
    <div style={{ position: 'relative', height, flex: 'none' }} data-tutorial-id={anchor}>
      {runs.map((r) => (
        <span
          key={r.x}
          data-tutorial-id={r.field ? `host.mois.field.${r.field}` : undefined}
          style={{
            position: 'absolute',
            left: r.x,
            top: '50%',
            transform: 'translateY(-50%)',
            whiteSpace: 'nowrap',
            fontWeight: r.bold ? 700 : 400,
          }}
        >
          {r.text}
        </span>
      ))}
    </div>
  )
}

/* --- the 4+4 header field grid --------------------------------------------
   Left labels at x=17 with their values at x~127; right labels right-aligned
   ending x~490 with their values from x~493. Row pitch 21px.

   Row 3 of the right column is document-type dependent — `Diagnosis:` for a
   referral, `Service Event:` on a service event, `Note:` on a Shared Care
   Plan — so it is read from the document type rather than written in.     */
function HeaderFieldPanel({ header, editable, onSourceChange, onRecipientLookup }: { header: LetterHeader | null; editable?: boolean; onSourceChange?:(label:string,value:string)=>void;onRecipientLookup?:()=>void }) {
  const [type, setType] = useState(header?.right[0]?.value ?? '')
  const cell = (label: string, value: string, side: 'left' | 'right') => (
    <>
      <span
        className="pb-form__label"
        style={{
          height: LW_BANDS.headerRowPitch,
          display: 'flex',
          alignItems: 'center',
          justifyContent: side === 'right' ? 'flex-end' : 'flex-start',
          paddingRight: side === 'right' ? 3 : 0,
          fontWeight: side === 'left' ? 700 : 700,
        }}
      >
        {label}
      </span>
      {onRecipientLookup&&label==='Primary Recipient:'?<PBLookup w="100%" value={value} name="cii-pcp-primary-recipient" fieldId="host.mois.field.cii-pcp-primary-recipient" onDots={onRecipientLookup}/>:editable && !(side === 'right' && label === 'Type:') ? (
        /* the shared-care-plan variant (2070139/5dc6ad4fc232): every header
           field is an edit, the left ones with a "…" lookup */
        <span data-tutorial-id={`host.mois.field.${pbSlug(label)}`} style={{ display: 'flex', alignItems: 'center', height: LW_BANDS.headerRowPitch, paddingRight: 8 }}>
          {side === 'left'
            ? <PBLookup w="100%" value={value} name={pbSlug(label)} fieldId={onSourceChange?'host.mois.field.cih-pc-'+pbSlug(label):undefined} onChange={onSourceChange?v=>onSourceChange(label,v):undefined} />
            : <PBInput w="100%" value={value} readOnly={!!onSourceChange&&label==='Code:'} data-tutorial-id={onSourceChange?'host.mois.field.cih-pc-'+pbSlug(label):undefined} onChange={e=>onSourceChange?.(label,e.target.value)} />}
        </span>
      ) : editable ? (
        <span data-tutorial-id="host.mois.field.type" style={{ display: 'flex', alignItems: 'center', gap: 6, height: LW_BANDS.headerRowPitch }}>
          <PBSelect w={170} options={CARE_PLAN_TYPES} value={onSourceChange?header?.right[0]?.value:type} data-tutorial-id={onSourceChange?'host.mois.field.cih-pc-doc-type':undefined} onChange={(e) => {setType(e.target.value);onSourceChange?.('Type:',e.target.value)}} />
          <span className="pb-form__label" style={{ fontWeight: 700 }}>Date:</span>
          <PBInput w={80} value={header?.date ?? ''} onChange={() => {}} />
        </span>
      ) : (
        <span
          data-tutorial-id={`host.mois.field.${pbSlug(label)}`}
          style={{
            height: LW_BANDS.headerRowPitch,
            display: 'flex',
            alignItems: 'center',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            paddingLeft: 2,
          }}
        >
          {value}
        </span>
      )}
    </>
  )

  const left = header?.left ?? ['Attending:', 'Author:', 'Responsible Org.:', 'Primary Recipient:'].map((label) => ({ label, value: '' }))
  const right = header?.right ?? ['Type:', 'Code:', 'Diagnosis:', 'Copies To:'].map((label) => ({ label, value: '' }))
  return (
    <div
      style={{
        height: LW_BANDS.headerPanel,
        display: 'grid',
        gridTemplateColumns:
          `${LW_HEADER_GRID.labelLeftW}px ${LW_HEADER_GRID.valueLeftW}px `
          + `${LW_HEADER_GRID.labelRightW}px 1fr`,
        gridAutoRows: `${LW_BANDS.headerRowPitch}px`,
        alignContent: 'start',
        paddingLeft: LW_HEADER_GRID.padLeft,
        paddingTop: 6,
        flex: 'none',
        overflow: 'hidden',
      }}
    >
      {[0, 1, 2, 3].map((i) => (
        <span key={i} style={{ display: 'contents' }}>
          {cell(left[i]!.label, left[i]!.value, 'left')}
          {cell(right[i]!.label, right[i]!.value, 'right')}
        </span>
      ))}
    </div>
  )
}

/* --- the populated letter --------------------------------------------------
   `pop` runs carry the #ffc09c salmon wash (populated from the record,
   read-only here), the one `order` run the #bee6f8 blue (the Order's Record
   Report / Comment, which reads back to the Order).

   A table is right-clickable: 303589 "If you wish to delete a row or column
   within a table of data, right-click and choose the 'Delete Row' or
   'Delete Column' option. If you wish to delete the entire table, select the
   entire table … right-click and select 'Cut'." What was removed is kept per
   table title in `edits`. */
export type TableEdit = { rows: number[]; cols: number[]; cut?: boolean }
export type TableCell = { table: string; row: number; col: number }

function LetterPage({ lines, tables, edits, inserts, onTableMenu, selectedTable, onSelectTable }: {
  lines: BodyLine[]
  tables: BodyTable[]
  edits: Record<string, TableEdit>
  inserts: ReactNode
  onTableMenu: (cell: TableCell, event: ReactMouseEvent<HTMLElement>) => void
  selectedTable: string | null
  onSelectTable: (title: string) => void
}) {
  const style = (t: string) => t === 'pop' ? { background: LW.populator }
    : t === 'order' ? { background: LW.orderField }
    : t === 'bold' ? { fontWeight: 700 } : undefined
  return (
    <div style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 13 }}>
      {lines.map((l, i) => (
        <div key={i} style={{ marginBottom: l.gap ?? 0, minHeight: '1.35em', fontSize: l.big ? 20 : undefined }}>
          {l.runs.map((r, j) => (
            <span
              key={j}
              style={style(r.t)}
              data-tutorial-id={r.t === 'order' ? 'host.mois.field.record-report' : undefined}
              contentEditable={r.t === 'order' ? true : undefined}
              suppressContentEditableWarning
            >
              {r.s}
            </span>
          ))}
        </div>
      ))}
      {tables.filter((t) => !edits[t.title]?.cut).map((t) => {
        const e = edits[t.title] ?? { rows: [], cols: [] }
        const cols = t.columns.map((c, j) => [c, j] as const).filter(([, j]) => !e.cols.includes(j))
        return (
          <div
            key={t.title}
            style={{ margin: '18px 0 6px', outline: selectedTable === t.title ? '1px dashed #1d4f91' : undefined }}
            data-tutorial-id={`host.mois.field.table-${pbSlug(t.title)}`}
            onMouseDown={() => onSelectTable(t.title)}
          >
            <div style={{ textDecoration: 'underline', marginBottom: 6 }}>{t.title}</div>
            <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 12 }}>
              <thead><tr>{cols.map(([c, j]) => <th key={c} onContextMenu={(ev) => onTableMenu({ table: t.title, row: -1, col: j }, ev)} style={{ background: LW.tableHead, border: '1px solid #808080', padding: '4px 6px', textAlign: 'left' }}>{c}</th>)}</tr></thead>
              <tbody>
                {t.rows.map((r, i) => [r, i] as const).filter(([, i]) => !e.rows.includes(i)).map(([r, i]) => (
                  <tr key={i} data-tutorial-id={`host.mois.row.letter-table-${pbSlug(t.title)}-${i}`}>
                    {cols.map(([, j]) => (
                      <td key={j} onContextMenu={(ev) => onTableMenu({ table: t.title, row: i, col: j }, ev)} style={{ border: '1px solid #808080', padding: '3px 6px' }}>{r[j]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      })}
      {inserts}
    </div>
  )
}

/* --- header and footer regions (Insert ▸ Header …) ---------------------------
   304687: "First Page Header: Inserts a header on the first page only ·
   Header: Inserts a header which will appear on every page … · Page Number:
   Inserts the page number. This option is available when entering a header
   or a footer." Drawn as a dashed, captioned band the text is typed into —
   the TX Text Control marks its header area the same way (INFERRED). */
export type LetterRegionState = { text: string; first: boolean; pageNumber: boolean }

function LetterRegionBox({ which, region, onText }: {
  which: 'header' | 'footer'
  region: LetterRegionState
  onText: (text: string) => void
}) {
  const label = `${region.first ? 'First Page ' : ''}${which === 'header' ? 'Header' : 'Footer'}`
  return (
    <div data-tutorial-id={`host.mois.field.letter-${which}`} style={{ position: 'relative', border: '1px dashed #7a9cc8', padding: '8px 6px 4px', margin: which === 'header' ? '0 0 14px' : '14px 0 0' }}>
      <span style={{ position: 'absolute', top: -8, left: 6, background: '#fff', color: '#4a6a98', fontSize: 10, padding: '0 3px' }}>{label}</span>
      <div contentEditable suppressContentEditableWarning spellCheck={false} style={{ minHeight: '1.4em', outline: 'none', whiteSpace: 'pre-wrap' }}
        onBlur={(e) => onText(e.currentTarget.textContent ?? '')}>
        {region.text}
      </div>
      {region.pageNumber && <div style={{ textAlign: 'right' }}><span style={{ background: LW.yellow }}>Page 1</span></div>}
    </div>
  )
}

/* --- format toolbar -------------------------------------------------------
   The band is 48px; the capture gives one horizontal sequence of control
   borders, so this is one row. How the controls are distributed VERTICALLY
   inside the 48px was not measured — centring them is inferred.           */
function FormatToolbar({ zoom, onZoom, onControlChars, controlChars }: {
  zoom: string
  onZoom: (z: string) => void
  onControlChars: () => void
  controlChars: boolean
}) {
  const sq = { minWidth: 22, width: 22, height: 22 } as const
  return (
    <div
      className="pb-row"
      style={{
        height: LW_BANDS.formatToolbar,
        background: LW.face,
        gap: 4,
        padding: '0 6px',
        flex: 'none',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      <PBSelect w={78} options={[...LW_TOOLBAR.styles]} />
      <PBSelect w={100} options={[...LW_TOOLBAR.fonts]} />
      <PBSelect w={44} options={[...LW_TOOLBAR.sizes]} />
      <PBButton size="sm" style={{ ...sq, fontWeight: 700 }}>B</PBButton>
      <PBButton size="sm" style={{ ...sq, fontStyle: 'italic' }}>I</PBButton>
      <PBButton size="sm" style={{ ...sq, textDecoration: 'underline' }}>U</PBButton>
      {/* align-left is the pressed one in the capture: a #cce4f7 highlight */}
      <PBButton size="sm" style={{ ...sq, background: '#cce4f7' }} aria-pressed>{'≡'}</PBButton>
      <PBButton size="sm" style={sq}>{'≡'}</PBButton>
      <PBButton size="sm" style={sq}>{'≡'}</PBButton>
      <PBButton size="sm" style={sq}>{'≡'}</PBButton>
      <PBSelect w={56} options={[...new Set([zoom, ...LW_TOOLBAR.zooms])]} value={zoom} onChange={(e) => onZoom(e.target.value)} data-tutorial-id="host.mois.field.letter-zoom" />
      <PBButton size="sm" style={sq}>1.</PBButton>
      <PBButton size="sm" style={sq}>{'•'}</PBButton>
      <PBButton size="sm" style={sq}>{'⇥'}</PBButton>
      <PBButton size="sm" style={sq}>[L]</PBButton>
      <PBButton size="sm" style={{ ...sq, ...(controlChars ? { background: '#cce4f7' } : null) }} aria-pressed={controlChars} onClick={onControlChars}>{'¶'}</PBButton>
    </div>
  )
}

/* The ruler strip between the toolbar and the page. Decorative: the spec
   records that a ruler is there and nothing about its scale. */
function Ruler() {
  return (
    <div
      aria-hidden="true"
      style={{
        height: 16,
        flex: 'none',
        backgroundColor: '#ffffff',
        borderBottom: `1px solid ${LW.ruleSoft}`,
        backgroundImage:
          'repeating-linear-gradient(to right, #9a9a9a 0 1px, transparent 1px 48px)',
        backgroundPosition: '24px bottom',
        backgroundSize: 'auto 6px',
        backgroundRepeat: 'repeat-x',
      }}
    />
  )
}


/* --- the page -------------------------------------------------------------
   The body is a token stream because the colours are the content. */
function GeneratedRecords({ list, detail, sourceTable, onTableMenu }: { list: SelectionList; detail: boolean; sourceTable?:string; onTableMenu?:(cell:{table:string;row:number;col:number},event:ReactMouseEvent<HTMLElement>)=>void }) {
  const columns = list.columns.filter(c => !c.check && !c.link && c.key !== 'clip')
  return <div data-tutorial-id={`host.mois.field.generated-${detail ? 'detail' : 'table'}`} style={{ margin: '10px 0 14px' }}>
    <strong>{list.title}</strong>
    {detail ? list.rows.map((row, i) => <div key={i} style={{ marginTop: 8 }}>
      {columns.map(c => <div key={c.key}><span>{c.header}: </span><span style={{ background: LW.yellow }}>{String(row[c.key] ?? '')}</span></div>)}
      {!columns.some(c => c.key === 'report') && typeof row.report === 'string' && row.report.trim() ? <div style={{ whiteSpace: 'pre-wrap', marginTop: 5 }}>{row.report}</div> : null}
    </div>) : <table style={{ borderCollapse: 'collapse', fontSize: 11 }}>
      <thead><tr>{columns.map((c,j) => <th key={c.key} onContextMenu={sourceTable&&onTableMenu?event=>onTableMenu({table:sourceTable,row:-1,col:j},event):undefined} style={{ background: LW.tableHead, border: '1px solid #808080', padding: '1px 6px' }}>{c.header}</th>)}</tr></thead>
      <tbody>{list.rows.map((row, i) => <tr key={i}>{columns.map((c,j) => <td key={c.key} data-tutorial-id={sourceTable&&list.title==='Measures List'&&i===0&&j===0?'host.mois.field.phaseii-measure-table-cell':undefined} onContextMenu={sourceTable&&onTableMenu?event=>onTableMenu({table:sourceTable,row:i,col:j},event):undefined} style={{ background: LW.yellow, border: '1px solid #808080', padding: '1px 6px' }}>{String(row[c.key] ?? '')}</td>)}</tr>)}</tbody>
    </table>}
    {!detail&&list.rows.filter(row=>row.includeProgressNote===true&&typeof row.report==='string').map(row=><div key={String(row.recordKey)} style={{whiteSpace:'pre-wrap',marginTop:8}}>{String(row.report)}</div>)}
  </div>
}

/** What the rail's Other buttons, Edit ▸ Paste and Table ▸ Insert put in the letter. */
export type LetterInsert =
  | { kind: 'table' | 'detail'; list: SelectionList }
  | { kind: 'text'; source: string; lines: string[] }
  | { kind: 'graph'; svg: string; title: string }
  | { kind: 'signature'; name: string; strokes: string[]; colour: string; width: number }
  | { kind: 'grid'; rows: number; cols: number }

function InsertBlock({ insert, selected, onSelect, sourceTable, onTableMenu }: { insert: LetterInsert; selected: boolean; onSelect: () => void;sourceTable?:string;onTableMenu?:(cell:{table:string;row:number;col:number},event:ReactMouseEvent<HTMLElement>)=>void }) {
  const host=usePBInstrumentation()
  const ring = selected ? { outline: '1px dashed #1d4f91' } : undefined
  if (insert.kind === 'table' || insert.kind === 'detail') {
    return <div style={ring} onMouseDown={onSelect}><GeneratedRecords list={insert.list} detail={insert.kind === 'detail'} sourceTable={sourceTable} onTableMenu={onTableMenu}/></div>
  }
  if (insert.kind === 'text') {
    const caret=insert.source==='cih-consult-to'?'cih-consult-place-to':insert.source==='cih-consult-copies'?'cih-consult-place-copies':null
    return (
      <div data-tutorial-id={caret?`host.mois.command.${caret}`:`host.mois.field.pasted-${insert.source}`} style={{ margin: '10px 0', ...ring }} onMouseDown={onSelect} onClick={caret?()=>{onSelect();host?.report('command',{command:caret})}:undefined}>
        {insert.lines.map((l, i) => <div key={i} style={{ minHeight: '1.3em', whiteSpace: 'pre-wrap' }}>{l}</div>)}
      </div>
    )
  }
  if (insert.kind === 'graph') {
    /* 304699 `6c9a284f…`: the pasted graph sits in the letter as a picture */
    return (
      <div data-tutorial-id="host.mois.field.pasted-graph" style={{ margin: '10px 0', ...ring }} onMouseDown={onSelect}>
        <div style={{ fontSize: 11, color: '#444' }}>{insert.title}</div>
        <div style={{ width: 460, border: '1px solid #888' }} dangerouslySetInnerHTML={{ __html: insert.svg }} />
      </div>
    )
  }
  if (insert.kind === 'signature') {
    return (
      <div data-tutorial-id="host.mois.field.inserted-signature" style={{ margin: '10px 0', ...ring }} onMouseDown={onSelect}>
        <svg width="384" height="80" aria-hidden="true">{insert.strokes.map((p,i)=><polyline key={i} points={p} fill="none" stroke={insert.colour} strokeWidth={insert.width} strokeLinecap="round" strokeLinejoin="round"/>)}</svg>
        <div style={{ borderTop: '1px solid #000', width: 220 }}>{insert.name}</div>
      </div>
    )
  }
  if (insert.kind !== 'grid') return null
  return (
    <table data-tutorial-id="host.mois.field.inserted-table" style={{ borderCollapse: 'collapse', width: '100%', margin: '10px 0', ...ring }} onMouseDown={onSelect}>
      <tbody>
        {Array.from({ length: insert.rows }, (_, r) => (
          <tr key={r}>{Array.from({ length: insert.cols }, (_, c) => <td key={c} contentEditable suppressContentEditableWarning style={{ border: '1px solid #808080', height: 18, padding: '1px 4px' }} />)}</tr>
        ))}
      </tbody>
    </table>
  )
}

/* --- toolbox rail ---------------------------------------------------------
   Panel #f0f0f0, 145px wide, group boxes bordered #dcdcdc, buttons 107x24 on
   a 27px pitch. The rail is the same shape in both modes; only its groups
   change. Every drop-down is controlled from `values`, keyed
   `<group title>` for a `source` group and `<group title>:<label>` for a
   `fields` group, so the template designer's Field list can follow its
   Source.                                                                  */
function RailButton({ label, hint, onClick }: { label: string; hint?: string; onClick?: () => void }) {
  return (
    <PBButton
      title={hint}
      style={{
        width: LW_RAIL.buttonW,
        height: LW_RAIL.buttonH,
        marginBottom: LW_RAIL.buttonPitch - LW_RAIL.buttonH,
        background: LW.btnFace,
        borderColor: LW.btnBorder,
      }}
      command={pbSlug(label)}
      onClick={() => onClick?.()}
    >
      {label}
    </PBButton>
  )
}

function RailGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div data-tutorial-id={`host.mois.group.${pbSlug(title)}`} style={{ marginBottom: 8 }}>
      <PBGroup title={title} style={{ borderColor: LW.groupBorder, padding: '2px 4px 6px' }}>
        {children}
      </PBGroup>
    </div>
  )
}

function ToolboxRail({
  groups, values, onValue, onAction,
}: {
  groups: ToolboxGroup[]
  values: Record<string, string>
  onValue: (key: string, value: string) => void
  onAction: (group: ToolboxGroup, label: string) => void
}) {
  const host = usePBInstrumentation()
  return (
    <div
      data-tutorial-id="host.mois.group.toolbox"
      style={{
        width: LW_RAIL.panelW,
        flex: 'none',
        background: LW.face,
        overflowY: 'auto',
        padding: '6px 0 8px',
      }}
    >
      {groups.map((g) => {
        if (g.kind === 'link') {
          return (
            <div key={g.title} style={{ textAlign: 'center', marginBottom: 8 }}>
              <button
                className="pb-link"
                style={{ color: LW.link }}
                data-tutorial-id={`host.mois.command.${pbSlug(g.label)}`}
                onClick={() => host?.report('command', { command: pbSlug(g.label) })}
              >
                {g.label}
              </button>
            </div>
          )
        }
        if (g.kind === 'source') {
          return (
            <RailGroup key={g.title} title={g.title}>
              <span className="pb-form__label">{g.label}</span>
              {/* a DropDownListBox; no capture shows any of these lists
                  expanded, so their height and sort order are unmeasured */}
              <PBSelect
                w={LW_RAIL.buttonW}
                options={g.title==='Add Detail Report'?g.options.map(value=>({value,label:({'IMAGE DETAIL':'Imaging','ADMISSION DETAIL':'Facility Admissions','CONSULT DETAIL':'Consults','DOCUMENT DETAIL':'Documents','INTERVENTION DETAIL':'Interventions','MEASURE DETAIL':'Measurements','MESSAGE DETAIL':'Messages','PROCEDURE DETAIL':'Procedures','TASK DETAIL':'Tasks'} as Record<string,string>)[value]??value})):g.options}
                value={values[g.title] ?? g.options[0]}
                data-tutorial-id={`host.mois.field.${g.label === 'Source:' ? `${pbSlug(g.title)}-` : ''}${pbSlug(g.label)}`}
                onChange={(e) => onValue(g.title, e.target.value)}
                style={{ marginBottom: 4 }}
              />
              {g.showNote && <div style={{ whiteSpace: 'normal', lineHeight: 1.3, marginBottom: 4 }}>{g.note}</div>}
              <RailButton label={g.button} hint={g.showNote ? undefined : g.note} onClick={() => onAction(g, g.button)} />
            </RailGroup>
          )
        }
        if (g.kind === 'fields') {
          return (
            <RailGroup key={g.title} title={g.title}>
              {g.fields.map((f) => (
                <div key={f.label}>
                  <span className="pb-form__label">{f.label}</span>
                  <PBSelect
                    w={LW_RAIL.buttonW}
                    options={f.options}
                    value={values[`${g.title}:${f.label}`] ?? f.options[0]}
                    data-tutorial-id={`host.mois.field.${pbSlug(g.title)}-${pbSlug(f.label)}`}
                    onChange={(e) => onValue(`${g.title}:${f.label}`, e.target.value)}
                    style={{ marginBottom: 4 }}
                  />
                </div>
              ))}
              <RailButton label={g.button} onClick={() => onAction(g, g.button)} />
            </RailGroup>
          )
        }
        if (g.kind === 'text') {
          return (
            <RailGroup key={g.title} title={g.title}>
              <div style={{ whiteSpace: 'normal', lineHeight: 1.3, marginBottom: 4 }}>{g.text}</div>
              {g.button && <RailButton label={g.button} onClick={() => onAction(g, g.button!)} />}
              {g.note && <div style={{ whiteSpace: 'normal', lineHeight: 1.3 }}>{g.note}</div>}
            </RailGroup>
          )
        }
        return (
          <RailGroup key={g.title} title={g.title}>
            {g.buttons.map((b) => (
              <RailButton key={b.label} label={b.label} hint={b.hint} onClick={() => onAction(g, b.label)} />
            ))}
          </RailGroup>
        )
      })}
    </div>
  )
}

/* ===========================================================================
   The Selection Window — what `Add Table`, `Add Detail` and `Attachments` all
   open (304687/ba222444b2c6 and 304687/4b38950212f4, both 1022x684).

   The first two columns of a RECORD list are headed `Table` and `Detail`;
   only the Attachment List uses `Select`, and carries a second header button
   (`Select All`) and a blue `Open` link per row. The prose in the same
   article calls the first column `Select` for every list; the captures win.

   The right pane is four identical stacked blocks, each with a code lookup, a
   4-way radio group whose default is `All records`, and a checkbox that is
   checked by default.
   ======================================================================== */
export function SelectionWindow({
  list, mode, onContinue, onClose, detailIncludesTable=false, selectActive=false, sourceRowPrefix,
}: {
  mode?:'table'|'detail'
  detailIncludesTable?:boolean
  selectActive?:boolean
  sourceRowPrefix?:string
  list: SelectionList
  onContinue: (rows: SelectionList['rows']) => void
  onClose: () => void
}) {
  const columns=mode?list.columns.filter(c=>!c.check||c.key===mode).map(c=>c.check?{...c,header:'Select'}:c):list.columns
  const [cur, setCur] = useState(0)
  const [rows, setRows] = useState(list.rows)
  const [operands,setOperands]=useState(()=>Array.from({length:ADVANCE_SELECTION_BLOCKS},cihBlankSelectionOperand))
  const [codeLookup,setCodeLookup]=useState<number|null>(null)
  const visibleRows=cihFilterLetterRecords(rows,operands,MOIS_TODAY)
  const lastRangeCell=useRef<{index:number;column:string}|null>(null)
  const pendingRange=useRef<{from:number;to:number;column:string}|null>(null)
  const editOperand=(index:number,patch:Partial<CihSelectionOperand>)=>setOperands(all=>all.map((value,i)=>i===index?{...value,...patch}:value))
  useScreenReport({letterSelectionRows:visibleRows.length,letterSelectionCodeFiltered:operands.some(o=>!!o.code.trim()),letterSelectionDateFiltered:operands.some(o=>o.mode==='Specific date range'||o.mode==='Relative day range'),letterSelectionCountFiltered:operands.some(o=>o.mode==='Specific number of record(s)')})
  const selectAll = (checked: boolean) => {lastRangeCell.current=null;pendingRange.current=null;setRows(all => all.map(row => ({ ...row, ...Object.fromEntries(columns.filter(c => c.check).map(c => [c.key, checked])) })))}
  return (
    <ModalWindow
      title="Selection Window"
      onClose={onClose}
      zIndex={90}
      layerClassName="pb-modal-layer"
      windowStyle={{ width: 'min(1022px, calc(100vw - 40px))', height: 'min(684px, calc(100vh - 60px))' }}
      after={codeLookup!==null?<UniversalSearchDialog onClose={()=>setCodeLookup(null)} onPick={term=>{editOperand(codeLookup,{code:term.code,description:term.term});setCodeLookup(null)}}/>:undefined}
    >
        <div
          data-tutorial-id="host.mois.dialog.selection-window" data-cih-range-selection={detailIncludesTable?'true':undefined}
          style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0 }}
        >
        <div style={{ display: 'flex', flex: '1 1 auto', minHeight: 0, gap: 6, padding: 6 }}>
          {/* ---- left: the record list ---- */}
          <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minWidth: 0 }}>
            <div
              className="pb-band"
              data-tutorial-id={`host.mois.group.${pbSlug(list.title)}`}
            >
              <span>{list.title}</span>
              <span className="pb-band__spacer" />
              {list.selectAll && <PBButton size="sm" onClick={() => selectAll(true)}>Select All</PBButton>}
              {selectActive && <PBButton size="sm" command="wdny-select-active" onClick={()=>setRows(all=>all.map(row=>({...row,table:!row.end})))}>Select Active</PBButton>}
              <PBButton size="sm" command={detailIncludesTable?'wdny-clear-selections':undefined} onClick={() => selectAll(false)}>Clear Selections</PBButton>
            </div>
            <div className="pb-dw" style={{ flex: '1 1 auto', minHeight: 0 }}>
              <div className="pb-dw__scroll">
                <table className="pb-dw__table">
                  <colgroup>
                    <col style={{ width: 13 }} />
                    {columns.map((c) => <col key={c.key} style={{ width: c.width }} />)}
                  </colgroup>
                  <thead>
                    <tr>
                      <th className="pb-dw__gutter" />
                      {columns.map((c) => <th key={c.key}>{c.header}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRows.map((r, i) => (
                      <tr
                        key={i}
                        className={i === cur ? 'is-current' : undefined}
                        onMouseDown={() => setCur(i)}
                      >
                        <td className="pb-dw__gutter" />
                        {columns.map((c) => (
                          <td
                            key={c.key}
                            onClickCapture={detailIncludesTable&&c.check?e=>{const target=e.target;if(!(target instanceof HTMLInputElement)||target.type!=='checkbox')return;const previous=lastRangeCell.current;if(e.shiftKey){target.setAttribute('data-cih-shift','true');pendingRange.current=previous?.column===c.key?{from:Math.min(previous.index,i),to:Math.max(previous.index,i),column:c.key}:null}else{target.removeAttribute('data-cih-shift');pendingRange.current=null}}:undefined}
                            className={c.check ? 'pb-dw__c--center' : undefined}
                            /* the row is wider than a ring should be, so the
                               anchor goes on the check cell, not the row */
                          >
                            {c.check
                              ? (
                                /* the anchor sits on the box itself, so a
                                   replayed click ticks it; the first row also
                                   answers to `…-first` */
                                <PBCheckbox
                                  checked={Boolean(r[c.key])}
                                  tutorialId={sourceRowPrefix?`host.mois.cell.${c.key}-${sourceRowPrefix}-${i}`:i === 0 ? `host.mois.cell.${c.key}-first` : `host.mois.cell.${c.key}-${pbSlug(String(r.date ?? i))}`}
                                  onChange={checked => {const range=pendingRange.current;const ranged=new Set(range&&range.column===c.key?visibleRows.slice(range.from,range.to+1):[]);setRows(all => all.map(row => row === r ||ranged.has(row) ? { ...row, [c.key]: checked, ...(detailIncludesTable&&c.key==='detail'&&checked?{table:true}:{}) } : row));lastRangeCell.current={index:i,column:c.key};pendingRange.current=null}}
                                />
                              )
                              : c.link
                                ? <button className="pb-link">{String(r[c.key] ?? '')}</button>
                                : String(r[c.key] ?? '')}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* ---- right: Advance Selection ---- */}
          <div
            data-tutorial-id="host.mois.group.advance-selection"
            style={{ width: 398, flex: 'none', display: selectActive||detailIncludesTable&&list.title==='Encounter List'?'none':'flex', flexDirection: 'column', minHeight: 0 }}
          >
            <div className="pb-band"><span>Advance Selection</span></div>
            <div className="pb-row" style={{ background: LW.band, padding: '1px 4px', gap: 8, flex: 'none' }}>
              <span style={{ width: 96 }}>Code</span>
              <span>Concept or Code Description</span>
            </div>
            <div style={{ flex: '1 1 auto', minHeight: 0, overflowY: 'auto', background: 'var(--pb-window)', padding: 4 }}>
              {operands.map((operand,b)=><div key={b} style={{borderBottom:`1px solid ${LW.ruleSoft}`,paddingBottom:5,marginBottom:5}}>
                <div className="pb-row" style={{gap:4}}><PBLookup w={96} value={operand.code} onChange={code=>editOperand(b,{code})} onDots={()=>setCodeLookup(b)} fieldId={`host.mois.field.cih-letter-selection-code-${b+1}`} name={`cih-letter-selection-code-${b+1}`}/><PBInput w={272} readOnly value={operand.description??''}/></div>
                {ADVANCE_SELECTION_MODES.map(option=><div key={option.label} style={{paddingLeft:4}}><PBRadio name={`adv-${b}`} label={option.label} checked={operand.mode===option.label} onChange={()=>editOperand(b,{mode:option.label as CihSelectionOperand['mode']})} tutorialId={`host.mois.field.cih-letter-selection-mode-${b+1}-${pbSlug(option.label)}`}/></div>)}
                {operand.mode==='Relative day range'&&<label>Days before current date: <PBInput w={50} value={operand.days} onChange={e=>editOperand(b,{days:e.target.value})} data-tutorial-id={`host.mois.field.cih-letter-selection-days-${b+1}`}/></label>}
                {operand.mode==='Specific date range'&&<div>From: <PBInput w={90} value={operand.from} onChange={e=>editOperand(b,{from:e.target.value})} data-tutorial-id={`host.mois.field.cih-letter-selection-from-${b+1}`}/> To: <PBInput w={90} value={operand.to} onChange={e=>editOperand(b,{to:e.target.value})} data-tutorial-id={`host.mois.field.cih-letter-selection-to-${b+1}`}/></div>}
                {operand.mode==='Specific number of record(s)'&&<label>Number of records: <PBInput w={50} value={operand.count} onChange={e=>editOperand(b,{count:e.target.value})} data-tutorial-id={`host.mois.field.cih-letter-selection-count-${b+1}`}/></label>}
                <PBCheckbox label="If applicable, include report." checked disabled/>
              </div>)}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 19, padding: '6px 0 10px', flex: 'none' }}>
          <PBButton
            className="pb-btn--default"
            style={{ width: 80 }}
            command="continue"
            onClick={() => onContinue(rows)}
          >
            Continue
          </PBButton>
          <PBButton style={{ width: 80 }} command="cancel" onClick={onClose}>
            Cancel
          </PBButton>
        </div>
        </div>
    </ModalWindow>
  )
}


/* ===========================================================================
   The window itself.

   Letter mode adds, beyond the captures above (all from 304687's glossary,
   INFERRED where no capture exists):
     - the seven menus wired: File (Save Letter, Load Template / File…, Page
       Setup…, Print Preview, Print, Print To…, Distribute…, Close), Edit,
       View, Insert (headers, footers, page number, image, object, break),
       Format and Table (screens/LetterEditorDialogs.tsx for their windows);
     - Save writes the letter to its Order as UNDISTRIBUTED
       (data/letterDocs.ts), which is what the Attached Letters window lists;
     - Link to Order raises the Order Linking Service; Spelling… the spell
       checker; the Re-populate buttons refresh the populated fields;
     - Paste Provider Data (the Master Provider List), Paste Patient Data,
       Paste Care Plan, Paste Progress Note and Insert Signature put their
       blocks in the letter;
     - Edit ▸ Paste puts a measurement graph copied with the graph window's
       Options ▸ Copy to Clipboard into the letter (304699);
     - a right-click on a table offers Delete Row / Delete Column / Cut
       (303589).
   Template mode is the designer (screens/LetterTemplateCanvas.tsx).
   ======================================================================== */
export type LetterWriterMode = 'letter' | 'template'

const FIELD_HINT = "Place your cursor in the yellow field you want to remove, then press 'Delete Field'."

export function LetterWriterWindow({
  mode = 'letter',
  documentType,
  raw = false,
  sourceTextBlocksOnly = false,
  onClose,
  onCommand,
  initialTextBlocks,
  onPrint,
  onPrimaryRecipientLookup,onCreateTask,
  providerPasteTargets,
  onProviderPaste,
  supplementalBody, supplementalTextBlocks, onSaved, suppressDefaultBody=false, encounterId, sourceHeader,
  designer,
}: {
  mode?: LetterWriterMode
  /** which document type the header block and title band describe; by
      default, the one the letter in progress was started as */
  documentType?: string
  /** the template as picked, before Letter Setup: header empty, populators
      still yellow — what 303099 `4bb2668b…` shows behind the order prompt */
  raw?: boolean
  /** A source-specific wrapper supplies the entire letter body without chart defaults. */
  sourceTextBlocksOnly?:boolean
  onClose?: () => void
  onCommand?: (label: string) => void
  initialTextBlocks?:{source:string;lines:string[]}[]
  onPrint?:()=>void
  onPrimaryRecipientLookup?:()=>void
  onCreateTask?:()=>void
  suppressDefaultBody?:boolean
  /** Explicit actual same-chart Encounter selected by a source consultation workflow. */
  encounterId?:string
  /** Explicit supplied local routing overrides; the underlying Order stays unchanged. */
  sourceHeader?:{attending?:string;copiesTo?:string;responsibleOrg?:string}
  supplementalBody?:ReactNode
  supplementalTextBlocks?:{source:string;lines:string[]}[]
  onSaved?:(record:import('../data/letterDocs').AttachedLetter)=>unknown
  providerPasteTargets?:readonly ('cih-consult-to'|'cih-consult-copies')[]
  onProviderPaste?:(target:'cih-consult-to'|'cih-consult-copies',name:string)=>void
  /** template mode: which template is being designed, and how it started */
  designer?: DesignerStart
}) {
  const patient = usePatient()
  const pcCareSource=useCihPowerChartCarePlanSource(),pcCare=isCihPowerChartCarePlanChart(patient.chart)
  const template = mode === 'template'
  const [ltssDraft,setLtssDraft]=useCihLtssDraft(patient.chart)
  const [ltssSaved,setLtssSaved]=useCihLtssSaved(patient.chart)
  const encounterSession=useEncounterSession()
  const flow = useLetterFlow()
  const phaseIILetter=isPhaseIICompositions(patient.chart)&&flow.template===PHASEII_LETTER_TEMPLATE&&!template
  const phaseIISource=phaseIILetterSource.use()
  const phaseIIMeds=useMedRows('ltm')
  sourceTextBlocksOnly=sourceTextBlocksOnly||phaseIILetter
  const rnc=isCihRncChart(patient.chart)&&flow.template===CIH_RNC_TEMPLATE
  useEffect(()=>{if(rnc&&(flow.letterId||flow.correctionOf))openCihRncLetter(patient.chart,flow.letterId??flow.correctionOf!,!flow.letterId&&!!flow.correctionOf)},[rnc,flow.letterId,flow.correctionOf,patient.chart])
  const ltss=flow.template===CIH_LTSS_TEMPLATE
  const sdfPost=flow.template===CIH_SDF_POST_TEMPLATE
  const [sdfDraft,setSdfDraft]=useCihSdfPostLetter(patient.chart)
  const [sdfLetters,setSdfLetters]=useCihSdfPostLetters(patient.chart)
  const taskState=useWorkspaceStore()
  const [sdfTaskOpen,setSdfTaskOpen]=useState(false)
  useEffect(()=>{if(sdfPost&&flow.letterId){const restored=sdfLetters.find(record=>record.id===flow.letterId);if(restored)setSdfDraft(restored)}},[sdfPost,flow.letterId])
  const orderSession = useCihOrderSession()
  const sourceData = cihOrderExport(useChartExport(), patient.chart, orderSession)
  const healthState=useCihHealthIssueState()
  const phaseIIData=phaseIILetter?phaseIILetterExport(sourceData,patient.chart,phaseIIMeds):sourceData
  const data=phaseIIData?{...phaseIIData,health_issue:cihHealthIssueRecords(phaseIIData,patient.chart,healthState)}:phaseIIData
  const session = useChartSession(patient.chart)
  const doc = (documentType ?? flow.doc) as LetterDocId
  const header = useMemo(() => {if(template||raw||sourceTextBlocksOnly)return null;const inherited=letterHeader(doc,data,flow);const suppliedHeader=(field:{label:string;value:string})=>field.label==='Attending:'&&sourceHeader?.attending!==undefined?{...field,value:sourceHeader.attending}:field.label==='Copies To:'&&sourceHeader?.copiesTo!==undefined?{...field,value:sourceHeader.copiesTo}:field.label==='Responsible Org.:'&&sourceHeader?.responsibleOrg!==undefined?{...field,value:sourceHeader.responsibleOrg}:field;const base=sourceHeader?{...inherited,left:inherited.left.map(suppliedHeader),right:inherited.right.map(suppliedHeader)}:inherited;if(pcCare&&doc==='care-plan')return {...base,title:'SHARED CARE PLAN'+(pcCareSource.diagnosis?' - '+pcCareSource.diagnosis:''),right:base.right.map(field=>field.label==='Diagnosis:'?{...field,value:pcCareSource.diagnosis}:field.label==='Note:'?{label:'Code:',value:pcCareSource.diagnosis==='ALEXIA'?CIH_PC_CAREPLAN_CODE_SYSTEM+': '+CIH_PC_CAREPLAN_CODE:''}:field.label==='Type:'?{...field,value:pcCareSource.documentType}:field)};return sdfPost?{...base,title:'ENCOUNTER SUMMARY',right:base.right.map((field,index)=>index===0?{...field,value:'ENCOUNTER'}:field),loinc:'LOINC 11488-4',loincName:'- Encounter Summary'}:base}, [data, doc, flow, raw, template, sourceTextBlocksOnly,sdfPost,pcCare,pcCareSource.diagnosis,pcCareSource.documentType,sourceHeader?.attending,sourceHeader?.copiesTo,sourceHeader?.responsibleOrg])
  const lines = useMemo(() => (pcCare&&doc==='care-plan'?(session.snapshots.find(snapshot=>snapshot.note===CIH_PC_CAREPLAN_NOTE)?.text??'').split('\n').map(text=>({runs:[{t:'plain' as const,s:text}]})):header&&!suppressDefaultBody ? letterBody(doc, patient, header) : []), [doc, header, patient,suppressDefaultBody,pcCare,session.snapshots])
  const tables = useMemo(() => {
    if (!header) return []
    if (doc !== 'care-plan') return letterTables(data, {...flow.selected,...Object.fromEntries(Object.keys(flow.recordSelections??{}).map(section=>[section,0]))})
    /* a shared care plan carries the plan itself, section by section */
    const rows = carePlanRows(data, session.tags, patient.chart, encounterSession.session.measureRows)
    return [...new Set(rows.map((r) => r.section))].map((section) => ({
      title: `${section.charAt(0)}${section.slice(1).toLowerCase()}:`,
      columns: ['DATE', 'DESCRIPTION', 'DETAIL'],
      rows: rows.filter((r) => r.section === section).map((r) => [r.date.replace(/\./g, '-'), r.description, r.detail]),
    }))
  }, [data, doc, flow.selected, header, session.tags])
  const openWindow = useOpenWindow()
  /* an inserted table lands at the end of the letter: bring it into view */
  const bodyRef = useRef<HTMLDivElement>(null)
  /* Distribute (F2) on Create Distribution sends the letter, and a sent
     letter's writer closes */
  useEffect(() => {
    if (flow.distributed && !template && !raw) onClose?.()
  }, [flow.distributed, onClose, raw, template])

  const design = useTemplateDesign(designer?.template ?? '', designer)
  const [letters, setLetters] = useAttachedLetters()
  const [, setResponses] = useOrderResponses()

  const [values, setValues] = useState<Record<string, string>>({})
  const [savedSignatures,setSavedSignatures]=useSessionState<Extract<LetterInsert,{kind:'signature'}>[]>(`cih-letter-signatures:${patient.chart}:${letterOrder(data,flow.orderId)?.id_order??flow.responseTo??doc}`,[])
  const restoredLetter=letters.find(letter=>letter.id===(flow.letterId??(rnc?flow.correctionOf:undefined)))
  const phaseIISigned=useRecordSignature(phaseIILetterRecordKey(patient.chart,restoredLetter?.id??'unsaved'),undefined)
  const phaseIIReadOnly=phaseIILetter&&(phaseIISigned||phaseIILetterAgeLocked(patient.chart,restoredLetter,MOIS_TODAY))
  useEffect(()=>{if(!phaseIILetter||!restoredLetter)return;const to=restoredLetter.sourceTextBlocks?.find(b=>b.source==='phaseii-provided-header')?.lines.find(t=>t.startsWith('To: '))?.slice(4);if(to!==undefined)changePhaseIILetterTo(patient.chart,to)},[phaseIILetter,restoredLetter?.id])
  const noteEncounter=restoredLetter?.encounterId??encounterId??(flow.orderId?letterOrder(data,flow.orderId)?.id_encounter:undefined)??encounterSession.activeEncounter??(encounterSession.session.attachTarget?.startsWith('encounter:')?encounterSession.session.attachTarget.slice('encounter:'.length):undefined)
  const progressNotes=noteEncounter?(encounterSession.session.notes[noteEncounter]??(data?.encounter_note??[]).filter(note=>note.id_encounter===noteEncounter).map((note,index)=>({key:note.id_encounter_note??`exported-note-${index+1}`,author:note.str_author??'',text:note.str_note??'',complete:note.str_complete==='Y',createdBy:note.stp_user_create??'',created:note.stp_date_create??'',exported:true,lockedByAuthor:note.str_lock_by_author==='Y',isPrivate:note.isprivate==='Y'}))).filter(note=>!note.isPrivate):[]
  const [inserts, setInsertsRaw] = useState<LetterInsert[]>([...savedSignatures,...(restoredLetter?(restoredLetter.recordBlocks??[]):Object.values(flow.recordSelections??{}).flat()),...(restoredLetter?.noteBlocks??[]).map(block=>({kind:'text' as const,source:`progress-note:${block.key}`,lines:block.lines})),...(phaseIILetter?(restoredLetter?.sourceTextBlocks??[]).filter(block=>block.source==='phaseii-careplan-clipboard'):[]).map(block=>({kind:'text' as const,...block})),...(initialTextBlocks??[]).map(block=>({kind:'text' as const,...block}))])
  const [progressPicker,setProgressPicker]=useState(false)
  const [history, setHistory] = useState<{ past: LetterInsert[][]; future: LetterInsert[][] }>({ past: [], future: [] })
  const setInserts = (next: LetterInsert[]) => { if(phaseIIReadOnly)return;setHistory((h) => ({ past: [...h.past, inserts], future: [] })); setInsertsRaw(next) }
  const [selection, setSelection] = useState<{ list: SelectionList; insert: 'table' | 'detail' | null } | null>(null)
  const [tableEdits, setTableEdits] = useState<Record<string, TableEdit>>({})
  const [selTable, setSelTable] = useState<string | null>(null)
  const [selInsert, setSelInsert] = useState<number | null>(null)
  const [cell, setCell] = useState<TableCell | null>(null)
  const [menuAt, setMenuAt] = useState<ContextMenuAt>(null)
  const [phaseIITablePreviewed,setPhaseIITablePreviewed]=useState(false)
  const [regions, setRegions] = useState<{ header?: LetterRegionState; footer?: LetterRegionState }>({})
  const [dialog, setDialog] = useState<string | null>(null)
  const [message, setMessage] = useState<{ title: string; text: string } | null>(null)
  const [picking, setPicking] = useState<'provider' | 'link-order' | null>(null)
  const [zoom, setZoom] = useState('90%')
  const [outline, setOutline] = useState(false)
  const [controlChars, setControlChars] = useState(false)
  const [repopulated, setRepopulated] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const [printedLetterSaved, setPrintedLetterSaved] = useState(false)
  const [printed, setPrinted] = useState(false)
  const [signatureOpen,setSignatureOpen]=useState(false)
  const [signatureSaved,setSignatureSaved]=useState(false)

  /* the document type and the template picked two windows back, so a lesson
     can check the letter it is grading is the one that was chosen */
  useScreenReport(template
    ? {
      ...templateMediaOutcomes(design.lines,design.saved),cihTemplateFirstPageHeaderSaved:design.saved&&design.firstOnly.header,cihTemplateCloneOriginalPreserved:Boolean(design.cloneOriginalPreserved),
      templateName: 'local-template', templateFields: design.counts.fields, templateTags: design.counts.tags,
      templateHeader: design.counts.header, templateFooter: design.counts.footer, templateSaved: design.saved,
      templateImported: !!design.importedFrom,
    }
    : raw ? {} : {
      ...(rnc?cihRncLetterOutcomes(patient.chart):{}),cihSdfPostLetterSaved:sdfPost&&!!sdfDraft.id&&!sdfDraft.dirty,cihSdfPostLetterEncounterLinked:sdfPost&&!!sdfDraft.id&&!!sdfDraft.target?.startsWith('encounter:'),cihSdfPostLetterMetadataSaved:sdfPost&&!!sdfDraft.id&&!sdfDraft.dirty&&['dentist','visit','signer','contact'].every(field=>!!sdfDraft.fields[field]?.trim()),cihSdfPostLetterTaskLinked:sdfPost&&!!sdfDraft.id&&taskState.tasks.some(task=>task.linkedTo===`Document - record id: ${sdfDraft.id}`&&['PH 1 ADMIN 1 NHA','PH 1 ADMIN 2 NHA','PH 1 ADMIN 3 NHA'].includes(typeof task.user==='string'?task.user:'')&&task.task==='SDF POST TX LETTER- EMAIL TO DENTIST'),ltssLetter:ltss,ltssSaved:ltss&&!!ltssDraft.savedId&&!ltssDraft.dirty,ltssHealthCount:ltssDraft.health.length,ltssGoalsCount:ltssDraft.goals.length,ltssSummaryPresent:!!ltssDraft.summary.trim(),ltssPlannedActionsPresent:!!ltssDraft.plannedActions.trim(),ltssSavedRecords:ltssSaved.length,letterDoc: doc, ...(flow.template ? { letterTemplate: pbSlug(flow.template) } : {}), letterInserts: inserts.length,
      ...cihFallsReferralOutcomes(patient.chart,letters,flow.orderId),letterSaved: saved, letterPrinted: printed, printedLetterSaved: printed && printedLetterSaved, letterSignatureCaptured: inserts.some(i=>i.kind==='signature'&&i.strokes.length>0), letterSignatureSaved: signatureSaved, letterHeader: !!regions.header, letterFooter: !!regions.footer,
      letterGraph: inserts.some((i) => i.kind === 'graph'), letterRepopulated: repopulated,
      letterTablesEdited: Object.keys(tableEdits).length, letterCorrection: !!flow.correctionOf,
      letterProgressNoteUnavailable: message?.title === 'Paste Progress Note' && !progressNotes.length,
      letterSpellingOpen: dialog === 'spelling',
      letterProgressNotes:inserts.filter(insert=>insert.kind==='text'&&insert.source.startsWith('progress-note:')).length,
      letterProgressNotesSaved:restoredLetter?.noteBlocks?.length??0,letterEncounterLinked:!!restoredLetter?.encounterId,
      cihHistoricalLetterOrderLinked:patient.chart==='900149'&&!!restoredLetter?.orderId&&cihOrders(data,patient.chart,orderSession).some(order=>order.id_order===restoredLetter.orderId),
      letterSavedStoppedRecords:!!restoredLetter?.recordBlocks?.some(block=>block.list.rows.some(row=>!!row.resolved||!!row.end||!!row.stopped)),
      letterSavedDetailRecords:!!restoredLetter?.recordBlocks?.some(block=>block.kind==='detail'&&block.list.rows.length>0),
      letterRecordTables:inserts.filter(i=>i.kind==='table').length,letterRecordDetails:inserts.filter(i=>i.kind==='detail').length,letterSavedRecordBlocks:restoredLetter?.recordBlocks?.length??0,
    })
  useEffect(() => {
    const body = bodyRef.current
    if (body && inserts.length && !sourceTextBlocksOnly) body.scrollTop = body.scrollHeight
  }, [inserts.length,sourceTextBlocksOnly])

  const chartMeasures = useChartRows('measures')
  const measures=phaseIILetter?[...encounterSession.session.measureRows,...chartMeasures.filter(r=>!encounterSession.session.measureRows.some(m=>m.id===r.id))]:chartMeasures
  useScreenReport(phaseIILetter?phaseIILetterOutcomes(patient.chart,letters,phaseIIMeds,measures,taskState.tasks):{})
  const documents = useChartRows('documents')
  const chartList = (key:string):SelectionList => {const list=cihLetterRecordList(key,data,measures,documents,patient.chart);return phaseIILetter&&key==='MEASURE LIST'?{...list,columns:[...list.columns,{key:'referenceRange',header:'Reference Range',width:100}],rows:list.rows.map(row=>({...row,referenceRange:''}))}:list}
  useScreenReport(phaseIILetter?{cihPhaseIIMeasureTableOptionsPreviewed:phaseIITablePreviewed,cihPhaseIIMeasureTableSourceUnchanged:measures.length>=3&&inserts.every(i=>i.kind!=='table'||i.list.title!=='Measures List'||i.list.rows.every(row=>measures.some(m=>m.id===row.recordKey)))}:{})

  const author = header?.left.find((f) => f.label === 'Author:')?.value ?? flow.author
  const pasteText = (source: string, text: string[]) => {
    const current=selInsert===null?undefined:inserts[selInsert]
    if(source==='provider-data'&&current?.kind==='text'&&providerPasteTargets?.includes(current.source as 'cih-consult-to'|'cih-consult-copies')){
      setInserts(inserts.map((insert,index)=>index===selInsert?{...current,lines:[...current.lines,...text]}:insert))
      onProviderPaste?.(current.source as 'cih-consult-to'|'cih-consult-copies',text[0]??'')
      return
    }
    setInserts([...inserts, { kind: 'text', source, lines: text }])
  }

  const railAction = (group: ToolboxGroup, label: string) => {
    if(phaseIIReadOnly)return
    if (template) {
      if (label === 'Add Field') design.addField(values['Add Database Field:Source:'] ?? '', values['Add Database Field:Field:'] ?? '')
      if (label === 'Delete Field' && !design.deleteField()) setMessage({ title: 'Remove Field', text: FIELD_HINT })
      if (label === 'Add Tag') design.addTag(values['Add Tag'] ?? '')
      return
    }
    if (label === 'Add Table') {
      const chosen = values[group.title] ?? (group.kind === 'source' ? group.options[0]! : '')
      const key = rnc&&chosen==='REACTION RISKS'?'ALLERGY LIST':chosen
      setSelection({ list: chartList(key), insert: 'table' })
      return
    }
    if (label === 'Add Detail') {
      setSelection({ list: chartList((values[group.title]??(group.kind==='source'?group.options[0]:'MEASURE DETAIL')??'MEASURE DETAIL').replace(/ DETAIL$/,' LIST')), insert: 'detail' })
      return
    }
    if (label === 'Attachments') { setSelection({ list: chartList('ATTACHMENTS'), insert: null }); return }
    if (group.title === 'Re-populate Fields') { setRepopulated(pbSlug(label)); return }
    if (label === 'Paste Provider Data') { setPicking('provider'); return }
    if (label === 'Paste Patient Data') {
      pasteText('patient-data', [
        `${patient.first} ${patient.middle ?? ''} ${patient.last}`.replace(/\s+/g, ' ').toUpperCase(),
        patient.address ?? '', [patient.city, patient.province, patient.postal].filter(Boolean).join(' '),
        `H: ${patient.home ?? ''}  W: ${patient.work ?? ''}  C: ${patient.cell ?? ''}`,
      ].filter((l) => l.trim()))
      return
    }
    if (label === 'Paste Care Plan') {
      pasteText('care-plan', carePlanSnapshotText(carePlanRows(data, session.tags, patient.chart, encounterSession.session.measureRows), patient, MOIS_TODAY, ['HALLIWELL MEDICAL CLINIC']).split('\n'))
      return
    }
    if (label === 'Paste Progress Note') {
      if(!progressNotes.length){setMessage({title:'Paste Progress Note',text:'There is no visible progress note on the encounter this letter was created from.'});return}
      setProgressPicker(true)
      return
    }
    if (label === 'Insert Signature') setSignatureOpen(true)
  }

  const phaseIIOrderOutcomesForWriter=()=>!!flow.orderId&&cihOrders(data,patient.chart,orderSession).some(o=>o.id_order===flow.orderId&&validPhaseIIConsultation(patient.chart,o))
  /* --- Save ------------------------------------------------------------- */
  const saveLetter = () => {
    if(phaseIIReadOnly){setMessage({title:'Read Only',text:'Unsign the current letter to edit it. After seven days, create a new letter instead.'});return}
    if(phaseIILetter&&!phaseIIOrderOutcomesForWriter()){setMessage({title:'Save Letter',text:'Save and select this chart’s actual Consultation Order with the supplied recipient and description.'});return}
    setSaved(true)
    setSignatureSaved(inserts.some(i=>i.kind==='signature'&&i.strokes.length>0))
    setSavedSignatures(inserts.filter((i):i is Extract<LetterInsert,{kind:'signature'}>=>i.kind==='signature'))
    if(ltss){const id=ltssDraft.savedId??`cih-ltss-${ltssSaved.length+1}`;const record={...ltssDraft,savedId:id,dirty:false};setLtssSaved(all=>[...all.filter(x=>x.savedId!==id),record]);setLtssDraft(record);if(ltssDraft.target&&!ltssDraft.savedId)encounterSession.update(s=>({...s,attachments:{...s.attachments,[ltssDraft.target!]:(s.attachments[ltssDraft.target!]??0)+1}}));return}
    if(sdfPost){
      const id=sdfDraft.id??`cih-sdf-post-${patient.chart}-${sdfLetters.length+1}`
      const record={...sdfDraft,id,dirty:false,fields:{...sdfDraft.fields}}
      setSdfLetters(all=>[...all.filter(item=>item.id!==id),record]);setSdfDraft(record)
      setLetters(all=>[{id,chart:patient.chart,orderId:'',date:MOIS_TODAY,author,doc:'misc',type:'ENCOUNTER',note:CIH_SDF_POST_TEMPLATE,status:'UNDISTRIBUTED',template:CIH_SDF_POST_TEMPLATE,encounterId:sdfDraft.target?.startsWith('encounter:')?sdfDraft.target.slice('encounter:'.length):undefined},...all.filter(item=>item.id!==id)])
      if(sdfDraft.target&&!sdfDraft.id)encounterSession.update(values=>({...values,attachments:{...values.attachments,[sdfDraft.target!]:(values.attachments[sdfDraft.target!]??0)+1}}))
      setLetterFlow({letterId:id});return
    }
    if (flow.responseTo) {
      const id = flow.letterId ?? `response-${flow.responseTo}-${Date.now()}`
      setResponses((all) => [
        { id, chart: patient.chart, orderId: flow.responseTo!, date: MOIS_TODAY, author, type: DOC_TYPE_OF[doc], note: header?.title ?? '', status: 'UNDISTRIBUTED', recipient: flow.recipient, correctionOf: flow.correctionOf ?? undefined },
        ...all.filter((r) => r.id !== id),
      ])
      setLetterFlow({ letterId: id })
      return
    }
    const order = (doc === 'referral' || doc === 'consult') && flow.orderId ? letterOrder(data, flow.orderId) : undefined
    const id = flow.letterId ?? `letter-${order?.id_order??'unlinked'}-${Date.now()}`
    const existing = letters.find((l) => l.id === id)
    const rncSections:Record<string,import('../data/cih-letter-records').CihLetterRecordBlock[]>={}
    if(rnc){for(const insert of inserts){if(insert.kind!=='table'&&insert.kind!=='detail')continue;const section=insert.list.title==='Measures List'?'MEASURES':insert.list.title==='Health Issue List'?'HEALTH ISSUES':insert.list.title==='Prescriptions List'?'PRESCRIPTIONS':insert.list.title==='Allergy List'?'ALLERGIES':undefined;if(section)(rncSections[section]??=[]).push(insert)}if(!order||!saveCihRncLetter(patient.chart,order.id_order!,id,rncSections,flow.correctionOf??undefined)){setSaved(false);setMessage({title:'Save Letter',text:'Save and select this chart’s own Order before saving the RN(C) local draft.'});return}}
    const savedRecord:import('../data/letterDocs').AttachedLetter={
        ...(pcCare&&doc==='care-plan'?{diagnosis:pcCareSource.diagnosis,...(pcCareSource.diagnosis==='ALEXIA'?{codeSystem:CIH_PC_CAREPLAN_CODE_SYSTEM,code:CIH_PC_CAREPLAN_CODE}:{})}:{}),
        id, chart: patient.chart, orderId: order?.id_order??'', date: existing?.date ?? MOIS_TODAY, author, doc, type: DOC_TYPE_OF[doc],
        note:pcCare&&doc==='care-plan'?flow.note:order?.str_description ?? order?.str_code_term ?? '', status: 'UNDISTRIBUTED', template: flow.template,
        recipient:flow.recipient,attending:header?.left.find(field=>field.label==='Attending:')?.value,
        correctionOf: flow.correctionOf ?? undefined,
        recordBlocks:inserts.flatMap(insert=>insert.kind==='table'||insert.kind==='detail'?[insert]:[]),
        sourceTextBlocks:phaseIILetter?[...phaseIILetterMetadata(patient.chart),...inserts.flatMap(insert=>insert.kind==='text'&&insert.source==='phaseii-careplan-clipboard'?[{source:insert.source,lines:[...insert.lines]}]:[])]:pcCare&&doc==='care-plan'?[{source:'cih-powerchart-careplan',lines:[session.snapshots.find(snapshot=>snapshot.note===CIH_PC_CAREPLAN_NOTE)?.text??'',pcCareSource.diagnosis]}]:supplementalTextBlocks?structuredClone(supplementalTextBlocks):existing?.sourceTextBlocks,
        encounterId:noteEncounter??undefined,noteBlocks:inserts.flatMap(insert=>insert.kind==='text'&&insert.source.startsWith('progress-note:')?[{key:insert.source.slice('progress-note:'.length),lines:insert.lines}]:[]),
      }
    setLetters(all=>[savedRecord,...all.filter(letter=>letter.id!==id)])
    setPrintedLetterSaved(printed && !!existing)
    e2e267RetainSaved(patient,savedRecord)
    if(pcCare&&doc==='care-plan')retainCihPowerChartDocument(patient.chart,savedRecord)
    onSaved?.(savedRecord)
    if(noteEncounter&&!existing){const target=`encounter:${noteEncounter}`;encounterSession.update(values=>({...values,attachments:{...values.attachments,[target]:(values.attachments[target]??0)+1}}))}
    setLetterFlow({ letterId: id, orderId: order?.id_order??null })
  }

  const command = (label: string) => {
    if(phaseIILetter)setMenuAt(null)
    if (template) {
      if (label === 'Save') design.save()
      if (label === 'Spelling...') setDialog('spelling')
      onCommand?.(label)
      return
    }
    if (label === 'Distribute...') {if(phaseIILetter){setMessage({title:'Local draft',text:'The source exercise retains a local letter and PCA task. No fax, print or external distribution is performed.'});return}openWindow('create-distribution', { doc })}
    if (label === 'Create Task'&&onCreateTask){onCreateTask();return}
    if (label === 'Create Task') {if(isOlderCovid(patient.chart)){const actual=olderCovidLetter(patient.chart);if(!actual||actual.id!==flow.letterId){setMessage({title:'Save Letter',text:'Save this exact same-Encounter no-Order local consult before linking its Task.'});return}openWindow('create-task',{chart:patient.chart,patient:patient.full,linkedTo:'Document - record id: '+actual.id,assigneeOptions:['COORD']})}else if(phaseIILetter){const actual=letters.find(l=>l.id===flow.letterId&&l.chart===patient.chart&&l.template===PHASEII_LETTER_TEMPLATE);if(!actual){setMessage({title:'Save Letter',text:'Save the actual local letter before linking its task.'});return}openWindow('create-task',{chart:patient.chart,patient:`${patient.last}, ${patient.first}`,linkedTo:'Document - record id: '+actual.id})}else if(isPostCovidSource(patient.chart)){const task=postCovidLetterTaskArgs(patient.chart,flow.letterId,letters);if(!task){setMessage({title:'Save Letter',text:'Save this chart’s programme letter with the actual Order and provided external recipient before linking its administrative task.'});return}openWindow('create-task',task)}else if(sdfPost){if(!sdfDraft.id){setMessage({title:'Save Letter',text:'Save the local draft before linking its task.'});return}setSdfTaskOpen(true)}else openWindow('create-task',{chart:patient.chart,linked:header?.title})}
    if (label === 'Create Message') openWindow('create-message', { chart: patient.chart, linked: header?.title })
    if (label === 'Save') saveLetter()
    if (label === 'Link to Order') setPicking('link-order')
    if (label === 'Spelling...') {setDialog('spelling');if(phaseIILetter)phaseIILetterSource.set(s=>({...s,spellPreviewed:true}))}
    onCommand?.(label)
  }

  /* --- the menus -------------------------------------------------------- */
  const tableAct = (a: string) => {
    if(phaseIIReadOnly)return
    const t = cell?.table ?? selTable
    if (!t) return
    if(phaseIILetter&&t.startsWith('phaseii-insert-')){const next=editPhaseIILetterTable(inserts,Number(t.slice('phaseii-insert-'.length)),cell?.row??-1,cell?.col??-1,a);if(next)setInserts(next);return}
    const e = tableEdits[t] ?? { rows: [], cols: [] }
    if (a === 'delete-table' || a === 'cut') setTableEdits({ ...tableEdits, [t]: { ...e, cut: true } })
    if (a === 'delete-row' && cell && cell.row >= 0) setTableEdits({ ...tableEdits, [t]: { ...e, rows: [...e.rows, cell.row] } })
    if (a === 'delete-column' && cell) setTableEdits({ ...tableEdits, [t]: { ...e, cols: [...e.cols, cell.col] } })
    if (a === 'select-table') setSelTable(t)
  }
  const act = (a: string) => {
    if(phaseIIReadOnly&&!['close','page-view','outline-view','control-characters'].includes(a)&&!a.startsWith('zoom-')){setMessage({title:'Read Only',text:'This source letter is read-only. Unsign it before editing; after seven days create a new letter.'});return}
    if (a.startsWith('zoom-')) { setZoom(`${a.slice(5)}%`); return }
    switch (a) {
      case 'save': command('Save'); return
      case 'distribute': command('Distribute...'); return
      case 'link-to-order': command('Link to Order'); return
      case 'create-message': command('Create Message'); return
      case 'create-task': command('Create Task'); return
      case 'close': onClose?.(); return
      case 'page-view': setOutline(false); return
      case 'outline-view': setOutline(true); return
      case 'control-characters': setControlChars((v) => !v); return
      case 'undo': {
        const prev = history.past[history.past.length - 1]
        if (!prev) return
        setHistory((h) => ({ past: h.past.slice(0, -1), future: [inserts, ...h.future] }))
        setInsertsRaw(prev)
        return
      }
      case 'redo': {
        const next = history.future[0]
        if (!next) return
        setHistory((h) => ({ past: [...h.past, inserts], future: h.future.slice(1) }))
        setInsertsRaw(next)
        return
      }
      case 'cut':
      case 'delete':
        if (template) {
          if (design.removeSelected() === 'field') setMessage({ title: 'Remove Field', text: FIELD_HINT })
          return
        }
        if (selInsert !== null) { setInserts(inserts.filter((_, i) => i !== selInsert)); setSelInsert(null); return }
        tableAct('cut')
        return
      case 'paste': {
        if(phaseIILetter){const copied=phaseIICarePlanClipboard(patient.chart);if(copied)pasteText('phaseii-careplan-clipboard',copied.split('\n'));return}
        const clip = readLetterClipboard()
        if (clip && !template) setInserts([...inserts, { kind: 'graph', svg: clip.svg, title: clip.title }])
        return
      }
      case 'header':
      case 'first-page-header':
      case 'footer':
      case 'first-page-footer': {
        const which = a.endsWith('header') ? 'header' : 'footer'
        const first = a.startsWith('first')
        if (template) design.insertRegion(which, first)
        else setRegions((r) => ({ ...r, [which]: { text: r[which]?.text ?? '', pageNumber: r[which]?.pageNumber ?? false, first } }))
        return
      }
      case 'page-number':
        if (template) design.pageNumber()
        else setRegions((r) => (r.footer && !r.header
          ? { ...r, footer: { ...r.footer, pageNumber: true } }
          : { ...r, header: { text: r.header?.text ?? '', first: r.header?.first ?? false, pageNumber: true } }))
        return
      default:
        tableAct(a)
    }
  }
  const toItems = (items: LetterMenuItem[]): PBMenuItem[] => items.map((it) => (it.sep ? { sep: true } : {
    label: it.label,
    key: it.key,
    menu: it.menu ? toItems(it.menu) : undefined,
    onSelect: it.menu ? undefined : () => { if (it.window) setDialog(it.window); else if (it.act) act(it.act) },
  }))
  const menus: PBMenuBarEntry[] = LETTER_MENUS.map((m) => ({ label: m.label, menu: m.menu ? toItems(m.menu) : undefined }))

  const railGroups: ToolboxGroup[] = template
    ? TEMPLATE_TOOLBOX.map((g) => (g.kind === 'fields'
      ? { ...g, fields: g.fields.map((f) => (f.label === 'Field:' ? { ...f, options: ['', ...(FIELD_CATALOGUE[values['Add Database Field:Source:'] ?? ''] ?? [])] } : f)) }
      : g))
    : rnc?LETTER_TOOLBOX.map(group=>group.kind==='source'&&group.label==='Table Source:'?{...group,options:[...group.options,'REACTION RISKS']}:group):LETTER_TOOLBOX

  const status = [
    ...LW_STATUS.map((c) => ({ text: '', width: c.width })),
    { text: '', grow: true },
    /* the right-hand zoom widgets, from x=647: fit-page icons, - slider +, 90% */
    { text: <span className="pb-row" style={{ gap: 6 }}><span>{'⊟'}</span><span>{'⊖'}</span><span>{'—'}</span><span>{'⊕'}</span><span>{zoom}</span></span>, width: 150 },
  ]
  const zoomFactor = (parseInt(zoom, 10) || 90) / 90

  return (
    <ModalWindow
      title="MOIS - Letter Writer"
      windowClassName="pb-window--mois-letter"
      child={false}
      controls
      onClose={() => onClose?.()}
      zIndex={80}
      windowStyle={{
        /* 1009 outer = 1007 client inside the frame's 1px borders, which
           leaves the left column at exactly the measured 856 once the
           rail's 1 + 5 + 145 is taken off. Height from the 766px capture. */
        width: 'min(1009px, calc(100vw - 30px))',
        height: 'min(768px, calc(100vh - 50px))',
      }}
      after={<>
        {sdfTaskOpen&&<CreateTaskDialog args={{chart:patient.chart,patient:patient.full,linkedTo:`Document - record id: ${sdfDraft.id}`,assigneeOptions:['PH 1 ADMIN 1 NHA','PH 1 ADMIN 2 NHA','PH 1 ADMIN 3 NHA']}} close={()=>setSdfTaskOpen(false)} open={openWindow}/>}
        {selection && (
          <SelectionWindow sourceRowPrefix={phaseIILetter?'phaseii':undefined}
            list={selection.list}
            mode={selection.insert??undefined}
            onContinue={(rows) => {
              if (selection.insert) {
                const kind = selection.insert
                const selected = rows.filter(row => row[kind])
                if (selected.length) setInserts([...inserts, { kind, list: { ...selection.list, rows: selected } }])
              }
              setSelection(null)
            }}
            onClose={() => setSelection(null)}
          />
        )}

        {dialog === 'new-letter' && (
          <NewLetterDialog
            onClose={() => setDialog(null)}
            onContinue={(choice) => {
              setDialog(null)
              if (template) {
                if (choice.option === 'file') design.load(IMPORTED_DOCX_BODY)
                if (choice.option === 'template' && choice.template) design.loadTemplate(choice.template)
                if (choice.option === 'blank') design.load({ lines: [{ region: 'body', tokens: [] }] })
                return
              }
              if (choice.option === 'template' && choice.template) setLetterFlow({ template: choice.template })
              if (choice.option === 'file') pasteText('file', IMPORTED_DOCX_BODY.lines.map((l) => l.tokens.map((t) => t.s).join('')))
            }}
          />
        )}
        {dialog&&template&&sourceTemplateProfile.get().enabled&&['insert-image','insert-object','image-attributes'].includes(dialog)&&<CihTemplateMediaDialog id={dialog as 'insert-image'|'insert-object'|'image-attributes'} selected={design.selectedMedia} onClose={()=>setDialog(null)} onSave={m=>dialog==='image-attributes'?design.updateMedia(m):design.addMedia(m)}/>}
        {dialog && dialog !== 'new-letter' && !(template&&sourceTemplateProfile.get().enabled&&['insert-image','insert-object','image-attributes'].includes(dialog)) && (
          <LetterEditorDialog
            id={dialog}
            onClose={() => setDialog(null)}
            onOk={() => {
              if (dialog === 'insert-table') setInserts([...inserts, { kind: 'grid', rows: 2, cols: 3 }])
              if (dialog === 'print') {if(phaseIILetter){phaseIILetterSource.set(s=>({...s,printAttempted:true}));setMessage({title:'DO NOT PRINT in training',text:'The source training letter is retained locally; no print output is sent.'})}else{setPrinted(true);onPrint?.()}}
            }}
          />
        )}
        {picking === 'provider' && (
          <MasterProviderListDialog
            onClose={() => setPicking(null)}
            onPick={(name, row) => {
              setPicking(null)
              pasteText('provider-data', [name, String(row.address ?? row.city ?? ''), [row.primary && `Ph ${row.primary}`, row.fax && `Fax ${row.fax}`].filter(Boolean).join('  ')].filter(Boolean) as string[])
            }}
          />
        )}
        {picking === 'link-order' && (
          <OrderLinkingServiceDialog onClose={() => setPicking(null)} onLink={() => setPicking(null)} />
        )}
        {design.prompt && (
          <PBMessageBox title="Field Properties" buttons={[{ label: 'OK', value: 'ok', default: true, command: 'field-prompt-ok' }]} onClose={() => design.setPrompt(null)}>
            [{design.prompt}] — MOIS fills this field when the letter is created. If the value cannot be found, you will be prompted with a selection list.
          </PBMessageBox>
        )}
        {message && (
          <PBMessageBox title={message.title} buttons={[{ label: 'OK', value: 'ok', default: true, command: 'letter-message-ok' }]} onClose={() => setMessage(null)}>
            {message.text}
          </PBMessageBox>
        )}
      </>}
    >
        <div
          data-tutorial-id={template ? 'host.mois.dialog.letter-template' : 'host.mois.dialog.letter-writer'}
          style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0 }}
        >
        <PBMenuBar items={menus} />

        <div style={{ display: 'flex', flex: '1 1 auto', minHeight: 0 }}>
          {/* ---- left column: the document and everything above it ---- */}
          <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minWidth: 0 }}>
            {RULE(LW.rule)}
            <LetterCommandRow
              commands={template ? TEMPLATE_DESIGN_COMMANDS : LETTER_WRITER_COMMANDS}
              onCommand={command}
            />
            {RULE(LW.rule)}

            {/* the bold document-title band, text from x=12 */}
            <div
              data-tutorial-id="host.mois.field.document-title"
              style={{
                height: LW_BANDS.docTitle,
                flex: 'none',
                background: LW.band,
                display: 'flex',
                alignItems: 'center',
                paddingLeft: 12,
                fontWeight: 700,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
              }}
            >
              {template ? 'LETTER TEMPLATE' : header?.title ?? (DOC_TYPE_OF[doc] === 'CONSULTATION' ? 'CONSULT NOTE' : doc === 'referral' ? 'REFERRAL NOTE' : DOC_TYPE_OF[doc])}
            </div>
            {RULE(LW.rule)}

            {/* Template-design mode has NO header field panel: the format
                toolbar follows the title band directly (303101). */}
            {!template && (
              <>
                <div
                  style={{
                    flex: 'none',
                    background: `linear-gradient(to bottom, ${LW.headerTop}, ${LW.headerBottom})`,
                  }}
                >
                  <HeaderFieldPanel header={header} onRecipientLookup={onPrimaryRecipientLookup} editable={doc === 'care-plan'} onSourceChange={pcCare&&doc==='care-plan'?(label,value)=>{if(label==='Author:')setLetterFlow({author:value});if(label==='Primary Recipient:')setLetterFlow({recipient:value});if(label==='Diagnosis:')setCihPowerChartDocumentDiagnosis(patient.chart,value);if(label==='Type:')setCihPowerChartDocumentType(patient.chart,value)}:undefined} />
                  {RULE(LW.ruleSoft)}
                  <MetaRow
                    runs={LW_SOURCE_ROW.map(r => ({ ...r, text: !header ? (r.field || r.text.startsWith('- ') ? '' : r.text)
                      : r.field === 'record-date' ? header.date
                      : r.field === 'loinc' ? header.loinc
                      : r.text.startsWith('- ') ? header.loincName
                      : r.text }))}
                    height={LW_BANDS.sourceRow}
                    anchor="host.mois.field.source-row"
                  />
                  {RULE(LW.ruleSoft)}
                  <MetaRow
                    runs={LW_CREATED_ROW.map(r => ({ ...r, text: !header ? (r.field ? '' : r.text)
                      : r.field === 'created' ? header.created
                      : r.field === 'last-modified' ? `Last Modified: ${header.created}`
                      : r.text }))}
                    height={LW_BANDS.createdRow}
                    anchor="host.mois.field.created-row"
                  />
                </div>
                {RULE(LW.rule)}
              </>
            )}

            <FormatToolbar zoom={zoom} onZoom={setZoom} controlChars={controlChars} onControlChars={() => setControlChars((v) => !v)} />
            <Ruler />

            <div
              ref={bodyRef}
              data-tutorial-id="host.mois.field.letter-body"
              onBeforeInput={event=>{if(phaseIIReadOnly)event.preventDefault()}}
              style={{
                flex: '1 1 auto',
                minHeight: 0,
                overflow: 'auto',
                position: 'relative',
                background: outline ? '#ffffff' : '#d4d4d4',
                padding: outline ? 0 : '14px 20px',
                lineHeight: 1.35,
              }}
            >
              <div
                style={{
                  zoom: zoomFactor,
                  background: '#ffffff',
                  minHeight: outline ? '100%' : 640,
                  padding: outline ? '14px 20px' : '30px 40px',
                  boxShadow: outline ? undefined : '0 0 0 1px #8a8a8a, 2px 2px 3px rgba(0,0,0,.25)',
                }}
              >
                {template ? <TemplateCanvas design={design} controlChars={controlChars} />
                  : rnc?<CihRncOrderLetter recordBlocks={Object.fromEntries(['MEASURES','HEALTH ISSUES','PRESCRIPTIONS','ALLERGIES'].map(section=>[section,inserts.flatMap(insert=>((insert.kind==='table'||insert.kind==='detail')&&insert.list.title===({MEASURES:'Measures List','HEALTH ISSUES':'Health Issue List',PRESCRIPTIONS:'Prescriptions List',ALLERGIES:'Allergy List'} as Record<string,string>)[section])?[insert]:[])]))}/>: sdfPost?<><CihSdfPostTreatmentLetter/>{inserts.map((entry,index)=><InsertBlock key={index} insert={entry} selected={selInsert===index} onSelect={()=>setSelInsert(index)}/>)}</>:ltss ? <CihLtssLetter/> : raw
                    ? <TemplatePreviewLines />
                    : (
                      <>
                        {regions.header && <LetterRegionBox which="header" region={regions.header} onText={(text) => setRegions((r) => ({ ...r, header: { ...r.header!, text } }))} />}
                        <LetterPage
                          lines={lines}
                          tables={tables}
                          edits={tableEdits}
                          selectedTable={selTable}
                          onSelectTable={(t) => { setSelTable(t); setSelInsert(null) }}
                          onTableMenu={(c, ev) => {
                            ev.preventDefault()
                            const box = bodyRef.current!.getBoundingClientRect()
                            setCell(c)
                            setSelTable(c.table)
                            setMenuAt({ x: ev.clientX - box.left + bodyRef.current!.scrollLeft, y: ev.clientY - box.top + bodyRef.current!.scrollTop })
                          }}
                          inserts={inserts.map((entry, i) => (
                            <InsertBlock key={i} insert={entry} selected={selInsert === i} onSelect={() => { setSelInsert(i); setSelTable(null) }} sourceTable={phaseIILetter?'phaseii-insert-'+i:undefined} onTableMenu={phaseIILetter?(c,event)=>{event.preventDefault();const box=bodyRef.current!.getBoundingClientRect();setCell(c);setSelTable(c.table);setMenuAt({x:event.clientX-box.left+bodyRef.current!.scrollLeft,y:event.clientY-box.top+bodyRef.current!.scrollTop});if(entry.kind==='table'&&entry.list.title==='Measures List')setPhaseIITablePreviewed(true)}:undefined}/>
                          ))}
                        />
                        {phaseIILetter&&<div>{restoredLetter&&<CihPhaseIILetterSignature letter={restoredLetter}/>}<b>{PHASEII_LETTER_TEMPLATE}</b><label>To: <PBInput data-tutorial-id="host.mois.field.phaseii-letter-to" value={phaseIISource.to} readOnly={phaseIIReadOnly} onChange={e=>changePhaseIILetterTo(patient.chart,e.target.value)}/></label><p>Subject: HOUSING AND FINANCE</p><p>Template clinical body unprovided — local incomplete draft.</p></div>}
                        {supplementalBody}
                        {regions.footer && <LetterRegionBox which="footer" region={regions.footer} onText={(text) => setRegions((r) => ({ ...r, footer: { ...r.footer!, text } }))} />}
                      </>
                    )}
              </div>
              <RowContextMenu
                at={menuAt}
                onClose={() => setMenuAt(null)}
                items={[
                  { label: 'Delete Row', disabled: !cell || cell.row < 0, onSelect: () => tableAct('delete-row') },
                  { label: 'Delete Column', onSelect: () => tableAct('delete-column') },
                  { sep: true },
                  { label: 'Cut', onSelect: () => tableAct('cut') },
                ]}
              />
            </div>
          </div>

          {/* ---- the rail: 1px #646464 rule, #c8c8c8 splitter, #f0f0f0 panel */}
          <div style={{ width: 1, flex: 'none', background: LW.rule }} />
          <div style={{ width: 5, flex: 'none', background: LW.ruleSoft }} />
          <ToolboxRail
            groups={railGroups}
            values={values}
            onValue={(key, value) => setValues((v) => ({
              ...v,
              [key]: value,
              /* a new Source empties the Field it filtered */
              ...(key === 'Add Database Field:Source:' ? { 'Add Database Field:Field:': '' } : {}),
            }))}
            onAction={railAction}
          />
        </div>

        {signatureOpen&&<CihSignaturePad onClose={()=>setSignatureOpen(false)} onAccept={(strokes,colour,width)=>{setInserts([...inserts,{kind:'signature',name:author,strokes,colour,width}]);setSaved(false);setSignatureSaved(false)}}/>}
        {progressPicker&&<CihProgressNotePicker notes={progressNotes} onClose={()=>setProgressPicker(false)} onPick={note=>{pasteText(`progress-note:${note.key}`,['Progress Notes:',...note.text.split(/\r\n?|\n/)]);setSaved(false)}}/>}
        <PBStatusBar cells={status} />
        </div>
    </ModalWindow>
  )
}
