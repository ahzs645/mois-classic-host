import type { MoisRecord } from './charts'
import { createStore } from './sessionStore'

/** Source18284890/18285366: retained encounter metadata. No clinical decision
 * is calculated; Duration of Care is elapsed time between supplied timestamps. */
const metadata = createStore<Record<string, Record<string, MoisRecord>>>({})
export const cihEncounterProcedureProfile = createStore(false)
export const CIH_VISIT_MODE_NAMES: Record<string, string> = { DE: 'DIRECT ENCOUNTER WITH CLIENT ALONE', TL: 'TELEPHONE WITH CLIENT ALONE', OC: 'ONLINE CALL WITH CLIENT ALONE', CP: 'CLIENT PORTAL WITH CLIENT ALONE', OCH: 'ONLINE CHAT WITH CLIENT ALONE', TM: 'TELEMEDICINE WITH CLIENT ALONE' }
export const cihVisitModeShort = (value: string) => Object.entries(CIH_VISIT_MODE_NAMES).find(([, name]) => name === value)?.[0] ?? value
export const useCihEncounterMetadata = metadata.use
export const cihEncounterMetadata = (chart: string, id: string) => metadata.get()[chart]?.[id]
export function saveCihEncounterMetadata(chart: string, id: string, record: MoisRecord) {
  metadata.set(previous => ({ ...previous, [chart]: { ...previous[chart], [id]: { ...record, id_encounter: id } } }))
}
export function elapsedEncounterMinutes(record: MoisRecord): string {
  const stamp = (stem: string) => {
    const date = record[`dtm_${stem}`]?.replaceAll('.', '-').replaceAll('/', '-')
    const hour = record[`num_${stem}_hr`], minute = record[`num_${stem}_min`]
    if (!hour?.trim() || !minute?.trim()) return NaN
    const hr = Number(hour), mn = Number(minute)
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isInteger(hr) || !Number.isInteger(mn) || hr < 0 || hr > 23 || mn < 0 || mn > 59) return NaN
    return Date.parse(`${date}T${String(hr).padStart(2, '0')}:${String(mn).padStart(2, '0')}:00Z`)
  }
  const minutes = (stamp('discharge') - stamp('seen')) / 60000
  return Number.isFinite(minutes) && minutes >= 0 ? String(minutes) : ''
}
export function withEncounterTime(record: MoisRecord, stem: string, time: string): MoisRecord {
  const [hr = '', mn = ''] = time.replace(/\s/g, '').split(':')
  return { ...record, [`num_${stem}_hr`]: hr, [`num_${stem}_min`]: mn }
}
