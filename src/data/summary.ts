import type { MoisChartExport } from './charts'
import { ageOf, fullName, type Patient } from './patients'
import { toDots } from './clock'

/* ============================================================================
   Patient Summary — the sections the summary DataWindow groups its rows into.

   MOIS draws one coloured band per section, captioned `SECTION  [n]`, and the
   two day boxes above the grid ("In the last 60 days", "Required in the next
   90 days") are folded into the captions of the sections they filter:
   `DOCUMENTS  IN LAST 60 DAY(S)  [1]`.

   PROVENANCE: the section layout follows `reference/patient-summary-loaded.png`.
   Colours are sampled in sRGB from the supplied 2026-09-22 07:58 captures:
   white at each band's top down to its accent. Rows come from the open chart.
   ========================================================================= */

/** Summary hyperlink captions differ from the navigator's stable node IDs. */
export const SUMMARY_LINK_NODES = {
  'Care Plan': 'careplan',
  Preferences: 'prefs',
  Demographics: 'demographic',
  Prescriptions: 'rx',
  'Reaction Risks': 'reaction',
  Events: 'events',
  'Health Issues': 'issues',
  'Risks For Conditions': 'risks',
  'Long Term Meds': 'ltm',
  Goals: 'goals',
  Documents: 'documents',
  'Encounter Forms': 'encforms',
  Encounters: 'encounters',
  Orders: 'orders',
  Notifications: 'notifications',
  /* an added MEASURE band's rows (data/chartSummaryConfig, art. 303353) */
  Measures: 'measures',
} as const

export type SummaryRow = {
  /** Stable source ID used when a summary hyperlink opens a specific record. */
  recordId?: string
  instructionComment?: string
  /** a monospace line under the description: an added MEASURE band's
      "Ref. Range:  to" (art. 303353 `cf5e62ee…png`) */
  note?: string
  date?: string
  description: string
  detail?: string
  /** Accessible caption of the MOIS glyph, which opens the source section. */
  link?: keyof typeof SUMMARY_LINK_NODES
}

export type SummarySection = {
  id: string
  title: string
  /** the colour the band's white-to-colour gradient ends on; unset = pale blue */
  accent?: string
  /** sections whose caption carries a day window */
  window?: 'last' | 'required'
  open?: boolean
  /**
   * What the band's caption prints between the brackets. A section that is
   * collapsed in a capture shows its count but not the rows behind it, so the
   * count is transcribed and `rows` stays empty rather than being invented.
   * Unset = the caption counts the rows, which is the same number whenever
   * the rows are all there.
   */
  count?: number
  rows: SummaryRow[]
}

/** The pale blue every band without a colour of its own ends on. */
export const SUMMARY_DEFAULT_ACCENT = '#cddffc'

/** Band colours sampled from the capture. Everything else is the pale blue default. */
export const SUMMARY_ACCENT = {
  demographics: '#225958',
  preferences: '#8f158e',
  risks: '#ec1918',
  service: '#fffe90',
} as const

/** Selected row sampled separately from the white/grey alternating rows. */
export const SUMMARY_SELECTED_ROW = '#f2c6b8'

/** Every summary row comes from the active chart; absent sections stay absent. */
export function summarySections(p: Patient, data: MoisChartExport | null = null, lastDays = '60', now = new Date()): SummarySection[] {
  /* no chart loaded: MOIS still paints one collapsed band, PREFERENCES [1]
     (`reference/patient-summary-empty.png`). Its row was not captured. */
  if (!p.chart) return [{ id: 'preferences', title: 'PREFERENCES', rows: [], count: 1, accent: SUMMARY_ACCENT.preferences }]
  return withCapturedCounts(p.chart, exportSections(p, data, lastDays, now))
}

function exportSections(p: Patient, data: MoisChartExport | null, lastDays: string, now: Date): SummarySection[] {
  const sections: SummarySection[] = []
  const add = (id: string, title: string, rows: SummaryRow[], extra: Partial<SummarySection> = {}) => {
    if (rows.length) sections.push({ id, title, rows, ...extra })
  }
  add('demographics', 'DEMOGRAPHICS', [
    ...(p.home ? [{ description: 'HOME PHONE', detail: p.home }] : []),
    /* `reference/patient-summary-3598.png`: HOME PHONE, CELL PHONE, ETHNICITY */
    ...(p.cell ? [{ description: 'CELL PHONE', detail: p.cell }] : []),
    ...Object.values(p.ethnicity ?? {}).flatMap((r) => r?.race ? [{ description: 'ETHNICITY', detail: r.race }] : []),
  ], { open: true, accent: SUMMARY_ACCENT.demographics })
  if (!data) return sections
  const date = toDots
  const recent = (v?: string) => {
    if (!v) return false
    const time = new Date(v.split(' ')[0]!.replace(/\//g, '-') + 'T00:00:00').getTime()
    const days = Number(lastDays)
    return Number.isFinite(days) && days >= 0 && time <= now.getTime() && time >= now.getTime() - days * 86400000
  }
  add('preferences', 'PREFERENCES', data.chart_preference.map(r => ({ date: date(r.dtm_start), description: r.str_preference ?? '', detail: r.str_instruction_code ?? '', instructionComment: r.str_instruction, link: 'Preferences', recordId: r.id_chart_preference })), { accent: SUMMARY_ACCENT.preferences })
  add('connections', 'CONNECTIONS', data.connection.map(r => ({ date: date(r.dtm_start), description: r.str_connection_type ?? '', detail: r.str_provider ?? '', link: 'Demographics' })))
  add('risks', 'REACTION RISKS', data.allergy.map(r => ({ date: date(r.dtm_start), description: r.str_substance ?? '', detail: data.reaction_risk.filter(x => x.id_allergy === r.id_allergy).map(x => x.str_reaction).filter(Boolean).join(', '), link: 'Reaction Risks' })), { accent: SUMMARY_ACCENT.risks })
  add('adverse', 'ADVERSE EVENTS', data.adverse_event.map(r => ({ date: date(r.dtm_administered), description: r.str_report_type ?? '', detail: data.reaction_event.filter(x => x.id_adverse_event === r.id_adverse_event).map(x => x.str_reaction).filter(Boolean).join(', '), link: 'Events' })))
  add('issues', 'HEALTH ISSUES', data.health_issue.map(r => ({ date: date(r.dtm_start), description: r.str_problem_name ?? '', link: 'Health Issues' })))
  add('health-risks', 'RISKS', data.risk.filter(r => r.str_sensitive !== 'Y' && r.str_negation !== 'Y').map(r => ({ recordId: r.id_risk, date: date(r.dtm_start), description: r.str_description ?? '', detail: r.str_comment ?? '', link: 'Risks For Conditions' })))
  add('goals', 'GOALS', data.goal.map(r => ({ date: date(r.dtm_start), description: r.str_goal ?? '', detail: r.str_phase ?? '', link: 'Goals' })))
  add('prescriptions', 'PRESCRIPTIONS', data.prescription.filter(r => recent(r.dtm_order)).map(r => ({ date: date(r.dtm_order), description: r.str_medication ?? '', detail: r.str_dose_freq ?? '', link: 'Prescriptions' })), { window: 'last' })
  add('documents', 'DOCUMENTS', data.document.filter(r => recent(r.dtm_date)).map(r => ({ date: date(r.dtm_date), description: r.str_doc_type ?? '', detail: r.str_note ?? '', link: 'Documents' })), { window: 'last' })
  add('encforms', 'FORMS - ENCOUNTER', data.form_header.filter(r => recent(r.dtm_created)).map(r => ({ date: date(r.dtm_created), description: r.str_form_window ?? '', link: 'Encounter Forms' })), { window: 'last' })
  add('orders', 'ORDERS', data.order.filter(r => recent(r.dtm_ord_date)).map(r => ({ date: date(r.dtm_ord_date), description: r.str_order_type ?? '', detail: r.str_description ?? r.str_code_term ?? '', link: 'Orders' })), { window: 'last' })
  add('service', 'SERVICE EPISODES', data.chart_service.map(r => ({ date: date(r.dtm_start), description: r.str_service_code_term ?? '', detail: r.str_service_mrp ?? '', link: 'Demographics' })), { accent: SUMMARY_ACCENT.service })
  return sections
}

/* ----------------------------------------------------------------------------
   Band counts transcribed from a Patient Summary capture.

   A band MOIS paints collapsed shows its caption and `[count]`, never the
   rows behind it. For a chart whose summary was captured that way, the
   captured bands are listed here, in the capture's order, with its captions
   and counts. `summarySections` paints each one from the chart's records
   when it has any (DEMOGRAPHICS from the roster, 3598's CONNECTIONS from
   charts/captured-3598.ts) and otherwise as a collapsed band that carries
   the count and no rows — the same thing it does for the no-chart
   PREFERENCES [1] band. Nothing is invented behind a count.
   ------------------------------------------------------------------------- */

export type CapturedBand = {
  id: string
  title: string
  count: number
  accent?: string
  window?: SummarySection['window']
  /** expanded in the capture */
  open?: boolean
}

export const CAPTURED_SUMMARY_COUNTS: Record<string, CapturedBand[]> = {
  /* `reference/patient-summary-3924.png` */
  '3924': [
    { id: 'demographics', title: 'DEMOGRAPHICS', count: 1, accent: SUMMARY_ACCENT.demographics, open: true },
    { id: 'preferences', title: 'PREFERENCES', count: 6, accent: SUMMARY_ACCENT.preferences },
    { id: 'connections', title: 'CONNECTIONS', count: 6 },
    { id: 'associated', title: 'ASSOCIATED PARTIES', count: 2 },
    { id: 'risks', title: 'REACTION RISKS', count: 2, accent: SUMMARY_ACCENT.risks },
    { id: 'adverse', title: 'ADVERSE EVENTS', count: 1 },
    { id: 'issues', title: 'HEALTH ISSUES', count: 1 },
    { id: 'ltm', title: 'LONG TERM MEDS', count: 2 },
    { id: 'documents', title: 'DOCUMENTS', count: 6, window: 'last' },
    { id: 'paper', title: 'FORMS - PAPER', count: 1, window: 'last' },
    { id: 'prescriptions', title: 'PRESCRIPTIONS', count: 1, window: 'last' },
    { id: 'service', title: 'SERVICE EPISODES', count: 8, accent: SUMMARY_ACCENT.service },
    { id: 'notifications', title: 'NOTIFICATIONS', count: 1, window: 'required' },
  ],
  /* `reference/patient-summary-3598.png` */
  '3598': [
    { id: 'demographics', title: 'DEMOGRAPHICS', count: 3, accent: SUMMARY_ACCENT.demographics, open: true },
    { id: 'preferences', title: 'PREFERENCES', count: 15, accent: SUMMARY_ACCENT.preferences },
    { id: 'connections', title: 'CONNECTIONS', count: 9, open: true },
    { id: 'aliases', title: 'ALIAS IDS', count: 5 },
    { id: 'associated', title: 'ASSOCIATED PARTIES', count: 1 },
    { id: 'risks', title: 'REACTION RISKS', count: 3, accent: SUMMARY_ACCENT.risks },
    { id: 'issues', title: 'HEALTH ISSUES', count: 3 },
    { id: 'ltm', title: 'LONG TERM MEDS', count: 2 },
    { id: 'service', title: 'SERVICE EPISODES', count: 18, accent: SUMMARY_ACCENT.service },
  ],
}

/** A captured chart's bands in the capture's order: its own rows where the
    chart has them, the transcribed count where it does not. Bands the chart's
    records add that the capture does not list (a record filed this session)
    follow them. */
function withCapturedCounts(chart: string, sections: SummarySection[]): SummarySection[] {
  const bands = CAPTURED_SUMMARY_COUNTS[chart]
  if (!bands) return sections
  const derived = new Map(sections.map((s) => [s.id, s]))
  const painted = bands.map((b): SummarySection => {
    const own = derived.get(b.id)
    derived.delete(b.id)
    const band = { id: b.id, title: b.title, accent: b.accent, window: b.window, open: b.open }
    /* `open` stands either way: the window collapses its bands once, when it
       mounts — before a lazily loaded chart's rows arrive */
    return own?.rows.length ? { ...own, ...band } : { ...band, rows: [], count: b.count }
  })
  return [...painted, ...derived.values()]
}

/** `DOCUMENTS  IN LAST 60 DAY(S)` — the caption MOIS builds from the day boxes. */
export function sectionCaption(section: SummarySection, lastDays: string, requiredDays: string): string {
  if (section.window === 'last') return `${section.title}  IN LAST ${lastDays} DAY(S)`
  if (section.window === 'required') return `${section.title}  REQUIRED IN ${requiredDays} DAY(S)`
  return section.title
}

/** `PATCH AADAMS 21 MTH OLD F` — the identity MOIS puts on the view header. */
export function headerIdentity(p: Patient): string {
  return [`${p.first} ${p.last}`, ageOf(p.dob), p.gender].filter(Boolean).join(' ')
}

export { fullName }
