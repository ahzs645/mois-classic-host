import {isSource770} from '../data/cih-source770'
import {CihIptSourceLauncher} from './CihIptSourceWindows'
import {IPT_CHART} from '../data/cih-ipt-contract'
import {historicalMarComplementsEnabled} from '../data/cih-historical-mar-complements'
import {MOIS_TODAY} from '../data/patients'
import {cihHealthIssueRecords,useCihHealthIssueState,selectCihHealthCondition} from '../data/cih-health-issues'
import type { MoisRecord } from '../data/charts'
import { useCihCurrentRisks } from '../data/cih-current-risk-records'
import { useAllergySession, riskItem, eventItem } from '../data/allergySession'
import { mergedFolderRecords, useCarePlanRecords } from '../data/carePlanRecords'
import { useScreenReport } from '../host/screen-state'
import { useMemo, useState } from 'react'
import { useChartExport } from '../data/chart-records'
import { genderRows, insuranceCarrierRows, serviceProviderRows } from '../data/mois'
import { usePatient } from '../data/patient-context'
import {
  SUMMARY_DEFAULT_ACCENT, SUMMARY_LINK_NODES, SUMMARY_SELECTED_ROW, headerIdentity, sectionCaption, summarySections, type SummaryRow,
} from '../data/summary'
import {
  PBButton, PBCommandRow, PBDataWindow, PBDropDownDataWindow, PBInput, PBLookup, PBViewHeader,
  type PBColumn, type PBCommand,
} from '../pb'
import { AdvancedGenderDialog } from './AdvancedGenderDialog'
import { addedSummaryBands, useSavedSummary, withAddedBands } from '../data/chartSummaryConfig'
import { nameInRed } from './DemographicsView'

/* ============================================================================
   Patient Summary — the window MOIS lands on when a chart is opened.

   Three bands: the chart-identification block (which is both how the open
   chart is displayed and how another one is found), the day-window links, and
   the summary DataWindow, whose rows are grouped into coloured section bands.

   PROVENANCE: transcribed from `reference/patient-summary-empty.png` (no
   chart loaded) and `reference/patient-summary-loaded.png` (chart 3424).
   ========================================================================= */

type Row = SummaryRow & { section: string }
const EMPTY_SOURCE_RISKS: MoisRecord[] = []

export function PatientSummaryView({ onLookup, onStepChart, onOpenChart, onOpenSection, onMrrReview, onCdxRequest, onPowerChartMatch, onIptNotification }: {
  /** opens the Advanced Lookup Service — the "…", and Search */
  onLookup: () => void
  onStepChart: (delta: 1 | -1) => void
  /** a chart number typed into Chart No. and committed with Enter */
  onOpenChart: (chart: string) => void
  /** Explicit local review helper; this is not an MRR reporting/export command. */
  onMrrReview?: () => void
  onCdxRequest?: () => void
  onPowerChartMatch?: () => void
  onIptNotification?: () => void
  /** Navigate within the current chart through the shell's normal routing. */
  onOpenSection: (node: typeof SUMMARY_LINK_NODES[keyof typeof SUMMARY_LINK_NODES] | 'conditions', recordId?: string) => void
}) {
  const patient = usePatient()
  const data = useChartExport()
  const carePlan = useCarePlanRecords(patient.chart)
  const sourceMar=historicalMarComplementsEnabled(patient.chart)
  const sourcePreferences=sourceMar?mergedFolderRecords(carePlan,'prefs',[]).filter(record=>record.str_include_demo==='Y'&&(!record.dtm_end||record.dtm_end.replace(/\D/g,'').slice(0,8)>MOIS_TODAY.replace(/\D/g,''))):EMPTY_SOURCE_RISKS
  const allergy = useAllergySession(patient.chart)
  const healthIssueState=useCihHealthIssueState()
  const localConditions=(healthIssueState[patient.chart]??EMPTY_SOURCE_RISKS).filter(record=>record.str_sensitive!=='Y')
  const sourceRisks = useCihCurrentRisks()
  const sourceRiskRows = sourceRisks[patient.chart] ?? EMPTY_SOURCE_RISKS
  const summaryData = useMemo(() => {
    if (!data) return data
    const risk = [...mergedFolderRecords(carePlan, 'risks', data.risk), ...sourceRiskRows.map((record): MoisRecord => ({ ...record, str_code: record.str_risk_code ?? '', str_description: record.str_risk_term ?? '', str_comment: record.str_note ?? '' }))].filter(record => record.str_sensitive !== 'Y' && record.str_negation !== 'Y')
    const localRisks = allergy.risks.filter(record => !record.input.stopped).map(riskItem)
    const localEvents = allergy.events.map(eventItem)
    return {
      ...data,...(sourceMar?{chart_preference:[...sourcePreferences,...data.chart_preference]}:{}), risk,health_issue:cihHealthIssueRecords(data,patient.chart,healthIssueState).filter(record=>record.str_sensitive!=='Y'),
      allergy: [...localRisks.map(item => item.record), ...data.allergy],
      reaction_risk: [...allergy.risks.filter(record => !record.input.stopped).flatMap(record => (record.input.reactions ?? []).map(reaction => ({ id_allergy: record.id, str_reaction: reaction.term.toUpperCase() }))), ...data.reaction_risk],
      adverse_event: [...localEvents.map(item => ({ ...item.record, str_report_type: item.record.str_intolerance_type })), ...data.adverse_event],
      reaction_event: [...allergy.events.flatMap(record => record.input.reactions.map(reaction => ({ id_adverse_event: record.id, str_reaction: reaction.term.toUpperCase() }))), ...data.reaction_event],
    }
  }, [data, carePlan, allergy, sourceRiskRows,healthIssueState,patient.chart,sourceMar,sourcePreferences])
  useScreenReport({
    ...(sourceMar?{cihHistoricalMarPreferenceSummaryCount:sourcePreferences.length}:{}),
    cihLocalConditionSummaryVisible:localConditions.length>0,
    cihCurrentRiskSummaryVisible: sourceRiskRows.some(record => record.id_risk?.startsWith('cih-current-risk-')),
    cihImmunizationRiskSummaryVisible: summaryData?.risk.some(record => record.str_code?.startsWith('RF')) ?? false,
    ...(isSource770(patient.chart)?{source770SummaryVisible:allergy.risks.length>0&&allergy.events.length>0,source770LegacySummaryVisible:allergy.risks.length>0}:{}),
    cihReactionSummaryVisible: allergy.risks.some(record => !record.input.stopped) && (summaryData?.allergy.some(record => record.id_allergy?.startsWith('session-risk-')) ?? false),
  })
  const [typed, setTyped] = useState(patient.chart)
  const [lastDays, setLastDays] = useState('60')
  const [requiredDays, setRequiredDays] = useState('90')
  const [genderOpen, setGenderOpen] = useState(false)
  /* Administration ▸ Chart Summaries: the bands a saved PATIENT SUMMARY
     configuration adds (art. 303353, "Last 3 INR Values") */
  const config = useSavedSummary('patient')
  const bands = (lastDays: string) => {
    const sections = summarySections(patient, summaryData, lastDays).map(section => sourceRiskRows.length > 0 && section.id === 'health-risks' ? { ...section, title: 'RISKS FOR CONDITIONS' } : section)
    // A fictional chart has no captured export. Its actual saved source records
    // still belong on Summary, without borrowing another chart's clinical data.
    if (sourceRiskRows.length && !sections.some(section => section.id === 'health-risks')) sections.push({ id: 'health-risks', title: 'RISKS FOR CONDITIONS', rows: sourceRiskRows.map(record => ({ recordId: record.id_risk, date: record.dtm_start ?? '', description: record.str_risk_term ?? '', detail: record.str_note ?? '', link: 'Risks For Conditions' })) })
    if(localConditions.length&&!sections.some(section=>section.id==='issues'))sections.push({id:'issues',title:'HEALTH ISSUES',rows:localConditions.map(record=>({recordId:record.id_health_issue,date:record.dtm_start??'',description:record.str_problem_name??'',link:'Health Issues'}))})
    if(sourceMar&&!sections.some(section=>section.id==='preferences'))sections.push({id:'preferences',title:'PREFERENCES',rows:sourcePreferences.map(record=>({recordId:record.id_chart_preference,date:record.dtm_start??'',description:record.str_preference??'',detail:record.str_instruction_code??'',instructionComment:record.str_instruction,link:'Preferences'}))})
    if(isSource770(patient.chart)&&!data){
      sections.push({id:'risks',title:'REACTION RISKS',accent:'#ec1918',rows:allergy.risks.filter(r=>!r.input.stopped).map(r=>({recordId:r.id,date:r.input.firstOccurrence??'',description:r.input.agentTerm,detail:(r.input.reactions??[]).map(x=>x.term).join(', '),link:'Reaction Risks'}))});
      sections.push({id:'adverse',title:'ADVERSE EVENTS',accent:'#ffff00',rows:allergy.events.map(e=>({recordId:e.id,date:e.input.onset,description:e.input.agents.map(a=>a.agent).join(', '),detail:e.input.reactions.map(r=>r.term).join(', '),link:'Events'}))});
    }
    return withAddedBands(sections, addedSummaryBands(config, data?.measure ?? []))
  }
  /* MOIS opens the summary with every section collapsed but the first; the
     frame remounts this window per chart, so the state starts over there */
  const [collapsed, setCollapsed] = useState<Set<string>>(
    () => new Set(bands(lastDays).filter((s) => !s.open).map((s) => s.id)),
  )

  const { rows, captions, accents, order, counts } = useMemo(() => {
    const sections = bands(lastDays)
    const rows: Row[] = []
    const captions = new Map<string, string>()
    const accents = new Map<string, string>()
    const counts = new Map<string, number>()
    /* every band the window paints, in order: a section whose rows were not
       captured is still a band and a count in MOIS */
    const order = sections.map((s) => s.id)
    for (const s of sections) {
      const caption = sectionCaption(s, lastDays, requiredDays)
      captions.set(s.id, caption)
      if (s.accent) accents.set(s.id, s.accent)
      if (s.count !== undefined) counts.set(s.id, s.count)
      for (const r of s.rows) rows.push({ ...r, section: s.id })
    }
    return { rows, captions, accents, order, counts }
  }, [lastDays, patient, requiredDays, data, config, summaryData,healthIssueState,sourcePreferences,allergy])

  const commands: PBCommand[] = [
    { label: 'New Chart' },
    { label: 'Delete Chart' },
    { label: 'Save' },
    { label: 'Undo' },
    { label: 'Refresh' },
    /* Search opens Advance Chart Search (art. 301562) — the frame raises it
       on the kit's `search` command, not the Patient Chart List */
    { label: 'Search' },
    { label: 'Previous Chart', onClick: () => onStepChart(-1) },
    { label: 'Next Chart', onClick: () => onStepChart(1) },
    { label: 'Tear Off' },
  ]

  /* Painted widths. The two 1000px captures put the four captions at 199 /
     269 / 613.5 / 900.5 and `patient-summary-loaded.png` — a window 1321px
     wider in the grid — puts them at 199 / 270 / 617 / 906. The columns do
     not move with the window, so they are painted pixels, not proportions:

         Date 0..70 | Description 70..415 | Detail 415..702 | Hyperlink 702..808

     A wider window leaves everything past Hyperlink as empty band, which is
     what `_pad` carries while the coloured bands still run the full width. */
  const columns: PBColumn<Row>[] = [
    { key: 'date', header: 'Date', width: 70, align: 'left' },
    { key: 'description', header: 'Description', width: 345, render: (r) => <>
      {r.description}
      {r.instructionComment && <div style={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>Instruction Comment:<br />{r.instructionComment}</div>}
      {r.note && <div style={{ whiteSpace: 'pre', fontFamily: 'monospace' }}>{r.note}</div>}
    </> },
    /* Detail's caption is left-aligned on its own data, not centred */
    { key: 'detail', header: 'Detail', width: 287, align: 'left' },
    {
      /* The caption is left-aligned in the column like every other one; the
         glyph is centred in it. Measured in `patient-summary-3598.png`: the
         caption's ink runs 900.5..951.5 and every glyph 937.5..949.5, so the
         glyph ends where the caption ends — which is what a centred glyph in
         a 109px column comes to, not an alignment of its own. */
      key: 'link', header: 'Hyperlink', width: 109, align: 'center', headAlign: 'left',
      /* the jump into the module that owns the row: MOIS's own glyph and
         nothing else, the way a form's LinkToMois button shows it. The module
         name is the tooltip and the accessible name, not printed text. */
      render: (r) => (r.link
        ? r.recordId?.startsWith('cih-health-issue-') ? <PBButton bare command={`cih-source-condition-summary-open-${r.recordId}`} className="pb-link pb-link--mois" title="Open Condition in MOIS" aria-label="Open Condition in MOIS" onClick={()=>{selectCihHealthCondition(patient.chart,r.recordId!);onOpenSection('conditions',r.recordId)}}/> : r.recordId?.startsWith('cih-current-risk-') ? <PBButton bare command="cih-source-risk-summary-open" className="pb-link pb-link--mois" title={`Open ${r.link} in MOIS`} aria-label={`Open ${r.link} in MOIS`} onClick={() => { if (r.link) onOpenSection(SUMMARY_LINK_NODES[r.link], r.recordId) }} /> : (
          <button
            type="button"
            className="pb-link pb-link--mois"
            title={`Open ${r.link} in MOIS`}
            aria-label={`Open ${r.link} in MOIS`}
            onClick={() => { if (r.link) onOpenSection(SUMMARY_LINK_NODES[r.link], r.recordId) }}
          />
        )
        : null),
    },
    { key: '_pad', header: '' },
  ]

  return (
    <>
      <PBViewHeader
        title="Patient Summary"
        /* `.pb-viewhead__chart` carries the 13px the capture measures and the
           gap before `Chart NNNN`; the screen used to inline its own span and
           lost both. Ink-to-ink the gap is 14px and the number ends 7px from
           the window edge. */
        right={patient.chart ? (
          <span className="pb-viewhead__chart">
            {headerIdentity(patient)}
            <span className="pb-viewhead__chartno">Chart {patient.chart}</span>
          </span>
        ) : undefined}
      />
      <PBCommandRow commands={commands} right={patient.chart===IPT_CHART ? <CihIptSourceLauncher/> : onIptNotification ? <PBButton command="cih-ipt-review-open" onClick={onIptNotification}>IPT Notification Review (Local)</PBButton> : onPowerChartMatch ? <PBButton command="cih-powerchart-match-open" onClick={onPowerChartMatch}>MOIS / PowerChart Identity</PBButton> : onCdxRequest ? <PBButton command="cih-cdx-team-open" onClick={onCdxRequest}>CDX Team Request (Local)</PBButton> : onMrrReview ? <PBButton command="cih-mrr-review" onClick={onMrrReview}>MRR Source Review (Local)</PBButton> : undefined} />

      {/* ---- chart identification ----
           Widths are the field borders detected in `patient-summary-loaded.png`
           and `patient-summary-empty.png`, halved. Those two captures are of
           different sessions at the same window size and give byte-identical
           box positions, which is what makes them the authority here:
           `patient-summary-header.png` is the same screen at another zoom, and
           reading it as 1.5x inflates every width by 4/3.

           Relative to this block's content edge: the label column is 79 wide,
           the chart fields end at 361, and the insurance column runs 457..772.
           The controls stop there; the blue gradient behind them does not — it
           runs on to the window edge, so this block stays full width and its
           rows simply do not grow. */}
      <div className="pb-chartfilter">
        <div className="pb-chartfilter__row">
          <span className="pb-chartfilter__label">Chart No.:</span>
          {/* typing a chart number and pressing Enter loads it, as MOIS does */}
          <span data-tutorial-id="host.mois.field.chart-no" style={{ display: 'inline-flex' }}>
            <PBLookup
              w={113}
              value={typed}
              name="chart"
              onChange={setTyped}
              onEnter={(v) => onOpenChart(v.trim())}
              onDots={onLookup}
            />
          </span>
          <Gap to={231} from={192} label="Status:" />
          {/* the status letter sits in a plain outline on the window gradient,
              not in a white edit field — see the capture at x=317 */}
          <span className="pb-chartfilter__status">{patient.status}</span>
          <Gap to={296} from={263} label="Date:" />
          <PBInput w={65} align="center" value={patient.registered ?? ''} readOnly />
          <Gap to={457} from={361} label="Insurance By:" />
          <PBDropDownDataWindow
            w={66}
            value={patient.insuranceBy ?? ''}
            display="code"
            columns={[{ key: 'code', header: 'Code', width: 52 }, { key: 'insurer', header: 'Description' }]}
            rows={insuranceCarrierRows}
          />
          <Gap to={634} from={523} label="Service Provider:" />
          <PBDropDownDataWindow
            w={138}
            value={patient.provider ?? ''}
            display="provider"
            columns={[{ key: 'provider', header: 'Service Provider' }, { key: 'type', header: 'Type', width: 56 }]}
            rows={serviceProviderRows}
          />
        </div>

        <div className="pb-chartfilter__row">
          <span className="pb-chartfilter__label">Name (F/M/L):</span>
          {/* art. 301149: an IA or DE chart's name is red here too */}
          <PBInput w={95} value={patient.first} readOnly style={nameInRed(patient.status) ? { color: '#d00000' } : undefined} />
          <span style={{ width: 2 }} />
          <PBInput w={88} value={patient.middle} readOnly style={nameInRed(patient.status) ? { color: '#d00000' } : undefined} />
          <span style={{ width: 2 }} />
          <PBInput w={95} value={patient.last} readOnly style={nameInRed(patient.status) ? { color: '#d00000' } : undefined} />
          <Gap to={457} from={361} label="Insurance No.:" />
          <PBInput w={88} value={patient.insurance ?? ''} readOnly />
          <Gap to={579} from={545} label="Dep:" />
          <PBInput w={35} value={patient.dep ?? ''} readOnly />
        </div>

        <div className="pb-chartfilter__row">
          <span className="pb-chartfilter__label">Birth Date:</span>
          <PBInput w={95} align="center" value={patient.dob} readOnly />
          {/* MOIS paints the caption of a flagged control yellow and says
              what the flag means in a tip on hover */}
          {/* The caption is yellow on every chart captured so far — 3424, 3598
              and 3924 alike — so it is the Data Audit Service's flag on a
              registered field (`reference/field-audit.md` lists Gender), not
              something one chart earns. */}
          {/* …though not with no chart loaded, where it is a plain caption */}
          {patient.chart
            ? <Gap to={266} from={174} label="Gender:" flagged tip="This patient has multiple gender designations" />
            : <Gap to={266} from={174} label="Gender:" />}
          <PBDropDownDataWindow
            w={74}
            value={patient.gender}
            display="code"
            columns={[{ key: 'code', header: 'Code', width: 46 }, { key: 'gender', header: 'Gender' }]}
            rows={genderRows}
          />
          <span style={{ width: 3 }} />
          {/* the `.*.` beside Gender opens Advanced Gender Designations */}
          <PBButton
            size="sm"
            style={{ minWidth: 18, padding: 0 }}
            title="Advanced Gender Designations"
            command="gender-designations"
            onClick={() => setGenderOpen(true)}
          >
            .*.
          </PBButton>
          <Gap to={457} from={361} label="BC Health No.:" />
          <PBInput w={88} value={patient.bchn ?? ''} readOnly />
        </div>
      </div>

      {/* ---- expand / collapse + the two day windows ---- */}
      {/* Painted x, measured off `reference/patient-summary-3598.png` and
          given here as the gap before each control, the way the chart block
          above carries its own tab stops. The two links land on the Date and
          Description column origins (197.5 and 268); the day-window cluster
          to their right lands on nothing in particular, which is why it can
          only be transcribed, not derived. */}
      <div className="pb-summarybar">
        <PBButton bare command="expand-all" className="pb-link" onClick={() => setCollapsed(new Set())}>Expand All</PBButton>
        <BarGap w={21} />
        <PBButton bare command="collapse-all" className="pb-link" onClick={() => setCollapsed(new Set(captions.keys()))}>Collapse All</PBButton>
        {/* every label sits in a run that ends where the capture ends it, so a
            wider or narrower face moves the text, never the controls */}
        <BarGap w={278} label="In the last" />
        <BarGap w={5} />
        <PBInput w={42} align="center" value={lastDays} onChange={(e) => setLastDays(e.target.value)} />
        <BarGap w={29} label="days" />
        <BarGap w={7} />
        <PBButton size="sm" style={{ width: 67 }}>Since Last</PBButton>
        <BarGap w={126} label="Required in the next" />
        <BarGap w={5} />
        <PBInput w={42} align="center" value={requiredDays} onChange={(e) => setRequiredDays(e.target.value)} />
        <BarGap w={27} label="days" />
      </div>

      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}>
        <PBDataWindow
          flush
          /* the Detail column runs to a second line rather than being cut */
          wrap
          /* the painter sets this grid's text 8px into each column, where a
             lookup grid sets its own 3-4px in */
          style={{ ['--pb-dw-pad-x' as string]: '8px', ['--pb-dw-select' as string]: SUMMARY_SELECTED_ROW }}
          head="grey"
          /* MOIS's summary grid has no gutter and no hairlines: the bands run
             edge to edge and the rows are separated by banding alone */
          gutter={false}
          rules={false}
          columns={columns}
          rows={rows}
          groupBy={(r) => r.section}
          groups={order}
          groupLabel={(id, inGroup) => `${captions.get(id) ?? id}  [${counts.get(id) ?? inGroup.length}]`}
          groupAccent={(id) => accents.get(id) ?? SUMMARY_DEFAULT_ACCENT}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          empty="No summary sections configured for this chart."
        />
      </div>

      {genderOpen && <AdvancedGenderDialog onClose={() => setGenderOpen(false)} />}
    </>
  )
}

/** A painted run of face in the summary bar, with its label against the end. */
const BarGap = ({ w, label }: { w: number; label?: string }) => (
  <span className="pb-summarybar__gap" style={{ width: w }}>{label}</span>
)

/**
 * The run of window face between one control and the next, carrying the next
 * control's label right-aligned against it. Keeping the painted x offsets in
 * the markup is what stops the row drifting as label text changes length.
 */
function Gap({ from, to, label, flagged, tip }: {
  from: number
  to: number
  label: string
  /** paint the caption yellow — the flag itself, not the face it sits on */
  flagged?: boolean
  /** the Win10 tip that says what the flag means */
  tip?: string
}) {
  const classes = ['pb-chartfilter__gap']
  if (tip) classes.push('pb-chartfilter__gap--tip')
  const caption: string[] = []
  if (flagged) caption.push('pb-form__label--flagged')
  if (tip) caption.push('pb-tip')
  return (
    <span className={classes.join(' ')} style={{ width: to - from }}>
      {flagged || tip ? <span className={caption.join(' ')} data-tip={tip}>{label}</span> : label}
    </span>
  )
}
