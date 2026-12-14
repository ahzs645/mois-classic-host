import { waitListRows } from './mois'
import { createStore } from './sessionStore'
import { offsetOfStamp, schedulerStore, stampOf, type SchedulerState } from './schedulerStore'
import { seriesConflicts, validAppointmentDate, validAppointmentTime } from './appointment-conflicts'

export type WaitingMode = 'provider' | 'resource'
export type WaitingRow = typeof waitListRows[number] & { key: string; note: string; outcome: string }

// The captured rows have no owner IDs. Each screen has its own session copy.
// Row numbers are stable in this fixed fixture, including the two chartless rows.
const initialRows = (mode: WaitingMode): WaitingRow[] =>
  waitListRows.map(row => ({ ...row, key: mode + '-' + row.row, note: '', outcome: '' }))
export const savedLists = createStore(() => ({ provider: initialRows('provider'), resource: initialRows('resource') }))

export function waitingRecord(key: string) {
  return Object.values(savedLists.get()).flat().find(row => row.key === key)
}

// Booking state follows the scheduler record, including moves and cancellations.
// Never link an appointment by patient name, date or visible list position.
export function waitingHistory(state: SchedulerState, key: string) {
  return state.added.filter(item => item.waitingEntry === key && !state.removed.includes(item.key)).map(item => {
    const status = state.statuses[item.key] ?? item.row.as
    return { date: stampOf(item.offset), time: item.row.hr + ':' + item.row.mn, provider: item.provider,
      resource: item.row.resource, status, active: !['C', 'R'].includes(status) }
  })
}

export function waitingBookingProblem(row: WaitingRow): string {
  if (row.bkd === '\u2713' || waitingHistory(schedulerStore.get(), row.key).some(item => item.active)) return 'This entry already has an appointment.'
  if (!row.chart || !row.first || !row.last) return 'Choose a waiting list entry with a chart and a patient name.'
  if (row.outcome.trim()) return 'Choose an entry without a recorded outcome.'
  return ''
}

type WaitingAppointment = {
  provider: string; date: string; hr: string; mn: string; slots: string; code: string
  mode: string; location: string; resource: string; reason: string
}

/** Book only the selected training entry, never the unrelated open chart.
 * This local exercise stops at conflicts. It grants no override permission. */
export function bookWaitingEntry(key: string, values: WaitingAppointment): string {
  const row = waitingRecord(key)
  if (!row) return 'The selected waiting list entry is unavailable.'
  const problem = waitingBookingProblem(row)
  if (problem) return problem
  const { provider, date, hr, mn, slots, code, mode, location, resource, reason } = values
  if (!provider || !code || !reason.trim()) return 'Choose a provider and visit code and enter a reason.'
  if (key.startsWith('resource-') && !resource) return 'Choose the resource for this appointment.'
  if (!validAppointmentDate(date)) return 'Use a valid date in YYYY.MM.DD format.'
  if (!validAppointmentTime(hr, mn, slots)) return 'Enter a valid time and positive slot count within the day.'
  const conflicts = seriesConflicts(schedulerStore.get(), [provider], [row.chart], [date], hr, mn, slots, resource)
  if (conflicts.length) {
    const first = conflicts[0]!
    const who = first.kind === 'Both' ? 'Provider and patient' : first.kind
    return who + ' conflict at ' + first.time + '. Choose a different time or booking assignment.'
  }
  schedulerStore.book(provider, offsetOfStamp(date), {
    hr, mn, slots, code, mode, reason, resource, loc: location, preserveBlankLocation: true,
    chart: row.chart, first: row.first, last: row.last,
  }, row.key)
  return ''
}
