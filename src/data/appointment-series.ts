import { groupKeyOf, schedulerExtras, type Series } from './schedulerExtras'
import { schedulerStore, stampOf } from './schedulerStore'

/** Each occurrence can have its own provider, date and patient. Never resolve
 * an occurrence using the first provider or the selected day-book index. */
export function seriesRecords(series: Series) {
  const state = schedulerStore.get()
  const keys = new Set(series.keys)
  return state.added.filter(item => keys.has(item.key) && !state.removed.includes(item.key)).map(item => ({
    ...item.row, key: item.key, provider: item.provider, offset: item.offset, date: stampOf(item.offset),
    as: state.statuses[item.key] ?? item.row.as,
  })).sort((a, b) => a.offset - b.offset)
}

export type SeriesRow = ReturnType<typeof seriesRecords>[number]

export const visitKey = (row: SeriesRow) =>
  groupKeyOf({ date: row.date, hr: row.hr, min: row.mn, provider: row.provider })

// Retain the original single-row date anchors. Disambiguate additional owners
// and attendees using only the synthetic appointment key.
export function seriesAnchor(rows: SeriesRow[], row: SeriesRow) {
  const date = row.date.replace(/\./g, '')
  return rows.find(other => other.date === row.date)?.key === row.key ? date : date + '-' + row.key
}

export function removeSeriesAppointments(series: Series, keys: string[]) {
  const records = seriesRecords(series)
  const selected = records.filter(row => keys.includes(row.key))
  if (series.kind === 'group') {
    for (const key of new Set(selected.map(visitKey))) {
      const peers = records.filter(row => visitKey(row) === key && !keys.includes(row.key))
      if (!peers.length) {
        schedulerExtras.removeVisit(key)
      } else {
        const group = schedulerExtras.group(key)
        const removedCharts = selected.filter(row => visitKey(row) === key).map(row => row.chart)
        if (group) schedulerExtras.setGroup(key, {
          patients: group.patients.filter(patient => !removedCharts.includes(patient.chart) ||
            peers.some(peer => peer.chart === patient.chart)),
        }, group)
      }
    }
  }
  const removed = selected.map(row => row.key)
  schedulerStore.deleteAppointments(removed)
  schedulerExtras.removeFromSeries(removed)
}

/** One plan for conflict review and saving. Match retained dates first, then
 * map displaced sessions in date order. A newly extended group starts empty. */
export function replacementPlan(series: Series, records: SeriesRow[], dates: string[]) {
  const sourceDates = [...new Set(records.map(row => row.date))]
  const displaced = sourceDates.filter(date => !dates.includes(date))
  return dates.map(date => {
    const oldDate = sourceDates.includes(date) ? date : displaced.shift()
    const original = records.filter(row => row.date === oldDate)
    const added = series.kind === 'patient'
      ? records.filter(row => row.date === sourceDates[0])
      : [{ ...records[0]!, chart: '', first: 'GROUP_VISIT', last: 'SERIES' }]
    return { date, original, attendees: original.length ? original : added }
  })
}

/** Add one row per selected group appointment, even when several of its
 * existing attendees were selected. A retry must not add the patient twice. */
export function groupAdditions(records: SeriesRow[], selected: SeriesRow[], patient: string, today?: number) {
  const sessions = new Map<string, SeriesRow>()
  for (const row of selected) {
    if (today !== undefined && row.offset !== today) continue
    const key = visitKey(row)
    if (records.some(peer => visitKey(peer) === key && peer.chart === patient)) continue
    sessions.set(key, row)
  }
  return [...sessions.values()]
}
