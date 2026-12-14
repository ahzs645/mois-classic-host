import {withIcyOpsReport,recordIcyOpsReport,saveIcyOpsCsv,icyOpsReports,icyOpsReportOutcomes,icyOpsParameterChecks} from '../data/cih-icy-operational-reports'
import {withPreference322Spec,preference322ParameterPatch,recordPreference322Report,preference322InitialParameters,preference322ParameterChecks} from '../data/cih-preference322-reports'
import {observePreference322Output,isPreference322} from '../data/cih-preference322-source'
import {isDowntime563} from '../data/cih-downtime563-source'
import {withDowntime563Spec,recordDowntime563Spec,downtime563ParameterChecks} from '../data/cih-downtime563-reports'
import {postCovid261Reports,withPostCovid261Report,recordPostCovid261Report,isPostCovid261Sheet,postCovid261SheetRows,savePostCovid261Csv} from '../data/cih-postcovid261-reports'
import {CihPostCovid261CsvReview} from './CihPostCovid261Reports'
import {withHarbourConnectionReport,recordHarbourConnectionReport,saveHarbourConnectionCsv} from '../data/cih-harbour-connection-source'
import {recordHarbourOrderReport,saveHarbourOrderCsv} from '../data/cih-harbour-order-source'
import {withMaternity257Report,recordMaternity257Report,maternity257Reports,isMaternity257Sheet,maternity257SheetRows,applyMaternity257ReportTerm,saveMaternity257ReportCsv} from '../data/cih-maternity257-reports'
import {withClericalCareTeamReport,recordClericalCareTeamReport,clericalCareTeamPatient,recordClericalCareTeamNavigator,saveClericalCareTeamCsv} from '../data/cih-clerical-careteam-source'
import {clericalVisitRecall,withClericalVisitRecall,recordClericalVisitReport,isClericalVisitSheet} from '../data/cih-clerical-visit-recall-source'
import {CihClericalVisitWorksheet} from './CihClericalVisitWorksheet'
import {withClericalHuddle,recordHuddleReport,recordHuddleNavigator,huddlePatient} from '../data/cih-clerical-huddle-source'
import {clericalPap,withClericalPap,recordClericalPap,clericalPapSnapshot,isClericalPapSheet,selectClericalPapRow,deleteClericalPapRow,saveClericalPapCsv,CLERICAL_PAP_PATH} from '../data/cih-clerical-pap-source'
import {mhaLeaveReportPatient} from '../data/cih-mha-leave-source'
import {withTopsReport,recordTopsReport} from '../data/cih-tops-source'
import {withRenalSourceReport,recordRenalSourceReport,renalReportPatient,saveRenalSourceCsv} from '../data/cih-renal-source-reports'
import {withPhaseIIReportVariants,recordPhaseIIReportVariant,phaseIIReportVariants,phaseIIReportVariantOutcomes} from '../data/cih-phaseii-report-variants'
import {withPhaseIIReport,recordPhaseIIReport,phaseIIReportState,phaseIIReportOutcomes,phaseIIReportPatient,isPhaseIIAuthorSheet,phaseIISelectColumn,phaseIICutColumn,phaseIIInsertCutAtA,savePhaseIIReportCsv,deletePhaseIIReportFile,expandPhaseIIColumns} from '../data/cih-phaseii-reports'
import {usePatient} from '../data/patient-context'
import {PBButton,PBBand} from '../pb'
import {withNgcVisitReport,recordNgcVisitReport,cihNgcVisitReport,isNgcVisitSheet,filterNgcVisitSheet,applyNgcVisitReason,saveNgcVisitCsv} from '../data/cih-programme-ngc-visit-reports'
import {withNgcConnectionsReport,recordNgcConnectionsReport,cihNgcConnectionsReport,isNgcConnectionSheet,filterNgcConnectionSheet,applyNgcConnectionDateFilter,saveNgcConnectionCsv} from '../data/cih-programme-ngc-connections-report'
import {withCihProgrammeNgcReport,recordCihProgrammeNgcReport,saveCihProgrammeNgcCsv} from '../data/cih-programme-ngc-reports'
import {withCihProgrammeReport,recordCihProgrammeWaitlist,saveCihProgrammeWaitlistCsv,cihProgrammeReportSnapshot} from '../data/cih-programme-reports'
import {clericalRecallPatient} from '../data/cih-clerical-recall-report'
import {withCihHimReport,recordCihHimReport,saveCihHimCsv,cihHimNavigatorPatient} from '../data/cih-him-rcd-report'
import { cihOrderWorkflowProfile, cihOrderWorkflowRows } from '../data/cih-order-workflow'
import { withCihOrderWorkflowReport } from '../data/cih-order-workflow-reports'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useScreenReport } from '../host/screen-state'
import { cihReportsWorkspace } from '../data/cihReportsWorkspace'
import { loadReportNavigator } from '../data/reportParams'
import { patients } from '../data/patients'
import { REPORT_SPECS, reportSpecWindow } from '../data/reportSpecs'
import {
  MOIS_TODAY, rsLike, rsMatchOf, rsOptions,
  type ReportSpec, type RSContext, type RSField, type RSPick, type RSTable,
} from '../data/reportSpecs/types'
import {
  PBCheckbox, PBDataWindow, PBDropGlyph, PBInput, PBPopup, PBSelect, pbSlug, usePBPopupOwner,
} from '../pb'
import { registerAreaWindow, type AreaWindowProps } from './areaWindowRegistry'
import { DialogFooter } from './formKit'
import { useTickSet } from './listKit'
import { CmdCheck, CmdRadio, DotsButton, FieldInput, Hint, ParamFrame, ParamLine, ParamSection } from './reportKit'
import { DialogButton, WorkspaceDialogFrame } from './WorkspaceDialogFrame'

/* ============================================================================
   The Reports module's generic Selection Parameter window, and the Excel
   sheet a report sent to Excel lands in.

   WHAT IT IS. Nearly every report in the catalogue opens the same window:
   caption `Report: <Folder> - <Name>`, a bordered pane with the grey
   `Selection Parameter` band, navy section headings ruled below,
   label / control / grey-hint lines, and Ok / Cancel bottom-centre, 75px
   wide and 12px apart (screens/reportKit ParamFrame). This component draws that window from a declarative
   `ReportSpec` (data/reportSpecs), one registered area window per spec,
   `report-params-<spec.id>`, so the hundred-odd reports share one layout and
   differ only in their fields — each with its own title and parameters.

   PROVENANCE: the frame is measured off 304042 `bcde4768` (Aging Report)
   and `10cf8bd2` (Detailed Activity Report), 670x540, and matches the older
   hand-built windows in screens/ReportParameterWindows.tsx (304026
   `8a07e40a`, 304028 `bb9b44f3`). Each spec cites its own window and page
   captures in its `provenance`.

   BEHAVIOUR
   · "…" opens the field's picker — a small list window over the parameter
     window (the Patient Status picker ticks several; the others pick one).
     INFERRED: the pickers are not captured for most reports; their shape
     follows the Patient Status list the Age/Sex article describes ("Use the
     ellipsis to view to list of patient statuses … Check the boxes").
   · The `%` wildcard (304049): "For any report that has a CONTAINS argument,
     BEGINS with, or ENDS with, this single, wildcard character will find all
     entries (e.g. use A%A to find every item with two A's in it)". Text
     parameters filter the sample rows through `rsLike`; a drop-down marked
     `editable` takes a typed `%`.
   · Ok: a ticked Chart Navigator switch loads the navigator with the rows'
     charts and opens it; a ticked Excel switch (or an Excel-only report)
     opens the rows in the Excel sheet below; anything else prints into the
     Print Preview (`print-preview`), where Print All / Cancel finish it.
   · Cancel and the title-bar × close.

   THE EXCEL SHEET (`report-excel`) is an emulator affordance: MOIS writes a
   CSV and Windows opens it in Excel, outside MOIS. The stage draws a plain
   Excel-2010-style sheet (formula bar, column letters, row numbers, the
   report's header row in row 1) so a lesson can show where the output went.
   INFERRED — no capture of the Excel window is in the manual.

   ANCHORS (all derived from the spec and field ids)
     window        host.mois.dialog.report-params-<spec>
     edit / list   host.mois.field.<spec>-<field>      (a list: -<field>-<n>)
     range         host.mois.field.<spec>-<field>-from / -to
     drop-down     host.mois.field.<spec>-<field>
     tick box      host.mois.command.<spec>-<field>
     radio option  host.mois.command.<spec>-<field>-<option slug>
     "…"           host.mois.lookup.<spec>-<field>
     Ok / Cancel   host.mois.command.<spec>-ok / <spec>-cancel
     picker        host.mois.dialog.report-picker, its rows
                   host.mois.row.report-pick-<slug>, Ok `report-picker-ok`
   `host.screen` carries `report` (spec id), `output` (print / excel /
   chart-navigator), `choices` (`<field>:<option slug>` for every radio and
   ticked box) and `filled` (the ids of text parameters with a value — never
   the value itself).
   ========================================================================= */

type Values = Record<string, string | boolean>

/* --- initial values ------------------------------------------------------- */
function collect(fields: RSField[], out: Values, args: Record<string, unknown>) {
  const seed = (k: string, v: string | boolean) => {
    const a = args[k]
    out[k] = typeof a === typeof v ? (a as string | boolean) : v
  }
  for (const f of fields) {
    switch (f.kind) {
      case 'section': if (f.right) collect([f.right], out, args); break
      case 'text': seed(f.id, f.value ?? ''); break
      case 'range': seed(`${f.id}From`, f.from ?? ''); seed(`${f.id}To`, f.to ?? ''); break
      case 'select': seed(f.id, f.value ?? ''); break
      case 'radio': seed(f.id, f.value ?? f.options[0] ?? ''); break
      case 'check': seed(f.id, f.checked ?? false); break
      case 'list': for (let i = 1; i <= f.count; i++) seed(`${f.id}${i}`, ''); break
      case 'row': collect(f.fields, out, args); break
      case 'columns': f.columns.forEach((c) => collect(c, out, args)); break
      default: break
    }
  }
}

function walk(fields: RSField[], visit: (f: RSField) => void) {
  for (const f of fields) {
    visit(f)
    if (f.kind === 'section' && f.right) walk([f.right], visit)
    if (f.kind === 'row') walk(f.fields, visit)
    if (f.kind === 'columns') f.columns.forEach((c) => walk(c, visit))
  }
}

export function reportContext(values: Values): RSContext {
  const val = (id: string) => (typeof values[id] === 'string' ? (values[id] as string) : '')
  return {
    p: values, val, on: (id) => values[id] === true, like: rsLike, today: MOIS_TODAY, patients,
  }
}

/* --- the output ----------------------------------------------------------- */
const fill = (s: string, ctx: RSContext) => s.replace(/\{(\w+)\}/g, (_, k: string) => ctx.val(k) || (k === 'today' ? ctx.today : ''))

/** the table's rows after its parameter filters; raw markup lines kept */
export function reportRows(t: RSTable, ctx: RSContext): (string[] | string)[] {
  const all = typeof t.rows === 'function' ? t.rows(ctx) : t.rows
  const keep = (r: string[]) => (t.filters ?? []).every((f) => {
    const mode = f.modeField ? rsMatchOf(ctx.val(f.modeField)) : f.mode
    return rsLike(ctx.val(f.field), r[f.col] ?? '', mode)
  })
  return all.filter((r) => typeof r === 'string' || keep(r))
}

export function reportPages(spec: ReportSpec, ctx: RSContext): string[] {
  if (spec.pages) return spec.pages(ctx)
  const t = spec.output
  if (!t) return ['']
  const rows = reportRows(t, ctx)
  const cells = rows.filter((r): r is string[] => typeof r !== 'string')
  const footer = typeof t.footer === 'function' ? t.footer(ctx, cells)
    : t.footer ?? ['', `**TOTAL RECORDS: ${cells.length}**`]
  const serviceEvents = spec.id === 'service-episodes-mrp' && ctx.on('serviceEvent')
  const cols = `%COLS:${(serviceEvents ? [18, 16, 28, 10, 10, 10, 8] : t.cols).join(',')}%`
  const head = [
    ...(t.clinic === false ? [] : [`**${t.clinic ?? 'MOIS TEST CLINIC'}**`]),
    ...fill(t.title, ctx).split('\n').map((l) => (l.startsWith('%') ? l : `%TITLE%${l}`)),
    ...(t.subtitle ? fill(t.subtitle, ctx).split('\n').map((l) => (l.startsWith('%') ? l : `%SUB%${l}`)) : []),
    cols,
    `%TH%${[...t.head, ...(serviceEvents ? ['SERVICE PHASE'] : [])].join('|')}`,
  ]
  /* 32 body lines to a page, the header repeated */
  const body = rows.map((r) => (typeof r === 'string' ? r : `%TR%${(spec.id === 'service-episodes-mrp' ? r.slice(0, serviceEvents ? 7 : 6) : r).join('|')}`))
  const pages: string[] = []
  for (let i = 0; i < Math.max(1, body.length); i += 32) {
    const slice = body.slice(i, i + 32)
    /* a raw line resets the column grid; put it back after one */
    const lines = slice.flatMap((l, j) => (l.startsWith('%TR%') && j > 0 && !slice[j - 1]!.startsWith('%TR%') ? [cols, l] : [l]))
    pages.push([...head, ...lines, ...(i + 32 >= body.length ? footer : [])].join('\n'))
  }
  return pages
}

function excelSheet(spec: ReportSpec, ctx: RSContext): { head: string[]; rows: string[][] } {
  const t = spec.output
  if (!t) return { head: [], rows: [] }
  const cells = reportRows(t, ctx).filter((r): r is string[] => typeof r !== 'string')
    .map((r) => r.map((c) => c.replace(/\*\*/g, '')))
  const rows = t.excelRows ? t.excelRows(ctx, cells) : cells
  /* the head after the rows: a sheet whose columns follow the parameters may
     settle them while building its rows (practiceAccess.ts) */
  const head = typeof t.excelHead === 'function' ? t.excelHead(ctx) : t.excelHead ?? t.head
  return { head, rows }
}

/* --- the controls ----------------------------------------------------------- */
const REQUIRED_FILL: CSSProperties = { background: 'var(--pb-dw-flag, #f8c7a8)' }

/** a drop-down a value can be typed into — `%` included */
function EditCombo({ value, options, w, anchor, disabled, onChange }: {
  value: string; options: readonly string[]; w: number; anchor?: string; disabled?: boolean; onChange: (v: string) => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)
  const owner = usePBPopupOwner()
  const listId = `${owner}-list`
  return (
    <span ref={ref} className="pb-inputgroup" style={{ width: w }}>
      <input
        className="pb-field"
        value={value}
        disabled={disabled}
        data-tutorial-id={anchor}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'F4' || (e.altKey && e.key === 'ArrowDown')) { e.preventDefault(); setOpen((o) => !o) } if (e.key === 'Escape') setOpen(false) }}
        onBlur={() => setOpen(false)}
      />
      <button
        type="button" className="pb-inputgroup__btn pb-inputgroup__btn--drop" tabIndex={-1} disabled={disabled}
        onMouseDown={(e) => { e.preventDefault(); setOpen((o) => !o) }}
      >
        <PBDropGlyph />
      </button>
      {open && (
        <PBPopup id={listId} anchorRef={ref} owner={owner} className="pb-dddw__list" minWidth="anchor">
          <table className="pb-dddw__table" role="listbox">
            <tbody>
              {options.map((o) => (
                <tr key={o} role="option" aria-selected={o === value} className={o === value ? 'is-current' : undefined}
                  onMouseDown={(e) => { e.preventDefault(); onChange(o); setOpen(false) }}>
                  <td>{o || ' '}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </PBPopup>
      )}
    </span>
  )
}

/** the "…" picker: a list over the parameter window (also the report
    builders' concept pickers) */
export function ReportPicker({ pick, value, onOk, onCancel }: { pick: RSPick; value: string; onOk: (v: string) => void; onCancel: () => void }) {
  const options = rsOptions(pick.options).filter(Boolean)
  const code = (o: string) => o.split(' - ')[0]!.trim()
  const [cur, setCur] = useState(() => Math.max(0, options.findIndex((o) => code(o) === value || o === value)))
  const ticked = useTickSet<string>(() => value.split(',').map((s) => s.trim()).filter(Boolean))
  const rows = options.map((o) => ({ o, code: code(o), description: o.includes(' - ') ? o.split(' - ').slice(1).join(' - ') : o }))
  const ok = () => {
    if (pick.multi) onOk(options.map(code).filter((c) => ticked.has(c)).join(','))
    else onOk(pick.options === 'charts' ? code(options[cur] ?? '') : options[cur] ?? '')
  }
  return (
      <WorkspaceDialogFrame id="report-picker" title={pick.multi ? 'Select Codes' : pick.title} width={pick.multi ? 375 : 380} height={pick.multi ? 385 : 360} controls={false} onClose={onCancel} zIndex={90}>
        <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: 6 }}>
          <PBDataWindow
            rows={rows}
            current={cur}
            onCurrentChange={setCur}
            onActivate={pick.multi ? undefined : () => ok()}
            rowTutorialId={(r) => `host.mois.row.report-pick-${pbSlug(r.code)}`}
            columns={[
              ...(pick.multi ? [{
                key: 'tick', header: 'Select', width: 58,
                render: (r: { o: string; code: string }) => (
                  <PBCheckbox checked={ticked.has(r.code)} onChange={(v) => ticked.set(r.code, v)} />
                ),
              }] : []),
              ...(pick.multi ? [{ key: 'code', header: 'Code', width: 80 }, { key: 'description', header: 'Description' }] : [{ key: 'o', header: 'Description' }]),
            ]}
          />
        </div>
        <DialogFooter plain gap={19} padding="4px 0 10px">
          <DialogButton id="report-picker-ok" width={75} isDefault onClick={ok}>Ok</DialogButton>
          <DialogButton id="report-picker-cancel" width={75} onClick={onCancel}>Cancel</DialogButton>
        </DialogFooter>
      </WorkspaceDialogFrame>
  )
}

/*37140384: exact original666x746 coordinates, scoped to the historical profile.
 * The real ParamFrame, field handlers, sixteen rows and commands remain intact. */
const LS18='[data-tutorial-id="host.mois.dialog.report-params-patient-connections"]:has(style[data-levelset2018-connections-fidelity])'
const LEVELSET2018_CONNECTIONS_CSS=`
${LS18}{padding:0 7px 7px;background:#a6a6a6;box-shadow:none;--pb-font:Arial,sans-serif;--pb-fs:11px;--pb-row-h:17px;--pb-dropdown-button-width:20px}
${LS18}>.pb-titlebar{height:33px;margin:0 -7px;position:relative;background:#a0a0a0;font:14px Arial,sans-serif;padding:0}
${LS18}>.pb-titlebar .pb-titlebar__text{flex:1;text-align:center}
${LS18}>.pb-titlebar .pb-titlebar__icon{position:absolute;left:10px;margin:0}
${LS18}>.pb-titlebar .pb-titlebar__spacer{display:none}
${LS18}>.pb-titlebar .pb-titlebar__buttons{position:absolute;right:5px;top:0;height:22px}
${LS18}>.pb-titlebar .pb-titlebar__btn--close{width:34px;height:22px;border:1px solid #80534d;background:#c56758;color:#000}
${LS18} .rk-pane+div{padding:12px 45px 12px 0!important;gap:13px!important}
${LS18} .rk-pane+div .pb-btn{background:#ddd;border-color:#888}
${LS18} .rk-body{position:relative;padding:0;overflow:auto}
${LS18} .rk-sec{position:absolute;width:100%;height:23px;min-height:23px;margin:0!important;padding:0 10px}
${LS18} .rk-sec:has([data-ls18-section="Patient Detail"]){top:0}
${LS18} .rk-sec:has([data-ls18-section="Patient Statuses"]){top:108px;height:28px}
${LS18} .rk-sec:has([data-ls18-section="Patient Connections"]){top:166px;height:25px}
${LS18} .rk-sec:has([data-ls18-section="Patient Connections"])>.pb-row{gap:28px!important}
${LS18} .pb-check--radio:has([data-tutorial-id="host.mois.command.patient-connections-match-patient-has-at-least-1-connection-listed-below"]){margin-left:23px}
${LS18} .rk-line{position:absolute;left:0;right:0;margin:0!important;padding:0 9px;min-height:20px;height:20px;gap:4px}
${LS18} .rk-line>.pb-form__label[style*="width: 0px"]{display:none}
${LS18} .rk-line:has([data-tutorial-id="host.mois.field.patient-connections-serviceCenter"]){top:28px}
${LS18} .rk-line:has([data-tutorial-id="host.mois.field.patient-connections-provider"]){top:48px}
${LS18} .rk-line:has([data-tutorial-id="host.mois.field.patient-connections-age-from"]){top:68px}
${LS18} .rk-line:has([data-tutorial-id="host.mois.field.patient-connections-lastContact"]){top:89px}
${LS18} .rk-line:has([data-tutorial-id="host.mois.field.patient-connections-statusMode"]){top:140px}
${LS18} .rk-line:has([data-tutorial-id="host.mois.command.patient-connections-match-patient-has-all-connections-listed-below"]){top:195px}
${LS18} .ls18-connection-head{position:absolute;left:9px;top:221px;display:grid;grid-template-columns:119px 129px 258px;column-gap:7.5px;white-space:nowrap}
${LS18} .rk-line:has([data-tutorial-id^="host.mois.field.patient-connections-role"]){height:20px;min-height:20px}
${LS18} .rk-line:has([data-tutorial-id^="host.mois.field.patient-connections-role"])>span:last-child{gap:7.5px!important}
${LS18} .ls18-rule{position:absolute;left:0;right:0;top:558px;margin:0!important}
${LS18} .rk-line:has([data-tutorial-id="host.mois.command.patient-connections-excel"]){top:568px}
${LS18} .rk-line:has([data-tutorial-id="host.mois.command.patient-connections-navigator"]){top:590px;padding-left:108px}
${LS18} .pb-inputgroup__btn{height:17px}
${LS18} .pb-check{line-height:17px}
${Array.from({length:16},(_,i)=>`${LS18} .rk-line:has([data-tutorial-id="host.mois.field.patient-connections-role${i+1}"]){top:${237+i*20}px}`).join('\n')}
`

/* --- the window ------------------------------------------------------------ */
export function ReportSpecParams({ spec: capturedSpec, args, close, open }: AreaWindowProps & { spec: ReportSpec }) {
  const activePatient=usePatient()
  const sourceSpec = withPhaseIIReport(withNgcVisitReport(withNgcConnectionsReport(withCihProgrammeNgcReport(withCihProgrammeReport(withCihHimReport(withCihOrderWorkflowReport(capturedSpec)))))),activePatient.chart)
  const huddleBase=withClericalPap(withTopsReport(withRenalSourceReport(withPhaseIIReportVariants(sourceSpec,activePatient.chart),activePatient.chart),activePatient.chart),activePatient.chart)
  const finalBase=withPostCovid261Report(withHarbourConnectionReport(withMaternity257Report(withClericalCareTeamReport(withClericalVisitRecall(withClericalHuddle(huddleBase))),activePatient.chart)),activePatient.chart)
  const sourceProfileBase=withIcyOpsReport(withDowntime563Spec(finalBase,activePatient.chart),activePatient.chart)
  icyOpsReports.use()
  const [values, setValues] = useState<Values>(() => { const v: Values = {}; collect(withPreference322Spec(sourceProfileBase,activePatient.chart).fields, v, preference322InitialParameters(activePatient.chart,sourceProfileBase.id,args)); return v })
  const spec=withPreference322Spec(sourceProfileBase,activePatient.chart,values)
  const [picking, setPicking] = useState<{ key: string; pick: RSPick } | null>(null)
  const set = (k: string, v: string | boolean) => setValues((p) => ({ ...p, [k]: v, ...(spec.id === 'patient-preference-settings' && k === 'code' ? { codeDescription: v === '01003' ? 'VIOLENCE RISK ASSESSMENT' : '' } : {}), ...preference322ParameterPatch(activePatient.chart,k,v) }))
  const str = (k: string) => (typeof values[k] === 'string' ? (values[k] as string) : '')
  const labelW = spec.labelW ?? 90
  const sid = spec.id
  useScreenReport(icyOpsParameterChecks(activePatient.chart,sid,values))
  useScreenReport(preference322ParameterChecks(activePatient.chart,sid,values))
  // Exact archived37140384 capture: empty criteria captions have no95px labelcolumn.
  const historicalLevelsetConnections = sid === 'patient-connections' && spec.provenance.startsWith('Historical37140382;')
  useScreenReport(downtime563ParameterChecks(activePatient.chart,sid,values))

  /* what the window reports: slugs and booleans, never typed text */
  let excel = spec.excelOnly === true
  let navigator = false
  const choices: string[] = []
  const filled: string[] = []
  walk(spec.fields, (f) => {
    if (f.kind === 'check') {
      const greyed = f.disabled === true || (!!f.disabledIf && values[f.disabledIf.field] === f.disabledIf.is)
      if (values[f.id] === true && !greyed) {
        choices.push(f.id)
        if (f.output === 'excel') excel = true
        if (f.output === 'navigator') navigator = true
      }
    } else if (f.kind === 'radio' || (f.kind === 'select' && !f.editable)) {
      if (str(f.id)) choices.push(`${f.id}:${pbSlug(str(f.id))}`)
      const out = f.kind === 'radio' ? f.outputs?.[str(f.id)] : undefined
      if (out === 'excel') excel = true
      if (out === 'navigator') navigator = true
    } else if (f.kind === 'text' || f.kind === 'select') {
      if (str(f.id)) filled.push(f.id)
    } else if (f.kind === 'range') {
      if (str(`${f.id}From`) || str(`${f.id}To`)) filled.push(f.id)
    } else if (f.kind === 'list') {
      for (let i = 1; i <= f.count; i++) if (str(`${f.id}${i}`)) filled.push(`${f.id}${i}`)
    }
  })
  useScreenReport(sid === 'visit-mode-code-status' ? { visitReportType: str('reportType') } : {})
  if (sid === 'visit-mode-code-status' && str('reportType') === 'Advanced') excel = true
  const output = navigator ? 'chart-navigator' : excel ? 'excel' : 'print'
  phaseIIReportVariants.use()
  phaseIIReportState.use()
  useScreenReport({...icyOpsReportOutcomes(activePatient.chart,sid,values),...clericalPapSnapshot(),...phaseIIReportVariantOutcomes(activePatient.chart),...phaseIIReportOutcomes(activePatient.chart),...cihProgrammeReportSnapshot(), report: sid, output, choices: choices.join(','), filled: filled.join(',') })

  const ok = () => {
    const ctx = reportContext(values)
    const name = spec.name
    if(sid==='service-episodes-mrp')recordCihHimReport(ctx,output)
    if(sid==='order-status')recordCihProgrammeWaitlist(ctx)
    recordCihProgrammeNgcReport(sid,ctx)
    recordNgcConnectionsReport(sid,ctx)
    recordNgcVisitReport(sid,ctx)
    recordMaternity257Report(sid,ctx,activePatient.chart)
    recordPhaseIIReport(sid,ctx,activePatient.chart)
    recordClericalPap(sid,ctx,activePatient.chart)
    recordHuddleReport(sid,ctx)
    recordHarbourOrderReport(sid,ctx,spec.output?reportRows(spec.output,ctx):[])
    recordClericalVisitReport(sid,ctx)
    recordClericalCareTeamReport(sid,ctx)
    recordHarbourConnectionReport(sid,ctx)
    recordPhaseIIReportVariant(sid,ctx,activePatient.chart)
    recordRenalSourceReport(sid,ctx,activePatient.chart)
    recordIcyOpsReport(sid,ctx,activePatient.chart)
    recordTopsReport(sid,ctx,activePatient.chart)
    recordPostCovid261Report(sid,ctx,activePatient.chart)
    const resultRows = spec.output ? reportRows(spec.output, ctx).filter(row => typeof row !== 'string').length : 0
    cihReportsWorkspace.set(previous => ({ ...previous, runs: previous.runs + 1, lastReport: sid, lastOutput: output, rows: resultRows, exported: false }))
    if (navigator) {
      const t = spec.output
      const rows = t ? reportRows(t, ctx).filter((r): r is string[] => typeof r !== 'string') : []
      const charts = rows.map((r) => r[t?.chartCol ?? -1] ?? '').filter((c) => patients.some((p) => p.chart === c)||!!huddlePatient(c)||!!clericalCareTeamPatient(c)||!!renalReportPatient(c)||!!cihHimNavigatorPatient(c)||!!phaseIIReportPatient(c)||!!mhaLeaveReportPatient(c)||(sid==='clerical-recall-list'&&!!clericalRecallPatient(c)))
      const list = [...new Set(charts)].map((chart) => {
        const p = patients.find((x) => x.chart === chart)??huddlePatient(chart)??clericalCareTeamPatient(chart)??renalReportPatient(chart)??cihHimNavigatorPatient(chart)??phaseIIReportPatient(chart)??mhaLeaveReportPatient(chart)??(sid==='clerical-recall-list'?clericalRecallPatient(chart):undefined)
        return { chart, name: p ? `${p.last},${p.first}` : chart, description: spec.navigatorLabel ?? name.toUpperCase() }
      })
      loadReportNavigator(list)
      recordHuddleNavigator(list)
      recordClericalCareTeamNavigator(list)
      close()
      open('chart-navigator')
      return
    }
    if (excel) {
      const sheet = excelSheet(spec, ctx)
      recordPreference322Report(sid,activePatient.chart,ctx,'csv',sheet.head,sheet.rows)
      open('report-excel', { title: name, head: sheet.head, rows: sheet.rows })
      return
    }
    /* `bare`: the page is only what the report prints — no emulator
       `title · Page n` line over it (v02.31.23 Print Preview, Drive `Bright
       Health Presentation/` 2026-08-11 3.41.34 PM) */
    const pages=reportPages(spec,ctx);recordDowntime563Spec(sid,activePatient.chart,ctx,pages)
    if(spec.output)recordPreference322Report(sid,activePatient.chart,ctx,'print',spec.output.head,reportRows(spec.output,ctx).filter((r):r is string[]=>typeof r!=='string'),pages)
    open('print-preview', { title: name, pages, bare: true, landscape: spec.landscape })
  }

  const dots = (key: string, pick: RSPick | undefined, disabled?: boolean) => pick && (
    <DotsButton id={`${sid}-${key}`} disabled={disabled} onClick={() => setPicking({ key, pick })} />
  )

  const off = (f: { disabled?: boolean; disabledIf?: { field: string; is: string | boolean } }) =>
    f.disabled === true || (!!f.disabledIf && values[f.disabledIf.field] === f.disabledIf.is)
  const control = (f: RSField, k: number): ReactNode => {
    if (f.visibleIf && values[f.visibleIf.field] !== f.visibleIf.is) return null;
    switch (f.kind) {
      case 'text': {
        const input = (
          <FieldInput
            id={`${sid}-${f.id}`}
            align={f.align}
            w={f.dots ? '100%' : f.w ?? 172}
            style={f.required ? REQUIRED_FILL : {}}
            value={str(f.id)}
            disabled={off(f)}
            onChange={(v) => set(f.id, v)}
          />
        )
        return (
          <span key={k} className="pb-row" style={{ gap: 6 }}>
            {f.dots ? <span className="pb-inputgroup" style={{ width: sid === 'prescriptions-dates' && /^med\d+$/.test(f.id) ? 465 : sid === 'prescriptions-dates' && /^conc\d+$/.test(f.id) ? 200 : f.w ?? 172 }}>{input}{dots(f.id, f.dots, off(f))}</span> : input}
            <Hint>{f.hint}</Hint>
          </span>
        )
      }
      case 'range': {
        const box = (end: 'From' | 'To') => (
          <FieldInput
            id={`${sid}-${f.id}-${end.toLowerCase()}`}
            align="center"
            w={f.w ?? 84}
            style={f.required && end === 'From' ? REQUIRED_FILL : {}}
            value={str(`${f.id}${end}`)}
            onChange={(v) => set(`${f.id}${end}`, v)}
          />
        )
        return <span key={k} className="pb-row" style={{ gap: 6 }}>{box('From')}<span style={{ padding: '0 8px' }}>{f.joiner ?? 'to'}</span>{box('To')}<Hint>{f.hint}</Hint></span>
      }
      case 'select': {
        const options = rsOptions(f.options)
        const anchor = `host.mois.field.${sid}-${f.id}`
        return (
          <span key={k} className="pb-row" style={{ gap: 6 }}>
            {f.editable
              ? <EditCombo value={str(f.id)} options={options} w={f.w ?? 172} anchor={anchor} disabled={off(f)} onChange={(v) => set(f.id, v)} />
              : <PBSelect w={f.w ?? 172} options={options} value={str(f.id)} disabled={off(f)} data-tutorial-id={anchor} onChange={(e) => set(f.id, e.target.value)} />}
            <Hint>{f.hint}</Hint>
          </span>
        )
      }
      case 'radio':
        return (
          <span key={k} style={{ display: 'flex', flexDirection: f.column ? 'column' : 'row', gap: f.column ? 5 : 18, alignItems: f.column ? 'flex-start' : 'center' }}>
            {f.options.map((o) => {
              return (
                <CmdRadio key={o} id={`${sid}-${f.id}-${pbSlug(o)}`} name={`${sid}-${f.id}`} label={o}
                  checked={str(f.id) === o} onChange={() => set(f.id, o)} />
              )
            })}
            <Hint>{f.hint}</Hint>
          </span>
        )
      case 'check': {
        return (
          <span key={k} className="pb-row" style={{ gap: 6, color: '#000', fontWeight: 400 }}>
            <CmdCheck
              id={`${sid}-${f.id}`}
              label={f.text}
              checked={values[f.id] === true}
              disabled={off(f)}
              onChange={(v) => set(f.id, v)}
            />
            <Hint>{f.hint}</Hint>
          </span>
        )
      }
      case 'note':
        return <span key={k} style={{ whiteSpace: 'nowrap', color: '#000', fontWeight: 400 }}>{f.text}</span>
      case 'row':
        return <span key={k} className="pb-row" style={{ gap: 10 }}>{f.fields.map((x, j) => control(x, j))}</span>
      default:
        return null
    }
  }

  const line = (label: ReactNode, body: ReactNode, key: number | string, flushCriteria = false) => (
    <ParamLine key={key} label={label} w={flushCriteria ? 0 : labelW} style={spec.labelIndent !== undefined ? { paddingLeft: spec.labelIndent } : undefined}>{body}</ParamLine>
  )

  const render = (fields: RSField[], numbered = false): ReactNode => fields.filter(f => !f.visibleIf || values[f.visibleIf.field] === f.visibleIf.is).map((f, i) => {
    if (!numbered && f.kind === 'row' && f.fields[0]?.kind === 'text' && ((sid === 'prescriptions-dates' && /^med\d+$/.test(f.fields[0].id)) || (sid === 'labcodes-dates' && /^labCode\d+$/.test(f.fields[0].id)))) {
      const medication = sid === 'prescriptions-dates';
      if (f.fields[0].id !== (medication ? 'med1' : 'labCode1')) return null;
      return <div key={i} className="cih-numbered-report-lines" style={{ height: medication ? 126 : 114, overflowY: 'auto' }}>{render(fields.slice(i, i + (medication ? 8 : 9)), true)}</div>;
    }
    switch (f.kind) {
      case 'section':
        return (
          <ParamSection key={i}>
            {f.right ? <span className="pb-row" style={{ gap: historicalLevelsetConnections ? 16 : 24 }}>{historicalLevelsetConnections ? <span data-ls18-section={f.label}>{f.label}</span> : f.label}{control(f.right, 0)}</span> : historicalLevelsetConnections ? <span data-ls18-section={f.label}>{f.label}</span> : f.label}
          </ParamSection>
        )
      case 'note':
        if (historicalLevelsetConnections && f.text.includes('Connection Role') && f.text.includes('Connection Resource')) return <div key={i} className="ls18-connection-head"><span>Connection Role</span><span>Connection Resource</span><span>Connection</span></div>;
        return <div key={i} style={{ padding: `3px 10px 3px ${10 + (f.indent ?? 0)}px` }}>{f.text}</div>
      case 'rule':
        return <div key={i} className={historicalLevelsetConnections ? 'ls18-rule' : undefined} style={{ borderTop: '1px solid #c8c8c8', margin: '4px 0' }} />
      case 'row':
        if(isDowntime563(activePatient.chart)&&sid==='unresulted-orders'&&f.fields.some(child=>child.kind==='text'&&child.id==='types')){
          const choices=[['IMAGE','Image [Rad]'],['PROCEDURE','Procedure'],['LAB','Lab'],['CONSULTATION','Consultation'],['INTERVENTION','Intervention'],['MISC','Misc']]as const
          const selected=String(values.types??'').split(',').map(value=>value.trim()).filter(Boolean)
          return <div key={i} className="pb-row" style={{padding:'2px 12px',gap:18,alignItems:'start'}}><div style={{display:'grid',gridTemplateColumns:'repeat(3,auto)',columnGap:10,rowGap:4}}>{choices.map(([code,label])=><PBCheckbox key={code} label={label} checked={selected.includes(code)} tutorialId={'host.mois.field.'+sid+(code==='CONSULTATION'?'-types':'-type-'+code.toLowerCase())} onChange={checked=>set('types',choices.map(([key])=>key).filter(key=>key===code?checked:selected.includes(key)).join(','))}/>)}</div><span className="pb-row" style={{gap:6}}>Order Source:<PBSelect w={110} options={['','Internal','External']} value={str('source')} onChange={event=>set('source',event.target.value)} data-tutorial-id={'host.mois.field.'+sid+'-source'}/><Hint>(optional)</Hint></span></div>
        }
        if (['prescriptions-dates', 'labcodes-dates'].includes(sid) && /^\d+ \)/.test(f.label ?? '')) return <ParamLine key={i} label={f.label} w={16}><span className="pb-row" style={{ gap: 7 }}>{f.fields.map((x, j) => control(x, j))}</span></ParamLine>;
        return line(f.label ? `${f.label}` : '', <span className="pb-row" style={{ gap: 10 }}>{f.fields.map((x, j) => control(x, j))}</span>, i, historicalLevelsetConnections && !f.label)
      case 'columns':
        return (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: f.columns.map(() => '1fr').join(' '), padding: '2px 0' }}>
            {f.columns.map((c, j) => <div key={j}>{render(c)}</div>)}
          </div>
        )
      case 'list': {
        const per = f.columns ?? 2
        return (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: Array.from({ length: per }, () => `${labelW}px ${f.w ?? 184}px`).join(' 1fr '), rowGap: 2, columnGap: 6, padding: '4px 10px', alignItems: 'center' }}>
            {Array.from({ length: f.count }, (_, n) => {
              const key = `${f.id}${n + 1}`
              const input = (
                <FieldInput id={`${sid}-${f.id}-${n + 1}`} w="100%" value={str(key)} onChange={(v) => set(key, v)} />
              )
              const cells = [
                <span key={`l${n}`} className="pb-form__label">{f.label} {n + 1}:</span>,
                f.dots ? <span key={`f${n}`} className="pb-inputgroup" style={{ width: f.w ?? 184 }}>{input}{dots(key, f.dots)}</span>
                  : <span key={`f${n}`} style={{ width: f.w ?? 184 }}>{input}</span>,
              ]
              return per > 1 && n % per !== per - 1 ? [...cells, <span key={`s${n}`} />] : cells
            })}
          </div>
        )
      }
      default:
        return line(f.label ?? '', control(f, 0), i, historicalLevelsetConnections && f.kind === 'radio' && !f.label)
    }
  })

  return (
    <ParamFrame
      id={`report-params-${sid}`}
      prefix={sid}
      title={spec.title ?? `Report: ${spec.folder} - ${spec.name}`}
      w={spec.width ?? 640}
      h={spec.height ?? 505}
      band={spec.band !== false}
      okLabel={spec.okLabel ?? 'Ok'}
      onOk={ok}
      onCancel={close}
      after={picking && (
        <ReportPicker
          pick={picking.pick}
          value={str(picking.key)}
          onCancel={() => setPicking(null)}
          onOk={(v) => { set(picking.key, v); setPicking(null) }}
        />
      )}
    >
      {sid === 'labcodes-dates' && <style>{`[data-tutorial-id="host.mois.dialog.report-params-labcodes-dates"] .rk-line { min-height: 19px !important; padding: 0 7px; margin-top: 0 !important; } [data-tutorial-id="host.mois.dialog.report-params-labcodes-dates"] .rk-sec { min-height: 20px !important; margin-top: 3px !important; }`}</style>}
      {sid === 'prescriptions-dates' && <style>{`
        [data-tutorial-id="host.mois.dialog.report-params-prescriptions-dates"] .rk-sec { border-bottom: 0 !important; min-height: 20px !important; margin-top: 6px !important; }
        [data-tutorial-id="host.mois.dialog.report-params-prescriptions-dates"] .rk-line { min-height: 18px !important; height: 18px; padding: 0 7px; margin-top: 0 !important; }
      `}</style>}
      {render(spec.fields)}
      {historicalLevelsetConnections && <style data-levelset2018-connections-fidelity>{LEVELSET2018_CONNECTIONS_CSS}</style>}
    </ParamFrame>
  )
}

/* --- the Excel sheet --------------------------------------------------------- */
const letter = (i: number) => (i < 26 ? String.fromCharCode(65 + i) : `${String.fromCharCode(64 + Math.floor(i / 26))}${String.fromCharCode(65 + (i % 26))}`)

function ExcelSheetWindow({ args, close }: AreaWindowProps) {
  postCovid261Reports.use()
  const title = typeof args.title === 'string' ? args.title : 'Report'
  const sourceSheet=phaseIIReportState.use(),sheetPatient=usePatient()
  const visit=clericalVisitRecall.use()
  const pap=clericalPap.use(),[papSaveAs,setPapSaveAs]=useState(false),[papPath,setPapPath]=useState(CLERICAL_PAP_PATH)
  const capturedHead = Array.isArray(args.head) ? args.head.map(String) : []
  const phaseIISheet=isPhaseIIAuthorSheet(sheetPatient.chart,capturedHead)
  const head=phaseIISheet?sourceSheet.sheetHead:capturedHead
  const rawRows = Array.isArray(args.rows) ? (args.rows as unknown[]).map((r) => (Array.isArray(r) ? r.map(String) : [])) : []
  cihNgcConnectionsReport.use()
  cihNgcVisitReport.use()
  const [ngcReason,setNgcReason]=useState('')
  const maternitySheetState=maternity257Reports.use(),[maternityTerm,setMaternityTerm]=useState('')
  const maternitySheet=isMaternity257Sheet(head)
  const [ngcFrom,setNgcFrom]=useState(''),[ngcTo,setNgcTo]=useState('')
  const papSheet=isClericalPapSheet(head),ngcSheet=isNgcConnectionSheet(head),ngcVisit=isNgcVisitSheet(head),rowsBeforePostCovid=isClericalVisitSheet(head)?visit.rows:papSheet?pap.sheetRows:phaseIISheet?sourceSheet.sheetRows:maternity257SheetRows(head,filterNgcVisitSheet(filterNgcConnectionSheet(rawRows,head),head))
  const postCovid261Sheet=isPostCovid261Sheet(head),rows=postCovid261SheetRows(head,rowsBeforePostCovid)
  useEffect(()=>{if(title==='Patient Preference Settings')observePreference322Output(sheetPatient.chart,'csv',head,rows)},[sheetPatient.chart,title,head,rows])
  const file = `${title.replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '')}.csv`
  const [cell, setCell] = useState('A1')
  const [sourceSaveAs,setSourceSaveAs]=useState(false),[sourcePath,setSourcePath]=useState('U:\\TRAINING\\PhaseII.csv')
  const result = cihReportsWorkspace.use()
  icyOpsReports.use()
  useScreenReport({...icyOpsReportOutcomes(sheetPatient.chart),...clericalPapSnapshot(),...phaseIIReportVariantOutcomes(sheetPatient.chart),...phaseIIReportOutcomes(sheetPatient.chart),...cihProgrammeReportSnapshot(), report: pbSlug(title), sheet: 'excel', rows: rows.length, cihReportRan: result.runs > 0, cihReportExported: result.exported, cihOrderWorkflowReportVisible: cihOrderWorkflowProfile.get() && cihOrderWorkflowRows().some(item => rows.some(row => row.includes(item.chart) && row.includes(item.record.str_description ?? '') && row.includes(item.record.str_status ?? ''))) })
  const cols = Math.max(head.length, 8)
  const grid = [head, ...rows]
  const th: CSSProperties = { background: '#e4ecf7', border: '1px solid #c5d2e3', fontWeight: 400, color: '#27413e', padding: '0 4px', textAlign: 'center' }
  return (
    <WorkspaceDialogFrame id="report-excel" title={isPreference322(sheetPatient.chart)?`Local CSV Review — ${file}`:postCovid261Sheet?`Local CSV Review — ${file}`:`Microsoft Excel - ${file}`} width={1000} height={620} onClose={close}>
      {!postCovid261Sheet&&<div style={{ background: '#1e7145', color: '#fff', padding: '3px 8px', flex: 'none', display: 'flex', gap: 18 }}>
        {['File', 'Home', 'Insert', 'Page Layout', 'Formulas', 'Data', 'Review', 'View'].map((m) => <span key={m}>{m}</span>)}
      </div>}
      <div className="pb-row" style={{ gap: 6, padding: '3px 6px', background: '#fff', borderBottom: '1px solid #c5d2e3', flex: 'none' }}>
        <PBInput w={64} value={cell} readOnly />
        <span style={{ fontStyle: 'italic', color: '#555' }}>fx</span>
        <PBInput w="100%" readOnly value={(() => {
          const m = /^([A-Z]+)(\d+)$/.exec(cell)
          if (!m) return ''
          const c = m[1]!.charCodeAt(0) - 65
          return grid[Number(m[2]) - 1]?.[c] ?? ''
        })()} />
      </div>
      {postCovid261Sheet&&<CihPostCovid261CsvReview/>}
      {maternitySheet&&['orders','services'].includes(maternitySheetState.current??'')&&<div className="pb-row" style={{padding:4,gap:6,background:"#fff"}}><span>{maternitySheetState.current==='orders'?'DESCRIPTION':'SERVICE EVENT'} — local worksheet filter:</span><PBInput data-tutorial-id="host.mois.field.maternity257-report-term" w={290} value={maternityTerm} onChange={e=>setMaternityTerm(e.target.value)}/><DialogButton id="maternity257-report-filter" onClick={()=>applyMaternity257ReportTerm(maternityTerm)}>Apply</DialogButton></div>}
      {ngcSheet&&<div className="pb-row" style={{padding:4,gap:6,background:"#fff"}}><span>Connection Start Date — local worksheet filter:</span><PBInput data-tutorial-id="host.mois.field.cih-ngc-connection-from" w={90} value={ngcFrom} onChange={e=>setNgcFrom(e.target.value)}/><span>to</span><PBInput data-tutorial-id="host.mois.field.cih-ngc-connection-to" w={90} value={ngcTo} onChange={e=>setNgcTo(e.target.value)}/><DialogButton id="cih-ngc-connection-filter" onClick={()=>applyNgcConnectionDateFilter(ngcFrom,ngcTo)}>Apply</DialogButton></div>}
      {ngcVisit&&<div className="pb-row" style={{padding:4,gap:6,background:"#fff"}}><span>Visit Reason — local worksheet filter:</span><PBInput data-tutorial-id="host.mois.field.cih-ngc-visit-reason-filter" w={280} value={ngcReason} onChange={e=>setNgcReason(e.target.value)}/><DialogButton id="cih-ngc-visit-reason-apply" onClick={()=>applyNgcVisitReason(ngcReason)}>Apply</DialogButton></div>}
      {isClericalVisitSheet(head)&&<CihClericalVisitWorksheet/>}
      {papSheet&&<div style={{padding:6}}><PBBand>Local CSV review — supplied administrative exclusions</PBBand><div className="pb-row" style={{gap:5,padding:5}}><PBSelect w={350} options={[{value:'',label:'Choose actual worksheet row'},...pap.sheetRows.map(row=>({value:row[1]!,label:row[1]+' — '+row[0]}))]} value={pap.selected} data-tutorial-id="host.mois.field.clerical-pap-row" onChange={event=>selectClericalPapRow(event.target.value)}/><PBButton command="clerical-pap-delete-row" disabled={!pap.selected} onClick={deleteClericalPapRow}>Delete selected row</PBButton><PBButton command="clerical-pap-save-as" onClick={()=>setPapSaveAs(true)}>Save As</PBButton></div><small>The given reviewer excludes824802 and824804 using their actual provided HYSTERECTOMY procedures. Unknown Pap result/history stays blank, not NEVER. This is a local CSV worksheet; no external Excel encryption or workstation file is claimed.</small></div>}
      {papSaveAs&&papSheet&&<WorkspaceDialogFrame id="clerical-pap-save-as" title="Save As" width={560} height={180} onClose={()=>setPapSaveAs(false)}><div style={{padding:12}}>File name:<PBInput data-tutorial-id="host.mois.field.clerical-pap-path" value={papPath} onChange={event=>setPapPath(event.target.value)}/><p>Save as type: CSV (Comma delimited) (*.csv) — local training artifact</p></div><DialogFooter><PBButton command="clerical-pap-save" onClick={()=>{if(saveClericalPapCsv(papPath))setPapSaveAs(false)}}>Save</PBButton><PBButton command="clerical-pap-cancel" onClick={()=>setPapSaveAs(false)}>Cancel</PBButton></DialogFooter></WorkspaceDialogFrame>}
      {phaseIISheet&&<div className="pb-row" style={{padding:4,gap:5}}><PBButton command="phaseii-excel-expand" onClick={expandPhaseIIColumns}>Expand Columns</PBButton><PBButton command="phaseii-excel-cut" disabled={sourceSheet.selected<0} onClick={phaseIICutColumn}>Cut</PBButton><PBButton command="phaseii-excel-insert-cut" disabled={sourceSheet.selected!==0||sourceSheet.cut<0} onClick={phaseIIInsertCutAtA}>Insert Cut Cells</PBButton><PBButton command="phaseii-excel-save-as" onClick={()=>setSourceSaveAs(true)}>Save As</PBButton><PBButton command="phaseii-excel-delete-file" disabled={!sourceSheet.loaded||sourceSheet.deleted} onClick={deletePhaseIIReportFile}>Delete saved CSV</PBButton></div>}
      {sourceSaveAs&&phaseIISheet&&<WorkspaceDialogFrame id="phaseii-excel-save-as" title="Save As" width={560} height={180} onClose={()=>setSourceSaveAs(false)}><div style={{padding:12}}><span>File name:</span><PBInput data-tutorial-id="host.mois.field.phaseii-csv-path" value={sourcePath} onChange={event=>setSourcePath(event.target.value)}/><div>Save as type: CSV (Comma delimited) (*.csv)</div></div><DialogFooter><PBButton command="phaseii-csv-save" onClick={()=>{if(savePhaseIIReportCsv(sourcePath))setSourceSaveAs(false)}}>Save</PBButton><PBButton command="phaseii-csv-cancel" onClick={()=>setSourceSaveAs(false)}>Cancel</PBButton></DialogFooter></WorkspaceDialogFrame>}
      <div data-tutorial-id="host.mois.field.excel-sheet" style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto', background: '#fff' }}>
        <table style={{ borderCollapse: 'collapse', fontFamily: 'Calibri, Arial, sans-serif', fontSize: 13, whiteSpace: 'nowrap' }}>
          <thead>
            <tr>
              <th style={{ ...th, width: 34 }} />
              {Array.from({ length: cols }, (_, i) => <th key={i} style={{ ...th, minWidth: phaseIISheet&&sourceSheet.expanded?160:90 }}>{phaseIISheet?<PBButton bare command={'phaseii-excel-column-'+letter(i).toLowerCase()} onClick={()=>phaseIISelectColumn(i)}>{letter(i)}</PBButton>:letter(i)}</th>)}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: Math.max(grid.length, 30) }, (_, r) => (
              <tr key={r}>
                <th style={th}>{r + 1}</th>
                {Array.from({ length: cols }, (_, c) => {
                  const ref = `${letter(c)}${r + 1}`
                  return (
                    <td
                      key={c}
                      onClick={() => setCell(ref)}
                      style={{
                        border: '1px solid #d4d4d4', padding: '1px 4px', height: 18, fontWeight: r === 0 ? 700 : 400,
                        outline: cell === ref ? '2px solid #217346' : undefined, outlineOffset: -2,
                      }}
                    >
                      {grid[r]?.[c] ?? ''}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pb-row" style={{ gap: 0, background: '#f0f0f0', borderTop: '1px solid #c5d2e3', flex: 'none' }}>
        <span style={{ background: '#fff', padding: '2px 14px', borderRight: '1px solid #c5d2e3', color: '#217346', fontWeight: 700 }}>{file.replace(/\.csv$/, '').slice(0, 31)}</span>
        <span className="pb-row__spacer" />
        <DialogButton id="cih-report-download" width={120} onClick={() => {
          const escape = (cell: string) => `"${cell.replace(/"/g, '""')}"`;
          const csv = [head, ...rows].map(row => row.map(escape).join(',')).join('\r\n');
          savePostCovid261Csv(head,rows,csv);
          saveCihHimCsv(head,rows,csv);
          saveClericalCareTeamCsv(head,rows,csv);
          saveHarbourConnectionCsv(head,rows,csv);
          saveRenalSourceCsv(sheetPatient.chart,head,rows,csv);
           saveIcyOpsCsv(sheetPatient.chart,head,rows,csv);
          saveCihProgrammeWaitlistCsv(head,rows,csv);
          saveCihProgrammeNgcCsv(head,rows,csv);
          saveNgcConnectionCsv(head,rows,csv);
          saveNgcVisitCsv(head,rows,csv);
          saveMaternity257ReportCsv(head,rows,csv);
          saveHarbourOrderCsv(head,rows,csv);
          const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
          const link = document.createElement('a'); link.href = url; link.download = file; link.click(); URL.revokeObjectURL(url);
          cihReportsWorkspace.set(previous => ({ ...previous, exported: true }));
        }}>Download CSV</DialogButton>
        <span style={{ padding: '2px 8px' }}>Ready</span>
      </div>
    </WorkspaceDialogFrame>
  )
}

/* --- registration: one window per spec ------------------------------------- */
for (const spec of REPORT_SPECS) {
  if (spec.window) continue
  const Window = (props: AreaWindowProps) => <ReportSpecParams {...props} spec={spec} />
  Window.displayName = `ReportParams(${spec.id})`
  registerAreaWindow(reportSpecWindow(spec), Window)
}
registerAreaWindow('report-excel', ExcelSheetWindow)
