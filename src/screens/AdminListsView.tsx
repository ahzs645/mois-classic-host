import { useState, type ReactNode } from 'react'
import { useCodeRecords, useStoredList } from './adminSession'
import { UniversalSearchDialog } from './CodeLookupDialogs'
import { CIH_REFERENCE_SETS_KEY, CIH_LOOKUP_SETTINGS_KEY } from '../data/cih-administration-session'
import { ToggleCell } from './AdminExchangeKit'
import {
  PBBand, PBButton, PBCheckbox, PBCommandRow, PBDataWindow, PBInput, PBLookup, PBSelect, PBTextArea,
  PBViewHeader, pbSlug, usePBInstrumentation,
  type PBColumn,
} from '../pb'
import {
  BENEFIT_SERVICES, BENEFIT_SOURCES, CHART_SUMMARIES, CHART_SUMMARY_COMMANDS, CODE_SOURCES,
  GENERIC_MANAGED_LIST, LOOKUP_CODE_SYSTEMS, LOOKUP_COMMANDS, LOOKUP_REFERENCE_SETS, LOOKUP_SETTINGS,
  MANAGED_LISTS, PROMPT_LISTS, REFERENCE_SETS, REFERENCE_SET_COMMANDS, SELECTION_LISTS,
  SERVICE_CODE_WINDOW, SNIPPETS, SNIPPET_COMMANDS, SUMMARY_SECTIONS, TEXT_LABELS, TEXT_LABEL_BODY,
  TEXT_LABEL_COMMANDS,
  type AdminColumn, type AdminRow, type ManagedList,
} from '../data/adminLists'
import { MOIS_TODAY, hhmm } from '../data/clock'
import { SESSION_LOGIN } from '../data/session'
import { filterKind, pbColour, saveSummary, savedSummary, type ConfigSection } from '../data/chartSummaryConfig'
import { useScreenReport } from '../host/screen-state'
import { AdminLanding } from './AdminLandingViews'
import { CodesetManagementView } from './CodesetManagementViews'
import { ModalWindow } from './dialogKit'
import { DialogFooter, FormLabel, FormLine, SectionCaption, footerButtons } from './formKit'
import { FilterStrip, useRecordList, useTickSet } from './listKit'

/* ============================================================================
   Administration list windows with no Clinic Management twin:

     Prompt / Selection List Mgt ▸ Prompt Lists      Prompt List Management
                                  ▸ Selection Lists  Selection List Management
                                  ▸ Text / Labels    Text / Label List
                                  ▸ Snippet          Snippet List
     Configuration ▸ Chart Summaries                  Chart Summary Configuration
     Codeset Management ▸ Reference Sets              Code Reference Sets
                        ▸ Lookup Settings             Code Lookup Configuration

   and the editors they open: the Selection List Manager, the Service Code
   Prompt Management Window, the Benefit Source List / New Benefit Source /
   Benefit Source Detail run, and Configure Code Lookup Setting. Every window
   is transcribed from the capture its data block in `data/adminLists.ts`
   cites; none of them has patient context.

   Behaviour is kept minimal but real: New Record adds a row and makes it
   current, Delete Record removes the current one, Save stamps the footer
   where the window has one, and Close Window shuts the sheet (`onClose`).

   Reported to the frame: `host.screen.row` (the current row's anchor id),
   `host.screen.rows` (how many rows the list holds), `host.screen.saved`,
   and `host.dialog` for whichever editor is open.
   ========================================================================= */

const cx = (...v: (string | false | undefined | null)[]) => v.filter(Boolean).join(' ')

/** yy.mm.dd hh:mm — the footer stamp format (`f183bf64…`: 09.07.04 19:53). */
function stamp(): string {
  return `${MOIS_TODAY.slice(2)}  ${hhmm()}`
}

const rgb = (r: unknown, g: unknown, b: unknown) => `rgb(${Number(r) || 0}, ${Number(g) || 0}, ${Number(b) || 0})`

/** A data-file column table as the kit's columns. */
function toColumns(columns: AdminColumn[]): PBColumn<AdminRow>[] {
  return columns.map((c) => ({
    key: c.key,
    header: c.header,
    width: c.width,
    align: c.align,
    headAlign: 'center',
    render: c.check
      /* a tick column the learner can set — Visit Codes' MHK (2280708
         `0e1890d4…`: "Simply check off the Visit Codes which you want to
         'talk' to myhealthkey"); held for the window's life */
      ? (r: AdminRow) => <ToggleCell initial={Boolean(r[c.key])} anchor={`host.mois.cell.${c.key}-${pbSlug(String(r.code ?? ''))}`} />
      : c.swatch
        ? (r: AdminRow) => {
          const fill = c.swatch === 'row' ? rgb(r.r, r.g, r.b) : rgb(r.br ?? r.r, r.bg ?? r.g, r.bb ?? r.b)
          return (
            <span style={{ display: 'block', background: fill, textAlign: 'center', margin: '0 -2px' }}>
              {c.swatch === 'row' ? 'ROW COLOR' : 'BLOCK COLOR'}
            </span>
          )
        }
        : c.drop
          ? (r: AdminRow) => (
            <span className="pb-row" style={{ gap: 0, border: '1px solid #a0a0a0', background: '#fff', height: 16 }}>
              <span style={{ flex: 1, overflow: 'hidden', paddingLeft: 2 }}>{String(r[c.key] ?? '')}</span>
              <span style={{ width: 14, textAlign: 'center', borderLeft: '1px solid #c0c0c0' }}>▾</span>
            </span>
          )
          : undefined,
  }))
}

/* --- the child-window chrome these editors share ------------------------ */

function EditorWindow({ title, id, width, height, onClose, children, z = 70 }: {
  title: string
  id: string
  width: number
  height?: number
  onClose: () => void
  children: ReactNode
  z?: number
}) {
  useScreenReport({ dialog: id })
  return (
    <ModalWindow id={id} title={title} onClose={onClose} zIndex={z} windowStyle={{ width, height, maxWidth: '100%', maxHeight: '100%' }}>
      {children}
    </ModalWindow>
  )
}

function Footer({ buttons, onPress }: { buttons: string[]; onPress: (label: string) => void }) {
  return <DialogFooter frame="pb" buttons={footerButtons(buttons, { wide: true, onPress })} />
}

/* ===========================================================================
   The router
   ======================================================================== */

export function AdminListsView({ node, onClose }: { node: string; onClose?: () => void }) {
  const close = () => onClose?.()
  switch (node) {
    case 'ad-prompt-lists': return <PromptListManagement onClose={close} />
    case 'ad-selection-lists': return <SelectionListManagement onClose={close} />
    case 'ad-text-labels': return <TextLabelList onClose={close} />
    case 'ad-snippet': return <SnippetList onClose={close} />
    case 'ad-chart-summaries': return <ChartSummaryConfiguration />
    case 'ad-reference-sets': return <CodeReferenceSets />
    case 'ad-lookup-settings': return <CodeLookupConfiguration />
    /* Sources, Systems, Codes, Value Sets, Mapping (CodesetManagementViews.tsx) */
    case 'ad-code-sources': case 'ad-code-systems': case 'ad-codes': case 'ad-value-sets': case 'ad-code-mapping':
      return <CodesetManagementView key={node} node={node} onClose={close} />
    case 'ad-designer':
    case 'ad-clinic-mgt': return <AdminLanding node={node} />
    default: return null
  }
}

/* ===========================================================================
   Prompt List Management                 `78b0e486…` (303078)
   Open List (or a double-click) opens the list: Service Code has its own
   window (`3eb6a249…`, 303219); the other seven open the Selection List
   Manager, whose record is a code, a description and a category (303219:
   "Key in the desired code, description and category").
   ======================================================================== */

const PROMPT_LIST_COLUMNS: AdminColumn[] = [
  { key: 'code', header: 'Code', width: 140 },
  { key: 'desc', header: 'Description', width: 300 },
  { key: 'category', header: 'Category', width: 160 },
]

function PromptListManagement({ onClose }: { onClose: () => void }) {
  const [cur, setCur] = useState(0)
  const [open, setOpen] = useState<string | null>(null)
  const row = PROMPT_LISTS[cur]
  useScreenReport({ row: row ? `list-${pbSlug(String(row.list))}` : null, rows: PROMPT_LISTS.length })
  const openList = (r = row) => { if (r) setOpen(String(r.list)) }

  return (
    <>
      <PBViewHeader title="Prompt List Management" />
      <PBCommandRow commands={[{ label: 'Open List', onClick: () => openList() }, { label: 'Close Window', onClick: onClose }]} />
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: 3 }}>
        <PBDataWindow<AdminRow>
          rows={PROMPT_LISTS}
          current={cur}
          onCurrentChange={setCur}
          onActivate={(r) => openList(r)}
          rowTutorialId={(r) => `host.mois.row.list-${pbSlug(String(r.list))}`}
          columns={[
            { key: 'list', header: 'Selection List', width: 236, headAlign: 'center' },
            { key: 'desc', header: 'Description', width: 540, headAlign: 'center' },
          ]}
        />
      </div>
      {open === 'Service Code' && <ServiceCodePromptWindow onClose={() => setOpen(null)} />}
      {open && open !== 'Service Code' && (
        <SelectionListManager name={open} list={{ ...GENERIC_MANAGED_LIST, columns: PROMPT_LIST_COLUMNS }} onClose={() => setOpen(null)} />
      )}
    </>
  )
}

/** `3eb6a249…`: the Service Code prompt list's own window. */
function ServiceCodePromptWindow({ onClose }: { onClose: () => void }) {
  const w = SERVICE_CODE_WINDOW
  const [code, setCode] = useState(w.code)
  const [condition, setCondition] = useState(w.defaultHealthCondition)
  const dot = <span style={{ color: '#e00000', width: 10, display: 'inline-block' }}>●</span>
  const head = (text: string) => <SectionCaption padding="6px 0 2px" rule="#b0b0b0">{text}</SectionCaption>
  const line = (label: string, control: ReactNode, pre?: ReactNode) => (
    <div className="pb-row" style={{ gap: 4, padding: '2px 0' }}>
      <span style={{ width: 10 }}>{pre}</span>
      <span className="pb-form__label" style={{ width: 96 }}>{label}</span>
      {control}
    </div>
  )
  return (
    <EditorWindow title={w.title} id="service-code-prompt-management-window" width={820} height={620} onClose={onClose}>
      <PBCommandRow commands={w.commands.map((label) => ({ label, onClick: label === 'Close Window' ? onClose : undefined }))} />
      <div style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto', background: 'var(--pb-face)', padding: '0 8px 8px' }}>
        {head('Identification')}
        {line('Code:', <><PBLookup w={170} value={code} onChange={setCode} name="code" fieldId="host.mois.field.code" /><span style={{ color: '#808080' }}>(mandatory)</span></>, dot)}
        {line('Code System:', <><PBSelect w={170} options={w.codeSystems} defaultValue={w.codeSystem} /><span style={{ color: '#808080' }}>(mandatory)</span></>)}
        {line('Description:', <PBInput w={390} defaultValue={w.description} />)}
        <div className="pb-row" style={{ alignItems: 'flex-start', gap: 40 }}>
          <div style={{ flex: '1 1 0' }}>
            {head('Amounts')}
            {w.amounts.map(([label, value]) => line(label, <PBInput w={74} defaultValue={value} align="right" />))}
          </div>
          <div style={{ flex: '1 1 0' }}>
            {head('Alternate Codes')}
            <div className="pb-row" style={{ gap: 6, padding: '2px 0', justifyContent: 'flex-end' }}>
              Alternate Low:<PBInput w={110} /> Age (Min):<PBInput w={42} defaultValue={w.alternate.ageMin} align="right" />
            </div>
            <div className="pb-row" style={{ gap: 6, padding: '2px 0', justifyContent: 'flex-end' }}>
              Alternate High:<PBInput w={110} /> Age (Max):<PBInput w={42} defaultValue={w.alternate.ageMax} align="right" />
            </div>
            <div className="pb-row" style={{ gap: 6, padding: '2px 0' }}>
              <span style={{ marginLeft: 'auto' }}>PBF Core Primary Care Service Code:</span><PBCheckbox />
              <span style={{ width: 150 }} />
            </div>
          </div>
        </div>
        {head('Other Information')}
        <div className="pb-row" style={{ alignItems: 'flex-start', gap: 40 }}>
          <div style={{ flex: '1 1 0' }}>
            {line('Time Dependent:', <PBSelect w={164} options={['']} />)}
            {w.other.map(([label, value]) => line(label, <PBInput w={110} defaultValue={value} />))}
          </div>
          <div style={{ flex: '1 1 0' }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="pb-row" style={{ gap: 6, padding: '2px 0', justifyContent: 'flex-end' }}>
                Specialty Code {n}:<PBInput w={110} />
              </div>
            ))}
            <div className="pb-row" style={{ gap: 6, padding: '8px 0 2px', justifyContent: 'flex-end' }} data-tutorial-id="host.mois.field.default-health-condition">
              {dot}Default Health Condition:
              <PBLookup w={110} value={condition} onChange={setCondition} name="default-health-condition" />
            </div>
          </div>
        </div>
      </div>
    </EditorWindow>
  )
}

/* ===========================================================================
   Selection List Management              `87e9de33…` / `297befda…` (303081)
   Open List opens the Selection List Manager on the current list —
   except Benefit Source, which has its own Benefit Source List (1784166).
   ======================================================================== */

function SelectionListManagement({ onClose }: { onClose: () => void }) {
  const [cur, setCur] = useState(0)
  const [open, setOpen] = useState<string | null>(null)
  const row = SELECTION_LISTS[cur]
  useScreenReport({ row: row ? `list-${pbSlug(String(row.list))}` : null, rows: SELECTION_LISTS.length })
  const openList = (r = row) => { if (r) setOpen(String(r.list)) }

  return (
    <>
      <PBViewHeader title="Selection List Management" />
      <PBCommandRow commands={[{ label: 'Open List', onClick: () => openList() }, { label: 'Close Window', onClick: onClose }]} />
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: 3 }}>
        <PBDataWindow<AdminRow>
          rows={SELECTION_LISTS}
          current={cur}
          onCurrentChange={setCur}
          onActivate={(r) => openList(r)}
          rowTutorialId={(r) => `host.mois.row.list-${pbSlug(String(r.list))}`}
          columns={[
            { key: 'list', header: 'Selection List', width: 296, headAlign: 'center' },
            { key: 'desc', header: 'Description', width: 480, headAlign: 'center' },
          ]}
        />
      </div>
      {open === 'Benefit Source' && <BenefitSourceList onClose={() => setOpen(null)} />}
      {open && open !== 'Benefit Source' && (
        <SelectionListManager name={open} list={MANAGED_LISTS[open] ?? GENERIC_MANAGED_LIST} onClose={() => setOpen(null)} />
      )}
    </>
  )
}

/**
 * `Selection List Manager` — `318eb80b…`, `b679cbb1…`, `08a4b560…`: a child
 * window whose navy band names the list, New Record / Delete Record / Save
 * and Close / Cancel and Close, and the list's own grid. The current cell of
 * a new row takes the #FFC09C focus wash (`318eb80b…`, the LUNCH row).
 */
function SelectionListManager({ name, list, onClose }: { name: string; list: ManagedList; onClose: () => void }) {
  const { rows, cur, setCur, add, remove } = useRecordList<AdminRow>(list.rows)
  useScreenReport({ rows: rows.length, row: rows[cur] ? `code-${pbSlug(String(rows[cur]!.code ?? '')) || 'new'}` : null })
  const width = Math.min(1000, list.columns.reduce((sum, c) => sum + (c.width ?? 80), 40))
  const columns = toColumns(list.columns)
  const first = columns[0]
  if (first) {
    /* the current row's first cell is where a new record is typed */
    first.render = (r, i) => (i === cur
      ? <span style={{ display: 'block', background: '#ffc09c', margin: '0 -2px', paddingLeft: 2 }}>{String(r.code ?? '')}</span>
      : String(r.code ?? ''))
  }

  return (
    <EditorWindow title="Selection List Manager" id="selection-list-manager" width={Math.max(width, 620)} height={560} onClose={onClose}>
      <PBViewHeader title={name} />
      <PBCommandRow
        commands={[
          { label: 'New Record', onClick: () => add({ code: '', desc: '', order: '' }) },
          { label: 'Delete Record', onClick: () => remove() },
          { label: 'Save and Close', onClick: onClose },
          { label: 'Cancel and Close', onClick: onClose },
        ]}
      />
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: 3, background: '#fff' }}>
        <PBDataWindow<AdminRow>
          rows={rows}
          current={cur}
          onCurrentChange={setCur}
          hscroll
          columns={columns}
          rowTutorialId={(r) => (r.code ? `host.mois.row.code-${pbSlug(String(r.code))}` : undefined)}
          empty=" "
        />
      </div>
    </EditorWindow>
  )
}

/* --- Benefit Source (1784166) ------------------------------------------- */

function BenefitSourceList({ onClose }: { onClose: () => void }) {
  const { rows, cur, setCur, add, remove } = useRecordList<AdminRow>(BENEFIT_SOURCES)
  const [creating, setCreating] = useState(false)
  const [detail, setDetail] = useState<AdminRow | null>(null)
  useScreenReport({ rows: rows.length })

  return (
    <EditorWindow title="Benefit Source List" id="benefit-source-list" width={1000} height={560} onClose={onClose}>
      <PBViewHeader title="Benefit Source List" />
      <PBCommandRow
        commands={[
          { label: 'New Record', onClick: () => setCreating(true) },
          { label: 'Delete Record', onClick: () => remove() },
          { label: 'Edit Record', onClick: () => { const r = rows[cur]; if (r) setDetail(r) } },
          { label: 'Close Window', onClick: onClose },
        ]}
      />
      <div className="pb-admin-inactive" style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: 3, background: '#fff' }}>
        <style>{'.pb-admin-inactive .pb-dw__table > tbody > tr.is-inactive > td { color: #9c9c9c; }'}</style>
        <PBDataWindow<AdminRow>
          rows={rows}
          current={cur}
          onCurrentChange={setCur}
          onActivate={(r) => setDetail(r)}
          rowClassName={(r) => (r.status === 'INACTIVE' ? 'is-inactive' : undefined)}
          rowTutorialId={(r) => `host.mois.row.benefit-${pbSlug(String(r.source))}${r.status === 'INACTIVE' ? '-inactive' : ''}`}
          columns={[
            { key: 'source', header: 'Benefit Source', width: 176, headAlign: 'center' },
            { key: 'desc', header: 'Description', width: 682, headAlign: 'center' },
            { key: 'status', header: 'Status', width: 120, headAlign: 'center' },
          ]}
        />
      </div>
      {creating && (
        <NewBenefitSource
          onCancel={() => setCreating(false)}
          onCreate={(row) => { add(row); setCreating(false); setDetail(row) }}
        />
      )}
      {detail && <BenefitSourceDetail row={detail} onClose={() => setDetail(null)} />}
    </EditorWindow>
  )
}

/** `8c38f7d7…`: the New Benefit Source dialog. */
function NewBenefitSource({ onCreate, onCancel }: { onCreate: (row: AdminRow) => void; onCancel: () => void }) {
  const [source, setSource] = useState('')
  const [desc, setDesc] = useState('')
  return (
    <EditorWindow title="New Benefit Source" id="new-benefit-source" width={640} onClose={onCancel} z={80}>
      <div style={{ background: 'var(--pb-face)', padding: '10px 26px' }}>
        <div style={{ border: '1px solid #909090', background: '#f4f4f4' }}>
          <div style={{ background: '#dcd7d2', fontWeight: 700, padding: '4px 6px', borderBottom: '1px solid #909090' }}>New Benefit Source</div>
          <div style={{ padding: '6px 10px' }}>
            <FormLine label="Source:" w={88} labelFlex={false} padding="1px 0">
              <PBInput w={420} value={source} onChange={(e) => setSource(e.target.value)} data-tutorial-id="host.mois.field.source" />
            </FormLine>
            <FormLine label="Description:" w={88} labelFlex={false} padding="1px 0 8px" style={{ borderBottom: '1px solid #c0c0c0' }}>
              <PBInput w={420} value={desc} onChange={(e) => setDesc(e.target.value)} data-tutorial-id="host.mois.field.description" />
            </FormLine>
            <div style={{ padding: '10px 0 2px' }}>Source Contact Information:</div>
            <PBTextArea rows={3} w={420} style={{ marginLeft: 94 }} />
            <div style={{ padding: '6px 0 2px' }}>Source Note:</div>
            <PBTextArea rows={3} w={420} style={{ marginLeft: 94 }} />
          </div>
        </div>
      </div>
      <Footer
        buttons={['Create Record', 'Cancel']}
        onPress={(b) => (b === 'Create Record'
          ? onCreate({ source: source || 'NEW SOURCE', desc, status: 'ACTIVE' })
          : onCancel())}
      />
    </EditorWindow>
  )
}

/** `e6a6a6be…`: Benefit Source Detail, with its Services band. */
function BenefitSourceDetail({ row, onClose }: { row: AdminRow; onClose: () => void }) {
  const { rows: services, cur, setCur, add, remove } = useRecordList<AdminRow>(row.source === 'BLUE CROSS' ? BENEFIT_SERVICES : [])
  return (
    <EditorWindow title="Benefit Source Detail" id="benefit-source-detail" width={740} height={520} onClose={onClose} z={85}>
      <PBViewHeader title="Benefit Source" />
      <div style={{ background: '#fff', padding: '4px 10px', flex: 'none' }}>
        <div className="pb-row" style={{ gap: 6 }}>
          <span style={{ width: 84 }}>Source:</span><PBInput w={420} defaultValue={String(row.source ?? '')} />
          <span style={{ marginLeft: 20 }}><PBCheckbox label="Active" checked={row.status !== 'INACTIVE'} tutorialId="host.mois.field.active" /></span>
        </div>
        <div className="pb-row" style={{ gap: 6, padding: '2px 0 6px' }}>
          <span style={{ width: 84 }}>Description:</span><PBInput w={420} defaultValue={String(row.desc ?? '')} />
        </div>
        <div style={{ borderTop: '1px solid #c0c0c0', paddingTop: 6 }}>Source Contact Information:</div>
        <PBTextArea rows={3} w={420} style={{ marginLeft: 90 }} />
        <div style={{ paddingTop: 4 }}>Source Note:</div>
        <PBTextArea rows={3} w={420} style={{ marginLeft: 90 }} />
      </div>
      <PBBand
        right={['New Record', 'Delete Record', 'Edit Record'].map((b) => (
          <PBButton
            key={b}
            size="sm"
            command={`services-${pbSlug(b)}`}
            onClick={() => {
              if (b === 'New Record') add({ service: '', desc: '', status: 'ACTIVE' })
              if (b === 'Delete Record') remove()
            }}
          >
            {b}
          </PBButton>
        ))}
      >
        Services
      </PBBand>
      <div style={{ flex: '1 1 auto', minHeight: 60, display: 'flex', background: '#fff' }}>
        <PBDataWindow<AdminRow>
          head={false}
          rows={services}
          current={cur}
          onCurrentChange={setCur}
          columns={[
            { key: 'service', header: '', width: 210 },
            { key: 'desc', header: '', width: 378 },
            { key: 'status', header: '', width: 110 },
          ]}
          empty=" "
        />
      </div>
      <Footer buttons={['Save Changes (F2)', 'Cancel']} onPress={onClose} />
    </EditorWindow>
  )
}

/* ===========================================================================
   Text / Label List                      `f183bf64…` (303086, 303194)
   ======================================================================== */

function TextLabelList({ onClose }: { onClose: () => void }) {
  const { rows, cur, setCur, add, remove } = useRecordList<AdminRow>(TEXT_LABELS)
  const [bodies, setBodies] = useState<Record<number, string>>({ 0: TEXT_LABEL_BODY })
  const [modified, setModified] = useState('09.07.04  20:29')
  const [saved, setSaved] = useState(false)
  const row = rows[cur]
  useScreenReport({ rows: rows.length, row: row?.name ? `text-${pbSlug(String(row.name))}` : 'text-new', saved })

  const command = (label: string) => {
    if (label === 'New Record') {
      /* 303086: "make sure your name is entered as the author" — a new row
         carries the signed-in user */
      add({ author: SESSION_LOGIN, name: '', desc: '' })
      setSaved(false)
    }
    if (label === 'Delete Record') remove()
    if (label === 'Save') { setModified(stamp()); setSaved(true) }
    if (label === 'Undo') setSaved(false)
    if (label === 'Close Window') onClose()
  }

  return (
    <>
      <PBViewHeader title="Text / Label List" />
      <PBCommandRow commands={TEXT_LABEL_COMMANDS.map((label) => ({ label, onClick: () => command(label) }))} />
      <FilterStrip widths={[100, 272, 396]} />
      <div style={{ flex: '1 1 55%', minHeight: 0, display: 'flex', padding: '0 3px' }}>
        <PBDataWindow<AdminRow>
          rows={rows}
          current={cur}
          onCurrentChange={(i) => { setCur(i); setSaved(false) }}
          rowTutorialId={(r) => (r.name ? `host.mois.row.text-${pbSlug(String(r.name))}` : 'host.mois.row.text-new')}
          columns={[
            { key: 'author', header: 'Author', width: 102, headAlign: 'center' },
            { key: 'name', header: 'Name', width: 276, headAlign: 'center' },
            { key: 'desc', header: 'Description', width: 398, headAlign: 'center' },
          ]}
        />
      </div>
      <fieldset className="pb-fieldset" style={{ flex: '1 1 45%', minHeight: 0, margin: '4px 6px', display: 'flex', flexDirection: 'column' }} data-tutorial-id="host.mois.field.text-note-label">
        <legend className="pb-fieldset__legend">Text / Note / Label</legend>
        <textarea
          className="pb-field"
          value={bodies[cur] ?? ''}
          onChange={(e) => { const v = e.target.value; setBodies((b) => ({ ...b, [cur]: v })); setSaved(false) }}
          style={{ flex: '1 1 auto', minHeight: 60, fontFamily: '"Courier New", Courier, monospace', fontSize: 12, resize: 'none', whiteSpace: 'pre-wrap' }}
          aria-label="Text / Note / Label"
        />
      </fieldset>
      <div className="pb-row" style={{ gap: 30, padding: '2px 10px 4px', flex: 'none' }}>
        <span>Record Created:</span><span>09.07.04  19:53</span><span>Owner</span>
        <span style={{ marginLeft: 'auto' }}>Last Modified:</span><span>{modified}</span><span>Owner</span>
      </div>
    </>
  )
}

/* ===========================================================================
   Snippet List                           `77c3c212…` / `1b873663…` (303195)
   ======================================================================== */

function SnippetList({ onClose }: { onClose: () => void }) {
  const { rows, setRows, cur, setCur, add, remove } = useRecordList<AdminRow>(SNIPPETS, { initialCur: 2 })
  const [saved, setSaved] = useState(false)
  useScreenReport({ rows: rows.length, saved })
  const command = (label: string) => {
    if (label === 'New Record') { add({ code: '', value: '' }); setSaved(false) }
    if (label === 'Delete Record') remove()
    if (label === 'Save') setSaved(true)
    if (label === 'Undo') { setRows(() => SNIPPETS); setCur(0); setSaved(false) }
    if (label === 'Close Window') onClose()
  }
  return (
    <>
      <PBViewHeader title="Snippet List" />
      <PBCommandRow commands={SNIPPET_COMMANDS.map((label) => ({ label, onClick: () => command(label) }))} />
      <FilterStrip widths={[68, 240]} />
      <div className="pb-snippet-grid" style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: '0 3px', background: '#fff' }}>
        {/* the grid stops at its last column; the rest of the pane is white */}
        <div style={{ width: 332, display: 'flex' }}>
          <PBDataWindow<AdminRow>
            rows={rows}
            current={cur}
            onCurrentChange={setCur}
            rowTutorialId={(r) => (r.code ? `host.mois.row.snippet-${pbSlug(String(r.code))}` : 'host.mois.row.snippet-new')}
            columns={[
              { key: 'code', header: 'Code', width: 70, headAlign: 'center' },
              { key: 'value', header: 'Value', width: 242, headAlign: 'center' },
            ]}
          />
        </div>
      </div>
    </>
  )
}

/* ===========================================================================
   Chart Summary Configuration            `a6122e83…`, `4cd9daf9…`,
                                          `eaed1b34…`, `09798532…`
   Change Summary lists the five summaries 303353 names; the list it drops
   is not captured, so it is a plain drop-down under the button.

   New Record / Save (303353 "How To Add Specific Measures", `c5c22b00…`,
   `b8f6ce26…`): New Record adds a section after the current row, rank 0,
   Hide Sensitive ticked, and makes it current; its Section Code is a
   drop-down ("select the type of record you would like to add" — MEASURE)
   until Save. Every Section Detail field edits the current row. Save (or F2)
   keeps the list for the session (data/chartSummaryConfig) and the Patient
   Summary then paints each added section's Record Filter as a band of its
   own; Undo returns to the last save; Delete Record removes the current row.
   INFERRED: where New Record puts the row (the captures show the new MEASURE
   0 near the top, under TASK / DEMO) and the drop-down's list, which is the
   section codes the captured configurations carry.

   Anchors: the grid's rows keep their `host.mois.row.section-<code>` ids; an
   added row is `section-new-<n>` (n counts added rows, from 1). Section
   Detail fields are `host.mois.field.section-code`, `expand-node`, `rank`,
   `banner-colour`, `banner-title`, `include-all-records`, `hide-sensitive`,
   `record-filter`, `red-flag`. Reported: `host.screen.window` (the summary),
   `row`, `code` (the current section's code, slugged), `filter` (none / code
   / description / other — the kind, never the text), `added` (sections a
   learner has added), `saved`.
   ======================================================================== */

const SECTION_CODES = [...new Set([
  ...Object.values(SUMMARY_SECTIONS).flatMap((list) => list.map((s) => s.code)),
  'TASK',
])].sort()

function ChartSummaryConfiguration() {
  const [summary, setSummary] = useState('patient')
  const [picking, setPicking] = useState(false)
  const [saved, setSaved] = useState(false)
  const stored = (key: string): ConfigSection[] => savedSummary(key) ?? SUMMARY_SECTIONS[key] ?? []
  const { rows: sections, setRows: setSections, cur, setCur, remove } = useRecordList<ConfigSection>(() => stored('patient'), { afterRemove: 'previous' })
  const section = sections[cur]
  const caption = CHART_SUMMARIES.find((s) => s.key === summary)?.caption ?? ''
  const base = sections.filter((s) => !s.added)
  const rowId = (s: ConfigSection, i: number) => {
    if (s.added) return `section-new-${sections.slice(0, i + 1).filter((x) => x.added).length}`
    const at = base.indexOf(s)
    return `section-${pbSlug(s.code)}${base.findIndex((x) => x.code === s.code) === at ? '' : `-${i}`}`
  }
  useScreenReport({
    dialog: picking ? 'change-summary' : null,
    window: summary, row: section ? rowId(section, cur) : null, saved,
    code: section?.code ? pbSlug(section.code) : null, filter: filterKind(section?.filter),
    added: sections.filter((s) => s.added).length,
    cihSourceSummarySettingsSaved:saved&&Boolean(savedSummary(summary)?.some(r=>r.added&&r.title==='TRAINING SOURCE SUMMARY'&&r.code==='MEASURE'&&r.colour==='8421631'&&r.includeAll===true&&r.hideSensitive===false&&r.redFlag==='If (str_abnorml in (“A”, “AA”, “L”, “LL”, “H”, “CRI”), “ERROR”, “NOTHING”)')),
    cihSourceSummarySettingsRetained:Boolean(savedSummary(summary)?.some(r=>r.added&&r.title==='TRAINING SOURCE SUMMARY'&&r.colour==='8421631'&&r.includeAll===true&&r.hideSensitive===false&&r.redFlag==='If (str_abnorml in (“A”, “AA”, “L”, “LL”, “H”, “CRI”), “ERROR”, “NOTHING”)')),
  })
  const change = (patch: Partial<ConfigSection>) => {
    setSections((list) => list.map((s, i) => (i === cur ? { ...s, ...patch } : s)))
    setSaved(false)
  }
  const save = () => {
    const kept = sections.map(({ pending: _pending, ...s }) => s)
    saveSummary(summary, kept); setSections(() => kept); setSaved(true)
  }
  const command = (label: string) => {
    if (label === 'Change Summary') { setPicking((p) => !p); return }
    if (label === 'New Record') {
      const at = sections.length ? cur + 1 : 0
      setSections((list) => [...list.slice(0, at), { code: '', rank: 0, hideSensitive: true, added: true, pending: true }, ...list.slice(at)])
      setCur(at); setSaved(false)
    }
    if (label === 'Delete Record' && section) {
      remove(); setSaved(false)
    }
    if (label === 'Save') save()
    if (label === 'Undo' || label === 'Refresh') { setSections(() => stored(summary)); setCur(0); setSaved(false) }
  }

  return (
    <>
      {/* F2 is the frame's hot key for the command row's Save (host/hotkeys) */}
      <PBViewHeader title={`Chart Summary Configuration ${caption}`} />
      <div style={{ position: 'relative', flex: 'none' }}>
        <PBCommandRow commands={CHART_SUMMARY_COMMANDS.map((label) => ({ label, onClick: () => command(label) }))} />
        {picking && (
          <div className="pb-menu" style={{ position: 'absolute', left: 405, top: 22, zIndex: 20, background: '#fff', border: '1px solid #808080', minWidth: 190 }} data-tutorial-id="host.mois.dialog.change-summary">
            {CHART_SUMMARIES.map((s) => (
              <PBButton
                key={s.key}
                bare
                className="pb-menu__item"
                style={{ display: 'block', width: '100%', textAlign: 'left', padding: '2px 8px', background: s.key === summary ? '#cce4f7' : 'transparent', border: 0 }}
                command={`summary-${s.key}`}
                onClick={() => {
                  setSummary(s.key); setSections(() => stored(s.key)); setCur(0); setPicking(false); setSaved(false)
                }}
              >
                {s.label}
              </PBButton>
            ))}
          </div>
        )}
      </div>
      <div className="pb-row" style={{ flex: '1 1 auto', minHeight: 0, alignItems: 'stretch', gap: 0 }}>
        <div style={{ width: 360, flex: 'none', display: 'flex', padding: 3, background: '#fff', borderRight: '1px solid #a0a0a0' }}>
          <PBDataWindow<ConfigSection>
            rows={sections}
            current={cur}
            onCurrentChange={(i) => { setCur(i) }}
            rowTutorialId={(s, i) => `host.mois.row.${rowId(s, i)}`}
            columns={[
              { key: 'code', header: 'Section Code', width: 246, headAlign: 'center' },
              { key: 'rank', header: 'Rank', width: 78, align: 'center' },
            ]}
            empty=" "
          />
        </div>
        <div style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column', background: 'var(--pb-face)' }} data-tutorial-id="host.mois.field.section-detail">
          <div style={{ background: '#a7c9ed', padding: '3px 6px' }}>Section Detail</div>
          {section && <SectionDetail key={`${summary}:${cur}`} section={section} unsaved={Boolean(section.pending)} onChange={change} />}
        </div>
      </div>
    </>
  )
}

function SectionDetail({ section, unsaved, onChange }: {
  section: ConfigSection
  /** an added row not saved yet: its Section Code is still a drop-down */
  unsaved: boolean
  onChange: (patch: Partial<ConfigSection>) => void
}) {
  const label = (text: string) => <FormLabel className={false} w={128}>{text}</FormLabel>
  const row = (children: ReactNode, style?: React.CSSProperties) => (
    <FormLine noLabel padding="3px 0" align="flex-start" style={style}>{children}</FormLine>
  )
  const swatch = pbColour(section.colour) ?? section.swatch
  return (
    <div style={{ padding: '6px 10px', overflow: 'auto', flex: '1 1 auto' }}>
      {row(<>{label('Section Code:')}{unsaved
        ? <PBSelect w={200} aria-label="Section code" data-tutorial-id="host.mois.field.section-code" options={['', ...SECTION_CODES]} value={section.code} onChange={(e) => onChange({ code: e.target.value })} />
        : <span data-tutorial-id="host.mois.field.section-code">{section.code}</span>}</>, { paddingBottom: 12 })}
      {row(<>
        {label('Expand Node:')}<span data-tutorial-id="host.mois.field.expand-node"><PBCheckbox label="Yes" checked={Boolean(section.expand)} onChange={(v) => onChange({ expand: v })} /></span>
        <span style={{ marginLeft: 'auto' }}>Rank:</span>
        <PBInput w={74} align="center" aria-label="Section rank" data-tutorial-id="host.mois.field.rank" value={String(section.rank)}
          onChange={(e) => onChange({ rank: Number(e.target.value.replace(/\D/g, '')) || 0 })} />
      </>)}
      {row(<>
        {label('Banner Colour:')}
        <span data-tutorial-id="host.mois.field.banner-colour"><PBLookup w={150} name="banner-colour" value={section.colour ?? ''} onChange={(v) => onChange({ colour: v })} /></span>
        {swatch && <span style={{ background: swatch, padding: '0 14px', marginLeft: 16 }}>...Banner Colour...</span>}
      </>)}
      {row(<>{label('Banner Title:')}<PBInput w={360} aria-label="Banner title" value={section.title ?? ''} onChange={(e) => onChange({ title: e.target.value })} data-tutorial-id="host.mois.field.banner-title" /></>, { paddingBottom: 18 })}
      {row(<>
        {label('Include All Records:')}<span data-tutorial-id="host.mois.field.include-all-records"><PBCheckbox label="Yes" checked={Boolean(section.includeAll)} onChange={(v) => onChange({ includeAll: v })} /></span>
        <span style={{ marginLeft: 12 }}>(this will include records with Stop Dates)</span>
      </>)}
      {row(<>{label('Hide Sensitive:')}<span data-tutorial-id="host.mois.field.hide-sensitive"><PBCheckbox label="Yes" checked={Boolean(section.hideSensitive)} onChange={(v) => onChange({ hideSensitive: v })} /></span></>)}
      {row(<>
        {label('Record Filter:')}
        <div>
          <PBTextArea rows={4} w={360} aria-label="Record filter" value={section.filter ?? ''} onChange={(e) => onChange({ filter: e.target.value })} data-tutorial-id="host.mois.field.record-filter" />
          <div style={{ width: 360, whiteSpace: 'normal', paddingTop: 2 }}>RECENT: will be replaced with an expression that includes the recent date parameter.</div>
          <div style={{ width: 360, whiteSpace: 'normal', paddingTop: 8 }}>REQUIRED: will be replaced with an expression that includes the required by date parameter.</div>
        </div>
      </>, { paddingBottom: 12 })}
      {row(<>
        {label('Red Flag:')}
        <div>
          <PBTextArea rows={3} w={360} aria-label="Red flag" value={section.redFlag ?? ''} onChange={(e) => onChange({ redFlag: e.target.value })} data-tutorial-id="host.mois.field.red-flag" />
          <div style={{ paddingTop: 2 }}>ERROR, WARNING, DISABLE:</div>
          <div>if (str_field_name = "","NOTHING","DISABLE")</div>
        </div>
      </>)}
    </div>
  )
}

/* ===========================================================================
   Code Reference Sets                    `d0fd9579…`, `8e222b72…` (2069356)
   ======================================================================== */

function CodeReferenceSets() {
  const [stored, update] = useStoredList<AdminRow>(CIH_REFERENCE_SETS_KEY, REFERENCE_SETS)
  const [records, updateRecords] = useCodeRecords()
  const [rows, setRows] = useState(stored)
  const [cur, setCur] = useState(0)
  const [memberCur, setMemberCur] = useState(0)
  const [saved, setSaved] = useState(false)
  const [picking, setPicking] = useState(false)
  const [pending, setPending] = useState<Record<string, AdminRow[]>>({})
  const row = rows[cur]
  const name = String(row?.set ?? '')
  const codes = pending[name] ?? records.filter(r => r.sets.some(x => x.set === name)).map(r => ({system:r.system,code:r.code,term:r.term,category:r.category,active:r.sets.find(x=>x.set===name)?.active ?? true}))
  const edit = (i: number, patch: AdminRow) => { setRows(all => all.map((r,j)=>j===i?{...r,...patch}:r)); setSaved(false) }
  const setCodes = (next: AdminRow[]) => {setPending(p=>({...p,[name]:next}));setSaved(false)}
  useScreenReport({ rows: rows.length, row: name ? (row?.cihCustom ? 'set-local' : `set-${pbSlug(name)}`) : 'set-new', saved, referenceMembers: codes.length, referenceActiveMembers: codes.filter(c=>c.active).length, referenceCustomSaved: stored.some(r=>r.cihCustom===true), referenceOidEmpty: row?.oid === '' })
  const command = (label: string) => {
    if(label==='New'){setRows(r=>[...r,{set:'',source:'',oid:'',desc:'',active:true,cihCustom:true}]);setCur(rows.length);setSaved(false)}
    if(label==='Delete'){setRows(r=>r.filter((_,i)=>i!==cur));setCur(0);setSaved(false)}
    if(label==='Undo'){setRows(stored);setPending({});setCur(0);setSaved(false)}
    if(label==='Save' && rows.every(r=>String(r.set??'').trim())){
      update(()=>rows)
      updateRecords(all=>all.map(r=>({...r,sets:[...r.sets.filter(x=>!(x.set in pending)),...Object.entries(pending).flatMap(([set,cs])=>{const m=cs.find(c=>c.system===r.system&&c.code===r.code);return m?[{set,active:Boolean(m.active)}]:[]})]})))
      setSaved(true)
    }
  }
  return <>
    <PBViewHeader title="Code Reference Sets" />
    <PBCommandRow commands={REFERENCE_SET_COMMANDS.map(label=>({label,onClick:()=>command(label)}))}/>
    <div style={{flex:'1 1 50%',minHeight:0,display:'flex',padding:3,background:'#fff'}}>
      <PBDataWindow<AdminRow> rows={rows} current={cur} onCurrentChange={i=>{setCur(i);setMemberCur(0)}} rowTutorialId={(r,i)=>r.cihCustom?`host.mois.row.cih-reference-${i+1}`:`host.mois.row.set-${pbSlug(String(r.set))}`} columns={[
        {key:'set',header:'Reference Set',width:180,render:(r,i)=><PBInput w={172} value={String(r.set??'')} onChange={e=>edit(i,{set:e.target.value})} data-tutorial-id={`host.mois.field.cih-reference-name-${i+1}`}/>},
        {key:'source',header:'Source',width:88,render:(r,i)=><PBSelect w={84} options={['',...CODE_SOURCES]} value={String(r.source??'')} onChange={e=>edit(i,{source:e.target.value})} data-tutorial-id={`host.mois.field.cih-reference-source-${i+1}`}/>},
        {key:'oid',header:'OID',width:154,render:r=>String(r.oid??'')},
        {key:'desc',header:'Description',width:326,render:(r,i)=><PBInput w={318} value={String(r.desc??'')} onChange={e=>edit(i,{desc:e.target.value})} data-tutorial-id={`host.mois.field.cih-reference-description-${i+1}`}/>},
        {key:'active',header:'Active',width:44,render:(r,i)=><PBCheckbox checked={Boolean(r.active)} onChange={v=>edit(i,{active:v})}/>}
      ]}/>
    </div>
    <PBBand right={['Add','Delete'].map(b=><PBButton key={b} size="sm" command={`codes-${pbSlug(b)}`} onClick={()=>{if(b==='Add'&&name)setPicking(true);if(b==='Delete')setCodes(codes.filter((_,i)=>i!==memberCur))}}>{b}</PBButton>)}>Codes in Reference Set</PBBand>
    <div style={{flex:'1 1 35%',minHeight:0,display:'flex',padding:3,background:'#fff'}} data-tutorial-id="host.mois.field.codes-in-reference-set">
      <PBDataWindow<AdminRow> rows={codes} current={memberCur} onCurrentChange={setMemberCur} rowTutorialId={(_r,i)=>`host.mois.row.cih-reference-member-${i+1}`} columns={[
        {key:'system',header:'Code System',width:128},{key:'code',header:'Code',width:124},{key:'dots',header:'',width:16,dots:true},{key:'term',header:'Term',width:300},{key:'category',header:'Category',width:156},
        {key:'active',header:'Active',width:44,render:(r,i)=><PBCheckbox checked={Boolean(r.active)} onChange={v=>setCodes(codes.map((c,j)=>i===j?{...c,active:v}:c))} tutorialId={`host.mois.field.cih-reference-member-active-${i+1}`}/>}
      ]} empty=" "/>
    </div>
    {picking&&<UniversalSearchDialog admin onClose={()=>setPicking(false)} onPick={r=>{if(!codes.some(c=>c.system===r.system&&c.code===r.code))setCodes([...codes,{system:r.system,code:r.code,term:r.term,category:r.category,active:true}]);setPicking(false)}}/>}
  </>
}

/* ===========================================================================
   Code Lookup Configuration              `77260e59…` (2069358)
   Tick the rows to change, then Edit: Configure Code Lookup Setting opens
   over them with a Code System pane and a Reference Set pane (Available /
   Selected), Continue / Cancel.
   ======================================================================== */

function CodeLookupConfiguration() {
  const host = usePBInstrumentation()
  const ticked = useTickSet()
  const [stored, update] = useStoredList<AdminRow>(CIH_LOOKUP_SETTINGS_KEY, LOOKUP_SETTINGS)
  const [rows,setRows] = useState(stored)
  const [cur, setCur] = useState(0)
  const [configuring, setConfiguring] = useState(false)
  const [saved, setSaved] = useState(false)
  const [showSpecial,setShowSpecial]=useState(false)
  useScreenReport({ rows: ticked.size, saved, lookupSettingsSaved: saved && rows === stored, lookupSettingsChanges: rows.filter((r,i)=>r!==LOOKUP_SETTINGS[i]).length, lookupSelectionCount:ticked.size,lookupSpecialVisible:showSpecial })

  const [filter,setFilter] = useState('')
  return (
    <>
      <PBViewHeader title="Code Lookup Configuration" />
      <PBCommandRow
        commands={LOOKUP_COMMANDS.map((label) => ({
          label,
          onClick: label === 'Edit' ? () => { if (ticked.size) setConfiguring(true) }
            : label === 'Save' ? () => {update(()=>rows);setSaved(true)}
              : () => {setRows(stored);ticked.clear(); setSaved(false) },
        }))}
      />
      <div className="pb-row" style={{ gap: 6, padding: '3px 6px', flex: 'none' }}>
        Only show :<PBSelect w={190} options={['','Consults','Connection','Demographic']} value={filter} onChange={e=>setFilter(e.target.value)} data-tutorial-id="host.mois.field.cih-lookup-filter" />
        <span style={{ marginLeft: 70 }}>Show special settings:</span><PBCheckbox checked={showSpecial} onChange={setShowSpecial} tutorialId="host.mois.field.cih-lookup-show-special" />
      </div>
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: 3, background: '#fff' }}>
        <PBDataWindow<AdminRow>
          rows={rows.filter(r=>!filter||String(r.desc).startsWith(filter))}
          current={cur}
          onCurrentChange={setCur}
          rowTutorialId={(r) => `host.mois.row.lookup-${pbSlug(String(r.desc))}`}
          columns={[
            {
              key: 'tick', header: '', width: 18,
              render: (r) => (
                <input
                  type="checkbox"
                  className="pb-check__box"
                  checked={ticked.has(rows.indexOf(r))}
                  style={{background:rows[rows.indexOf(r)]!==stored[rows.indexOf(r)]?'#ff0000':undefined}}
                  onChange={() => { host?.report('command', { command: `tick-${pbSlug(String(r.desc))}` }); ticked.flip(rows.indexOf(r)) }}
                  data-tutorial-id={host?.anchor('command', `tick-${pbSlug(String(r.desc))}`)}
                  aria-label={`Select ${String(r.desc)}`}
                />
              ),
            },
            { key: 'desc', header: 'Description', width: 322, headAlign: 'center' },
            { key: 'systems', header: 'Code Systems', width: 118 },
            { key: 'systemsOn', header: 'Code Systems On', width: 116 },
            { key: 'sets', header: 'Reference Sets', width: 116 },
            { key: 'setsOn', header: 'Reference Sets On', width: 116 },
          ]}
        />
      </div>
      {showSpecial&&<div style={{padding:6}}>The source documents linked hidden descriptions. This fixture includes only captured lookup locations; no unverified hidden location is configured.</div>}
      {configuring && <ConfigureCodeLookupSetting onClose={() => setConfiguring(false)} onContinue={(systems,sets)=>{setRows(rs=>rs.map((r,i)=>ticked.has(i)?{...r, systems:systems.filter(s=>s.available).map(s=>s.name).join(','),systemsOn:systems.filter(s=>s.available&&s.selected).map(s=>s.name).join(','),sets:sets.filter(s=>s.available).map(s=>s.name).join(','),setsOn:sets.filter(s=>s.available&&s.selected).map(s=>s.name).join(',')}:r));setSaved(false);setConfiguring(false)}} />}
    </>
  )
}

function ConfigureCodeLookupSetting({ onClose, onContinue }: { onClose: () => void; onContinue:(systems:AdminRow[],sets:AdminRow[])=>void }) {
  const [systems,setSystems]=useState(LOOKUP_CODE_SYSTEMS)
  const [sets,setSets]=useState(LOOKUP_REFERENCE_SETS)
  const pane = (title: string, first: string, rows: AdminRow[]) => (
    <div style={{ flex: '1 1 0', minWidth: 0, display: 'flex', flexDirection: 'column', border: '1px solid #909090', background: '#fff' }}>
      <div style={{ background: '#dcd7d2', fontWeight: 700, padding: '4px 6px' }}>{title}</div>
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: 3 }}>
        <PBDataWindow<AdminRow>
          rows={rows}
          columns={[
            { key: 'name', header: first, width: 170, headAlign: 'center' },
            { key: 'available', header: 'Available', width: 76, align: 'center', render: (r,i) => <PBCheckbox checked={Boolean(r.available)} onChange={v=>(title==='Code System Settings'?setSystems:setSets)(all=>all.map((x,j)=>i===j?{...x,available:v,selected:v?x.selected:false}:x))} tutorialId={`host.mois.field.cih-lookup-${title==='Code System Settings'?'system':'set'}-available-${i+1}`} /> },
            { key: 'selected', header: 'Selected', width: 76, align: 'center', render: (r,i) => <PBCheckbox checked={Boolean(r.selected)} disabled={!r.available} onChange={v=>(title==='Code System Settings'?setSystems:setSets)(all=>all.map((x,j)=>i===j?{...x,selected:v}:x))} tutorialId={`host.mois.field.cih-lookup-${title==='Code System Settings'?'system':'set'}-selected-${i+1}`} /> },
          ]}
        />
      </div>
    </div>
  )
  return (
    <EditorWindow title="Configure Code Lookup Setting" id="configure-code-lookup-setting" width={780} height={540} onClose={onClose}>
      <div className={cx('pb-row')} style={{ flex: '1 1 auto', minHeight: 0, alignItems: 'stretch', gap: 0, padding: 8, background: 'var(--pb-face)' }}>
        {pane('Code System Settings', 'Code System', systems)}
        {pane('Reference Set Settings', 'Reference Set', sets)}
      </div>
      <Footer buttons={['Continue', 'Cancel']} onPress={label=>label==='Continue'?onContinue(systems,sets):onClose()} />
    </EditorWindow>
  )
}
