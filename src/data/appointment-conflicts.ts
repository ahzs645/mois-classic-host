import { daybookProviders } from './mois'
import { dayRows, offsetOfStamp, resourceRows, stampOf, type DayRow, type SchedulerState } from './schedulerStore'

export const validAppointmentDate = (date: string) =>
  /^\d{4}\.\d{2}\.\d{2}$/.test(date) && stampOf(offsetOfStamp(date)) === date

// Local day books use five-minute slots and cannot represent an overnight row.
export function validAppointmentTime(hour: string, minute: string, slots: string): boolean {
  return /^\d{1,2}$/.test(hour) && Number(hour) < 24 && /^\d{1,2}$/.test(minute) && Number(minute) < 60
    && /^\d+$/.test(slots) && Number(slots) > 0 && Number(hour) * 60 + Number(minute) + Number(slots) * 5 <= 1440
}

/** Provider and patient overlap checks (CIH 84884916 / 90739664), plus the
 * selected resource's local day book. No site-specific override policy. */
export type SeriesConflict = { kind: string; provider: string; patient: string; date: string; time: string; code: string; slots: string; status: string; reason: string; loc: string }
export function seriesConflicts(state: SchedulerState, providers: string[], charts: string[], dates: string[], hour: string, minute: string, slots: string, resource = ''): SeriesConflict[] {
  const start = Number(hour) * 60 + Number(minute || 0)
  const end = start + Number(slots) * 5
  const owners = new Set([...providers, ...daybookProviders.map(p => p.provider), ...state.added.map(p => p.provider)])
  const conflicts: SeriesConflict[] = []
  for (const date of dates) {
    const offset = offsetOfStamp(date)
    const seen = new Set<string>()
    const check = (row: DayRow, provider: string, usesResource: boolean) => {
      if (seen.has(row.key) || ['C', 'R'].includes(row.as)) return
      const bookedStart = Number(row.hr) * 60 + Number(row.mn)
      if (start >= bookedStart + Number(row.n) * 5 || end <= bookedStart) return
      const owner = providers.includes(provider)
      const patient = !!row.chart && charts.includes(row.chart)
      if (!owner && !patient && !usesResource) return
      seen.add(row.key)
      const kind = owner && patient ? 'Both' : owner ? 'Provider' : patient ? 'Patient' : 'Resource'
      conflicts.push({ kind, provider, patient: [row.last, row.first].filter(Boolean).join(','), date,
        time: row.hr + ':' + row.mn, code: row.code, slots: row.n, status: row.as, reason: row.reason, loc: row.loc })
    }
    for (const provider of owners) {
      for (const row of dayRows(state, provider, offset)) check(row, provider, !!resource && row.resource === resource)
    }
    if (resource) {
      for (const row of resourceRows(resource, offset, state)) check(row, row.provider ?? '', true)
    }
  }
  return conflicts
}
