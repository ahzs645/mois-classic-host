import type { ScreenReport } from '../host/screen-state'
import { getDesktopProvider } from './chart-basics-state'
import { daybookProviders } from './mois'
import { dayRows, offsetOfStamp, schedulerStore, stampOf } from './schedulerStore'
import { DESKTOP_PROVIDER_DEFAULT } from './session'
import { createStore } from './sessionStore'

// MOIS 303824. Only billed rows appear on the day sheet, even on a full day.
export const DESKTOP_SHEET = 'Day Sheet - Desktop Provider'
export const ALL_SHEETS = 'Day Sheet - All Providers'
export const isDaySheet = (menu: string) => menu === DESKTOP_SHEET || menu === ALL_SHEETS
export const validSheetDate = (date: string) =>
  /^\d{4}\.\d{2}\.\d{2}$/.test(date) && stampOf(offsetOfStamp(date)) === date

export function daySheetGroups(menu: string, date: string) {
  const offset = offsetOfStamp(date)
  const scheduler = schedulerStore.get()
  const providers = menu === DESKTOP_SHEET ? [getDesktopProvider()] : daybookProviders.map(p => p.provider)
  return providers.flatMap(provider => {
    const rows = dayRows(scheduler, provider, offset)
    const bills = rows.filter(row => scheduler.billed[row.key])
    if (menu === ALL_SHEETS && !bills.length) return []
    return [{ provider, rows, bills }]
  })
}

export function seedDaySheetPractice() {
  for (const [provider, count] of [[DESKTOP_PROVIDER_DEFAULT, 1], ['BEARDWOOD, WALTER', 2]] as const) {
    for (const row of dayRows(schedulerStore.get(), provider, 0).slice(0, count)) {
      schedulerStore.setIssue(row.key, 'TRAIN')
      schedulerStore.bill(row.key)
    }
    schedulerStore.saveDay(provider, 0)
  }
}

// Keep the synthetic printout in the frame only. Never send it to a printer,
// export the page through the tutorial snapshot or persist it across lessons.
export const daySheetJobs = createStore<{ menu: string; date: string; page: string }[]>([])
export function daySheetPreview(menu: string, date: string, page: string): ScreenReport {
  if (!isDaySheet(menu)) return {}
  const groups = daySheetGroups(menu, date)
  return {
    daySheetAll: menu === ALL_SHEETS,
    daySheetDate: validSheetDate(date) ? date : '',
    daySheetProviders: groups.length,
    daySheetBills: groups.reduce((n, group) => n + group.bills.length, 0),
    daySheetDesktop: groups.length === 1 && groups[0]?.provider === getDesktopProvider(),
    daySheetPrinted: daySheetJobs.get().some(job => job.menu === menu && job.date === date && job.page === page),
  }
}
