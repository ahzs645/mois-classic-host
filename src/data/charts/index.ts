/* ============================================================================
   Charts with a real MOIS export behind them, keyed by chart number.

   Most of the emulator's patients are hand-transcribed fixtures: one screen's
   worth of rows written to match a capture. A chart in here is different —
   every screen reads the same exported record set, so the encounters, the
   measures, the medications and the documents all belong to one person and
   agree with each other. Charts 2429, 3924 and 3598 have no export; theirs
   are transcribed from TRAINING captures (captured.ts) in the same shape.

   The records are imported lazily and the demographics are not. Listing the
   patient in the roster needs the name and birth date on every load; the
   several hundred KB of records behind them is only wanted once somebody opens
   that chart, and bundling it eagerly doubled the stage's payload for every
   learner who never selects it.
   ========================================================================= */
import { useMemo, useSyncExternalStore } from 'react'
import { mergeDynamicFormWrites, useDynamicFormWrites } from '../dynamic-form-writes'
import { createSignal } from '../sessionStore'
import { chart87288Summary } from './chart-87288.summary'
import { withTrainingRecords } from './overlays'
import type { MoisChartExport, MoisRecord } from './types'

/** demographics for every exported chart — always loaded, small */
export const chartSummaries: Record<string, MoisRecord> = {
  [chart87288Summary.num_chart ?? '87288']: chart87288Summary,
  /* charts transcribed from TRAINING captures (captured.ts): the export
     carries the chart number only — their demographics are patients.ts's */
  '2429': { num_chart: '2429' },
  '3924': { num_chart: '3924' },
  '3598': { num_chart: '3598' },
}

const loaders: Record<string, () => Promise<MoisChartExport>> = {
  '900166':()=>import('./cih-care-tag').then(m=>m.cihTransportChart),
  '900165':()=>import('./cih-care-tag').then(m=>m.cihCareTagChart),
  [chart87288Summary.num_chart ?? '87288']: () =>
    import('./chart-87288').then((m) => withTrainingRecords('87288', m.chart87288)),
  '2429': () => import('./captured-2429').then((m) => m.captured2429),
  '3924': () => import('./captured-3924').then((m) => m.captured3924),
  '3598': () => import('./captured-3598').then((m) => m.captured3598),
}

/** resolved exports, so a chart is fetched once per session */
const loaded: Record<string, MoisChartExport> = {}
const pending: Record<string, Promise<MoisChartExport> | undefined> = {}
/* NOT reset with the session (no reset given): this is a cache of the chart
   exports as shipped, which no lesson writes to — a new frame would only
   fetch the same records again. What lessons write lives in the session
   stores beside it (dynamic-form-writes.ts, patient-edits.ts, …). */
const loadedChanged = createSignal()
/** Loading and missing exports are empty, never permission to borrow fixture data. */
export function useLoadedChart(chart: string): MoisChartExport | null {
  const base = useSyncExternalStore(loadedChanged.subscribe, () => loaded[chart] ?? null, () => null)
  const writes = useDynamicFormWrites(chart)
  return useMemo(() => mergeDynamicFormWrites(base, chart, writes), [base, chart, writes])
}

export const hasChartExport = (chart: string): boolean => chart in loaders

/** the export if it is already in memory; null means "not loaded yet" */
export const chartExportFor = (chart: string): MoisChartExport | null =>
  mergeDynamicFormWrites(loaded[chart] ?? null, chart)

/** load a chart's records, returning the cached copy on every later call */
export async function loadChartExport(chart: string): Promise<MoisChartExport | null> {
  if (loaded[chart]) return loaded[chart]!
  const load = loaders[chart]
  if (!load) return null
  pending[chart] ??= load().then((data) => {
    loaded[chart] = data
    loadedChanged.emit()
    return data
  }).finally(() => { delete pending[chart] })
  return pending[chart]!
}

export type { MoisChartExport, MoisChartGroup, MoisRecord } from './types'
