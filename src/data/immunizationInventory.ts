import { clinicListSpec } from './clinicManagement'

// The Administration sample is a catalogue, not a stock count. Keys, the
// shipment and the correction path are synthetic, based on the archive's
// distinction between a printed lot number and the stable Lot Number Key.
export type InventoryLot = {
  key: string
  lot: string
  expiry: string
  recalled: boolean
  recallDate: string
  reason: string
}
export type InventoryCopy = { product: string; lots: InventoryLot[] }
export type ShipmentRow = { lot: InventoryLot; status: 'pending' | 'accepted' | 'rejected' | 'duplicate'; error?: string }

export function blankLot(key: string, lot = '', expiry = ''): InventoryLot {
  return { key, lot, expiry, recalled: false, recallDate: '', reason: '' }
}

const source = clinicListSpec('ad-immunization')!
const sample = source.detail!.pages['Lot Numbers']
export const SAMPLE_PRODUCT = String(source.rows[0].code)
export function initialLots(product: string): InventoryLot[] {
  if (product !== SAMPLE_PRODUCT || sample.kind !== 'grid') return []
  return sample.rows.map((row, index) => ({
    ...blankLot('DEMO-' + (index + 1), String(row.lot), String(row.expiry)),
    reason: String(row.reason ?? ''),
  }))
}

function isDate(text: string) {
  if (!/^\d{4}\.\d{2}\.\d{2}$/.test(text)) return false
  const iso = text.replaceAll('.', '-')
  const date = new Date(iso + 'T00:00:00Z')
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === iso
}

export function lotError(row: InventoryLot) {
  if (!row.key.trim()) return 'Missing lot key.'
  if (!row.lot.trim()) return 'Enter a lot number.'
  if (!isDate(row.expiry)) return 'Enter a valid expiry using YYYY.MM.DD.'
  if (row.recalled && !isDate(row.recallDate)) return 'Enter a valid recall date using YYYY.MM.DD.'
  if (!row.recalled && row.recallDate) return 'Clear the recall date or mark the lot as recalled.'
  return ''
}

export function saveLots(rows: InventoryLot[]): { lots: InventoryLot[] } | { error: string } {
  const seen = new Set<string>()
  const lots: InventoryLot[] = []
  for (const row of rows) {
    const problem = lotError(row)
    if (problem) return { error: row.key + ' · ' + problem }
    if (seen.has(row.key)) return { error: 'This lot key already exists.' }
    seen.add(row.key)
    lots.push({ ...row, lot: row.lot.trim(), reason: row.reason.trim() })
  }
  return { lots }
}

export function trainingShipment(): ShipmentRow[] {
  return [
    blankLot('DEMO-401', 'TRAINING-A', '2027.06.30'),
    blankLot('DEMO-402', 'TRAINING-A', '2027.02.30'),
    blankLot('DEMO-401', 'TRAINING-A', '2027.06.30'),
  ].map(lot => ({ lot, status: 'pending' }))
}

// Recheck only the rows eligible for this pass. Key collisions never
// overwrite an existing lot, including a recalled one or a previous import.
export function applyShipment(existing: InventoryLot[], rows: ShipmentRow[], retry = false) {
  const lots = [...existing]
  const seen = new Set(lots.map(lot => lot.key))
  const results = rows.map((row): ShipmentRow => {
    if (row.status !== (retry ? 'rejected' : 'pending')) return row
    const { lot } = row
    if (seen.has(lot.key)) return { lot, status: 'duplicate' }
    const error = lotError(lot)
    if (error) return { lot, status: 'rejected', error }
    seen.add(lot.key)
    lots.push({ ...lot })
    return { lot, status: 'accepted' }
  })
  return { lots, results }
}

export function restoreLots(product: string, copy: InventoryCopy) {
  return copy.product === product ? saveLots(copy.lots) : { error: 'The copy belongs to a different product.' }
}
