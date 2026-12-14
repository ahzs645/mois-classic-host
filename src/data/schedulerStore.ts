import {legacyResource286Only,legacyResource286ProviderOnly} from './cih-historical-resource286-session'
import {SUS251_ROLES} from './cih-programme251-sus-contract'
import {cihProgrammeProfiles,cihProgrammeDirectory} from './cih-programme-source'
import { practiceBookingName } from './scheduler-practice'
import { createStore, onSessionReset } from './sessionStore'
import { SCHEDULER_TODAY, pad2 } from './clock'
import { slug as pbSlug } from './text'
import {
  bookedAppointment, daybookFor, resourceDayFor, TRAINING_CHART, type Appointment,
} from './daybook'
import { daybookProviders } from './mois'
import {
  initialReservationBlocks, initialResourceBlocks, initialResourceShiftRows, initialShiftRows,
  type ReservationBlock, type ShiftRow,
} from './schedulerSetup'
import { resetSchedulerExtras } from './schedulerExtras'

/* ============================================================================
   What the learner has done to the Scheduler this session.

   The day books themselves are training data (`daybook.ts`); everything a
   Scheduler window does to them lives here, because the frame's work area
   remounts on every tree node and the windows that change a day book — New
   Appointment, the Copy/Move utilities, Quick Registration, the Pre-Slot
   Wizard, MSP Bill — are not the day book:

   - an appointment's AS, whether it was billed, whether its note is complete
     (DS I → C), the chart Quick Registration wrote onto it;
   - appointments booked, copied, moved or pre-slotted onto a day, and the
     ones moved off one;
   - the reservation blocks and provider shifts the set-up screens edit;
   - the day book's column editor (Turn Editor - On / Save Layout).

   Every row has a key — `provider|offset|b<n>` for a training row, `k<n>` for
   one added this session — so a status set on one provider's 08:30 stays on
   that appointment rather than on "row 0" of whatever day is showing.

   One store per frame: the shell calls `resetSchedulerStore()` when it mounts,
   exactly as it does the Workspace store.
   ========================================================================= */

export type DayRow = Appointment & { key: string }

type Added = { key: string; waitingEntry?: string; provider: string; offset: number; row: Appointment; kind?: 'booked' | 'copy' | 'slot' }

export type Recall = { chart: string; code: string; due: string; reminder: string }

export type SchedulerState = {
  added: Added[]
  /** training rows moved off their day (Move, Delete Appt) */
  removed: string[]
  statuses: Record<string, string>
  billed: Record<string, boolean>
  /** The diagnosis saved with a synthetic billed appointment by Day Book Save.
      Kept locally; tutorial snapshots expose only whether it still matches. */
  savedBills: Record<string, string>
  /** Health Issue picked for a row (F4 / the "…" beside the cell) */
  issues: Record<string, string>
  /** Visit Reason picked for a row from the Visit Reason Code List (the
      "…" beside the cell) — its description, the way the cell prints it */
  reasons?: Record<string, string>
  /** rows whose encounter was saved with its note: DS reads C */
  noted: Record<string, boolean>
  /** Quick Registration wrote this chart number onto the row */
  charted: Record<string, string>
  /** Local documentation corrections; Save commits the edited row values. */
  rowEdits: Record<string, Partial<Pick<Appointment, 'code' | 'chart' | 'first' | 'last'>>>
  savedRowEdits: Record<string, Partial<Pick<Appointment, 'code' | 'chart' | 'first' | 'last'>>>
  /** the day book's current appointment, as the day book last reported it */
  current: { key: string; provider: string; offset: number } | null
  /** the appointment whose Encounter Detail Window the day book opened */
  openedFrom: string | null
  blocks: Record<string, ReservationBlock[]>
  /** whose reservation list is on screen — the wizard ticks them first */
  blockOwner: { owner: string; resource: boolean } | null
  resourceBlocks: Record<string, ReservationBlock[]>
  shifts: ShiftRow[]
  resourceShifts: ShiftRow[]
  shiftWeeks: Record<string, ShiftRow[]>
  resourceShiftWeeks: Record<string, ShiftRow[]>
  shiftCopy: { weeks:number; days:number; owners:number } | null
  /** the Shift Scheduler's current row and week, which Copy works from */
  shiftSelection: { owner: string; week: number; resource: boolean } | null
  /** the header menu's Turn Editor - On, and whether Save Layout was used */
  editor: boolean
  layout: 'default' | 'saved' | 'modified'
  widths: Record<string, number>
  savedLayout: { columns: string[] | null; widths: Record<string, number> } | null
  /** the day book's column order while the editor has moved one */
  columns: string[] | null
  recalls: Recall[]
  /** the last thing a Scheduler window did, as a slug a lesson can check */
  last: string
  /** what the next New Appointment window opens with (the status-bar link) */
  prefill: { chart: string; first: string; last: string } | null
}

const initial = (): SchedulerState => ({
  added: [], removed: [], statuses: {}, billed: {}, savedBills: {}, issues: {}, noted: {}, charted: {}, rowEdits: {}, savedRowEdits: {},
  current: null, openedFrom: null, blockOwner: null,
  blocks: initialReservationBlocks(), resourceBlocks: initialResourceBlocks(),
  shifts: initialShiftRows(), resourceShifts: initialResourceShiftRows(), shiftSelection: null,
  shiftWeeks:{}, resourceShiftWeeks:{}, shiftCopy:null,
  editor: false, layout: 'default', columns: null, widths: {}, savedLayout: null, recalls: [], last: '', prefill: null,
})

/* a session store: back to the training data as each frame mounts
   (data/sessionStore.ts), with the serial; schedulerExtras.ts registers its
   own reset */
const store = createStore<SchedulerState>(initial)
const state = store.get
let serial = 0
onSessionReset(() => { serial = 0 })

function set(next: Partial<SchedulerState>) {
  store.set((prev) => ({ ...prev, ...next }))
}

/** Back to the training data (the session reset does this as the frame
    mounts; this is the same reset on demand). */
export function resetSchedulerStore() {
  store.reset()
  serial = 0
  resetSchedulerExtras()
}

export function useSchedulerStore(): SchedulerState {
  return store.use()
}

/** Source18296589 shifts belong to the selected Monday, rather than all weeks. */
export function shiftRowsForWeek(s:SchedulerState,week:number,resource=false):ShiftRow[]{
  return (resource?s.resourceShiftWeeks:s.shiftWeeks)[week]??(week===-1?(resource?s.resourceShifts:s.shifts):(resource?initialResourceShiftRows():initialShiftRows()))
}

/* --- the frame reports provider and date as slug and stamp ---------------- */
/* the day book's opening day (clock.ts SCHEDULER_TODAY) as a UTC timestamp */
const EPOCH = (() => {
  const [y, m, d] = SCHEDULER_TODAY.split('.').map(Number) as [number, number, number]
  return Date.UTC(y, m - 1, d)
})()

/** `2026.08.12` → 1 (days from the day book's opening day). */
export function offsetOfStamp(stamp: string): number {
  const [y, m, d] = stamp.split('.').map(Number) as [number, number, number]
  return Math.round((Date.UTC(y, m - 1, d) - EPOCH) / 86_400_000)
}

export function providerOfSlug(slug: string): string {
  return Object.keys(cihProgrammeProfiles.get()).flatMap(chart=>cihProgrammeDirectory(chart).filter(r=>r.kind==='role')).find(r=>pbSlug(r.name)===slug)?.name??daybookProviders.find((p) => pbSlug(p.provider) === slug)?.provider ?? 'TECHNICAL SUPPORT'
}

/* --- one day ---------------------------------------------------------------- */

const byTime = (x: DayRow, y: DayRow) => (x.hr + x.mn).localeCompare(y.hr + y.mn)

/** Every appointment on a provider's day, in time order, with this
    session's changes laid over the training data. The index into this list
    is the "row" `host.mois.apptStatus` and the frame's current row mean. */
export function dayRows(s: SchedulerState, provider: string, offset: number): DayRow[] {
  const programmeProvider=SUS251_ROLES.some(role=>role===provider)||provider==='PCIPT 1 NURSE 1 TER'||Object.keys(cihProgrammeProfiles.get()).some(chart=>cihProgrammeDirectory(chart).some(r=>r.kind==='role'&&r.name===provider))
  const base: DayRow[] = (programmeProvider?[]:daybookFor(provider, offset))
    .map((row, i) => ({ ...row, key: `${provider}|${offset}|b${i}` }))
    .filter((row) => !s.removed.includes(row.key))
  const added: DayRow[] = s.added
    .filter((x) => x.provider === provider && x.offset === offset && !s.removed.includes(x.key) && !legacyResource286Only(x.key))
    .map((x) => ({ ...x.row, key: x.key }))
  return [...base, ...added].sort(byTime).map((row) => {
    const status = s.statuses[row.key]
    const billed = s.billed[row.key]
    const issue = s.issues[row.key]
    const reason = s.reasons?.[row.key]
    const chart = s.charted[row.key]
    return {
      ...row,
      as: status ?? row.as,
      ...(issue ? { issue } : {}),
      ...(reason ? { reason } : {}),
      ...(billed ? { services: '00100', bs: 'C' } : {}),
      ...(s.noted[row.key] ? { ds: 'C' } : {}),
      ...(chart ? { chart } : {}),
      ...s.rowEdits[row.key],
    }
  })
}

/** Saved bookings appear in both their provider's and resource's day books. */
export function resourceRows(resource: string, offset: number, s = state()): DayRow[] {
  const base = resourceDayFor(resource, offset).map((row, i) => ({ ...row, key: `res:${resource}|${offset}|b${i}` }))
  const added = s.added.filter(x => x.offset === offset && x.row.resource === resource && !legacyResource286ProviderOnly(x.key))
    .map(x => ({ ...x.row, key: x.key, provider: x.provider }))
  return [...base, ...added].filter(row => !s.removed.includes(row.key)).map(row => ({ ...row, as: s.statuses[row.key] ?? row.as })).sort(byTime)
}

export function rowAt(provider: string, offset: number, index: number): DayRow | undefined {
  return dayRows(state(), provider, offset)[index]
}

/** The row the day book has current, or its first. */
export function currentRow(s: SchedulerState = state()): DayRow | undefined {
  if (!s.current) return undefined
  const rows = dayRows(s, s.current.provider, s.current.offset)
  return rows.find((r) => r.key === s.current!.key) ?? rows[0]
}

/* --- what the frame reports -------------------------------------------------- */

/** `host.scheduler.*`: slugs and counts, never a typed value. */
export function schedulerSnapshot(s: SchedulerState, provider: string, offset: number, index: number) {
  const rows = dayRows(s, provider, offset)
  const row = rows[index]
  const namedBooking = s.added.find(entry => entry.key === s.current?.key && entry.kind === 'booked'
    && !s.removed.includes(entry.key) && !entry.row.chart && practiceBookingName(entry.row.first, entry.row.last)
    && entry.offset === 0 && entry.provider === provider && entry.row.hr === '15' && entry.row.mn === '15'
    && Number(entry.row.n) === 3)
  return {
    namedPracticeBooking: !!namedBooking && !s.charted[namedBooking.key],
    registeredPracticeBooking: !!namedBooking && !!s.charted[namedBooking.key],
    /** the current appointment's time, `1000` */
    row: row ? `${row.hr}${row.mn}` : '',
    /** how many appointments the day holds (before Hide Status) */
    rows: rows.length,
    ds: row?.ds ?? '',
    bs: row?.bs ?? '',
    diagnosis: row?.issue ? 'selected' : 'empty',
    diagnosisEdited: !!row && Object.prototype.hasOwnProperty.call(s.issues, row.key),
    /** MSP Bill updates the row; Save is a separate operation (303858).
        An unrelated Save, or a later diagnosis edit, cannot fulfill this. */
    billingSaved: !!row?.issue && !!s.billed[row.key] && s.savedBills[row.key] === row.issue,
    /** A saved local booking has its own time, patient and reason. No typed
        text crosses the tutorial boundary, and Save alone is insufficient. */
    bookedComplete: s.added.some((entry) => entry.kind === 'booked' && !s.removed.includes(entry.key)
      && Boolean(entry.row.chart && entry.row.first && entry.row.last && entry.row.reason.trim())
      && /^\d{1,2}$/.test(entry.row.hr) && Number(entry.row.hr) < 24
      && /^\d{1,2}$/.test(entry.row.mn) && Number(entry.row.mn) < 60
      && Number(entry.row.n) > 0),
    /** whether the current row has a chart number behind it */
    charted: !!row?.chart,
    nonCareVisitCodeSaved: !!row && ['X', 'TR'].includes(row.code) && !row.chart && s.savedRowEdits[row.key]?.code === row.code,
    correctedVisitCodeSaved: !!row && !!s.rowEdits[row.key]?.code && !['X', 'T', 'TR'].includes(row.code)
      && s.savedRowEdits[row.key]?.code === row.code,
    chartIdentityRemovedSaved: !!row && ['X', 'T', 'TR'].includes(row.code)
      && ['chart', 'first', 'last'].every(field => s.rowEdits[row.key]?.[field as 'chart'] === '' && s.savedRowEdits[row.key]?.[field as 'chart'] === ''),
    editor: s.editor ? 'on' : 'off',
    layout: s.layout,
    recalls: s.recalls.length,
    last: s.last,
  }
}

export const apptStatusOf = (s: SchedulerState, provider: string, offset: number, index: number) =>
  dayRows(s, provider, offset)[index]?.as ?? ''

export const bookedCount = (s: SchedulerState) => s.added.filter((x) => x.kind === 'booked' && !s.removed.includes(x.key)).length
export const billedCount = (s: SchedulerState) => Object.keys(s.billed).length

/* --- the frame's bridge -------------------------------------------------------
   A few Scheduler windows act outside the Scheduler: Open Chart, Open
   Encounter. The day book registers the frame's callbacks here while it is
   mounted, so a window opened over it can reach them without a prop being
   threaded through the frame for each. */
export type EncounterOpen = { id: string; date?: string; hr?: string; mn?: string; reason?: string; loc?: string }
type Bridge = {
  chart?: string
  openEncounter?: (row: EncounterOpen) => void
  openNode?: (node: string) => void
  /** point the day book at another provider and day (Provider Schedule
      Summary ▸ Select, the Shift Scheduler's "…") */
  showDay?: (provider: string, offset: number) => void
}
const bridge: Bridge = {}
export function setSchedulerBridge(next: Bridge) { Object.assign(bridge, next) }
export const schedulerBridge = (): Bridge => bridge

/** The encounter a day-book row stands for — only rows on the open chart
    have one, since only the training chart has an export behind it. */
export function encounterOf(row: DayRow | undefined, offset: number, chart: string): EncounterOpen | null {
  if (!row?.enc || row.chart !== chart) return null
  const stamp = stampOf(offset)
  return { id: row.enc, date: stamp, hr: row.hr, mn: row.mn, reason: row.reason, loc: row.loc }
}

export function stampOf(offset: number): string {
  const d = new Date(EPOCH + offset * 86_400_000)
  return `${d.getUTCFullYear()}.${pad2(d.getUTCMonth() + 1)}.${pad2(d.getUTCDate())}`
}

/* --- actions ------------------------------------------------------------------ */

const newKey = () => `k${++serial}`

export const schedulerStore = {
  get: () => state(),

  setCurrent(provider: string, offset: number, key: string) {
    const c = state().current
    if (c && c.key === key && c.provider === provider && c.offset === offset) return
    set({ current: { provider, offset, key } })
  },

  setStatus(provider: string, offset: number, index: number, code: string) {
    const row = dayRows(state(), provider, offset)[index]
    if (!row) throw new Error(`No appointment is at row ${index} of this day book.`)
    set({ statuses: { ...state().statuses, [row.key]: code }, current: { provider, offset, key: row.key } })
  },

  setStatusByKey(key: string, code: string) {
    set({ statuses: { ...state().statuses, [key]: code } })
  },
  correctRow(key: string, patch: Partial<Pick<Appointment, 'code' | 'chart' | 'first' | 'last'>>) {
    set({ rowEdits: { ...state().rowEdits, [key]: { ...state().rowEdits[key], ...patch } } })
  },

  /** New Appointment ▸ Save Appointment */
  book(provider: string, offset: number, draft: Parameters<typeof bookedAppointment>[0], waitingEntry?: string) {
    const row = bookedAppointment(draft)
    const key = newKey()
    set({ added: [...state().added, { key, provider, offset, row, kind: 'booked', ...(waitingEntry && { waitingEntry }) }], current: { provider, offset, key }, last: 'booked', prefill: null })
  },

  /** Create Appointment Series ▸ Continue, Create Series (art. 3266635):
      many rows at once, their keys returned so the series can own them */
  bookMany(items: { provider: string; offset: number; draft: Parameters<typeof bookedAppointment>[0]; extra?: Partial<Appointment> }[], last = 'series-booked'): string[] {
    const added: Added[] = items.map((x) => ({ key: newKey(), provider: x.provider, offset: x.offset, row: { ...bookedAppointment(x.draft), ...x.extra }, kind: 'booked' as const }))
    set({ added: [...state().added, ...added], last })
    return added.map((a) => a.key)
  },

  /** Fill a current empty pre-slot in place; its captured scheduling fields and key remain intact. */
  fillExistingAppointmentSlot(key: string, identity: {chart: string; first: string; last: string; reason: string}): boolean {
    const existing = state().added.find(item => item.key === key && !state().removed.includes(key))
    if (!existing || existing.kind !== 'slot' || existing.row.chart || !/^\d+$/.test(identity.chart) || !identity.first.trim() || !identity.last.trim() || !identity.reason.trim()) return false
    set({added: state().added.map(item => item.key === key ? {...item, kind: 'booked' as const, row: {...item.row, ...identity}} : item), last: 'preset-booked', current: {provider:existing.provider,offset:existing.offset,key}})
    return true
  },

  /** CIH 84884916: edit an existing local series booking while preserving its key and linked state. */
  updateAppointment(key: string, patch: { provider?: string; offset?: number; row?: Partial<Appointment> }): boolean {
    const found = state().added.find(item => item.key === key && !state().removed.includes(key))
    if (!found) return false // Imported/native charted records require native lifecycle evidence.
    set({ added: state().added.map(item => item.key === key ? { ...item, ...(patch.provider ? { provider: patch.provider } : {}), ...(patch.offset !== undefined ? { offset: patch.offset } : {}), row: { ...item.row, ...patch.row } } : item), last: 'series-appointment-updated' })
    return true
  },

  /** Delete Recurring Appointment ▸ Select from series ▸ Ok ▸ Yes */
  deleteAppointments(keys: string[]) {
    set({ removed: [...new Set([...state().removed, ...keys])], last: 'deleted' })
  },

  /** Action ▸ Paste Encounter Data (Ctrl+Shift+P): the copied appointment's
      encounter detail replaces the selected one's (art. 303239) */
  pasteEncounter(target: string, source: string) {
    const from = findRow(source)
    if (!from) return
    const issues = { ...state().issues }
    if (state().issues[source] || from.row.issue) issues[target] = state().issues[source] ?? from.row.issue
    const billed = { ...state().billed }
    if (state().billed[source]) billed[target] = true
    const noted = { ...state().noted }
    if (state().noted[source]) noted[target] = true
    set({ issues, billed, noted, last: 'encounter-pasted' })
  },

  /** MSP Bill (Ctrl+B) on the current row */
  bill(key: string) {
    set({ billed: { ...state().billed, [key]: true }, last: 'billed' })
  },

  /** Day Book Save (F2), after MSP Bill (303858). This commits the stage's
      synthetic row state for this day only; it does not send a real claim. */
  saveDay(provider: string, offset: number) {
    const s = state()
    const savedBills = { ...s.savedBills }
    const savedRowEdits = { ...s.savedRowEdits }
    for (const row of dayRows(s, provider, offset)) {
      if (s.billed[row.key] && row.issue) savedBills[row.key] = row.issue
      if (s.rowEdits[row.key]) savedRowEdits[row.key] = { ...s.rowEdits[row.key] }
    }
    set({ savedBills, savedRowEdits, last: 'daybook-saved' })
  },

  /** Action ▸ Bill MSP (all encounters), Ctrl+I: every row with a diagnosis */
  billAll(provider: string, offset: number) {
    const billed = { ...state().billed }
    for (const row of dayRows(state(), provider, offset)) if (row.issue) billed[row.key] = true
    set({ billed, last: 'billed-all' })
  },

  setIssue(key: string, code: string) {
    set({ issues: { ...state().issues, [key]: code }, last: 'diagnosis' })
  },

  setReason(key: string, reason: string) {
    set({ reasons: { ...state().reasons, [key]: reason }, last: 'visit-reason' })
  },

  /** Copy / Move Appointment Utility ▸ Continue */
  copyMoveAppointment(key: string, to: { provider: string; offset: number; hr: string; mn: string }, move: boolean) {
    const from = findRow(key)
    if (!from || state().removed.includes(key)) return
    const row: Appointment = { ...from.row, hr: to.hr || from.row.hr, mn: to.mn || from.row.mn, as: move ? from.row.as : '' }
    const added: Added = { key: newKey(), provider: to.provider, offset: to.offset, row, kind: 'copy' }
    if (move) {
      added.kind = from.kind ?? 'copy'
      if (from.waitingEntry) added.waitingEntry = from.waitingEntry
    }
    const statuses = { ...state().statuses }
    if (move && state().statuses[key]) statuses[added.key] = state().statuses[key]!
    set({
      added: [...state().added, added],
      removed: move ? [...state().removed, key] : state().removed,
      statuses,
      last: move ? 'moved' : 'copied',
    })
  },

  /** Copy / Move Day Book Utility ▸ Continue. Copy brings the patients and
      the notes and not the appointment statuses; Move takes everything
      (art. 303835). */
  copyMoveDay(fromProvider: string, fromOffset: number, to: { provider: string; offset: number }, move: boolean) {
    const rows = dayRows(state(), fromProvider, fromOffset)
    const statuses = { ...state().statuses }
    const added = rows.map((r) => {
      const { key: _key, ...row } = r
      const next: Added = { key: newKey(), provider: to.provider, offset: to.offset, row: { ...row, as: move ? r.as : '' }, kind: 'copy' }
      if (move) {
        const from = state().added.find(item => item.key === r.key)
        next.kind = from?.kind ?? 'copy'
        if (from?.waitingEntry) next.waitingEntry = from.waitingEntry
      }
      if (move && r.as) statuses[next.key] = r.as
      return next
    })
    set({
      added: [...state().added, ...added],
      removed: move ? [...state().removed, ...rows.map((r) => r.key)] : state().removed,
      statuses,
      last: move ? 'day-moved' : 'day-copied',
    })
  },

  /** Delete Appt (Shift+F2) ▸ Yes */
  deleteAppointment(key: string) {
    set({ removed: [...state().removed, key], last: 'deleted' })
  },

  /** Quick Patient Registration Form ▸ Register (F2) */
  register(key: string, registeredChart?: string) {
    const chart = registeredChart ?? String(19000 + Object.keys(state().charted).length + 1)
    set({ charted: { ...state().charted, [key]: chart }, last: 'registered' })
    return chart
  },

  /** Pre-Slot Wizard ▸ Create Slots: empty rows, published for booking */
  createSlots(provider: string, offset: number, slots: { hr: string; mn: string; code: string; n: string }[]) {
    const added: Added[] = slots.map((s) => ({
      key: newKey(), provider, offset, kind: 'slot' as const,
      row: { ...bookedAppointment({ hr: s.hr, mn: s.mn, slots: s.n, chart: '', reason: '', code: s.code }), reason: '' },
    }))
    set({ added: [...state().added, ...added], last: 'slots-created' })
  },

  openedEncounter(key: string | null) {
    set({ openedFrom: key })
  },

  /** Source note adapter writes the actual Complete bit for its own retained row. */
  setDocumentStatus(key:string,complete:boolean){set({noted:{...state().noted,[key]:complete}})},

  /** Encounter Detail Window ▸ Save: the note is complete, DS reads C */
  noteSaved() {
    const { openedFrom, noted } = state()
    if (!openedFrom) return
    set({ noted: { ...noted, [openedFrom]: true }, last: 'note-saved' })
  },

  createRecall(recall: Recall) {
    set({ recalls: [...state().recalls, recall], last: 'recall-created' })
  },

  setEditor(on: boolean) {
    const saved = state().savedLayout
    // Turning editing off restores the last committed settings for this session.
    set({ editor: on, last: on ? 'editor-on' : 'editor-off', ...(!on && {
      columns: saved?.columns ?? null, widths: saved?.widths ?? {}, layout: saved ? 'saved' as const : 'default' as const,
    }) })
  },
  saveLayout() {
    const { editor, columns, widths } = state()
    if (editor) set({ savedLayout: { columns, widths }, layout: 'saved', last: 'layout-saved' })
  },
  resetLayout() {
    if (state().editor) set({ layout: 'default', columns: null, widths: {}, savedLayout: null, last: 'layout-reset' })
  },
  setColumns(columns: string[]) {
    if (state().editor) set({ columns, layout: 'modified', last: 'column-moved' })
  },
  resizeColumn(column: string, width: number) {
    if (state().editor && Number.isFinite(width) && width >= 20 && width <= 500) {
      set({ widths: { ...state().widths, [column]: width }, layout: 'modified', last: 'column-resized' })
    }
  },

  addBlock(owner: string, resource: boolean, block: ReservationBlock) {
    const key = resource ? 'resourceBlocks' : 'blocks'
    const list = state()[key][owner] ?? []
    set({ [key]: { ...state()[key], [owner]: [block, ...list] }, last: 'block-added' } as Partial<SchedulerState>)
  },

  addBlocks(owners: string[], resource: boolean, make: (owner: string) => ReservationBlock[]) {
    const key = resource ? 'resourceBlocks' : 'blocks'
    const next = { ...state()[key] }
    for (const owner of owners) next[owner] = [...make(owner), ...(next[owner] ?? [])]
    set({ [key]: next, last: 'series-created' } as Partial<SchedulerState>)
  },

  setBlockOwner(owner: string, resource: boolean) {
    const b = state().blockOwner
    if (b && b.owner === owner && b.resource === resource) return
    set({ blockOwner: { owner, resource } })
  },

  updateBlock(owner: string, resource: boolean, id: string, patch: Partial<ReservationBlock>) {
    const key = resource ? 'resourceBlocks' : 'blocks'
    const list = (state()[key][owner] ?? []).map((b) => (b.id === id ? { ...b, ...patch } : b))
    set({ [key]: { ...state()[key], [owner]: list } } as Partial<SchedulerState>)
  },

  deleteBlock(owner: string, resource: boolean, id: string, series: boolean) {
    const key = resource ? 'resourceBlocks' : 'blocks'
    const list = state()[key][owner] ?? []
    const target = list.find((b) => b.id === id)
    const keep = list.filter((b) => (series && target?.series ? b.series !== target.series || b.date < stampOf(0) : b.id !== id))
    set({ [key]: { ...state()[key], [owner]: keep }, last: series ? 'series-deleted' : 'block-deleted' } as Partial<SchedulerState>)
  },

  addShiftRows(providers: string[], resource: boolean) {
    const key = resource ? 'resourceShifts' : 'shifts'
    const blank = () => ({ from1: '', to1: '', from2: '', to2: '', note: '' })
    const fresh = providers
      .filter((p) => !state()[key].some((r) => r.provider === p))
      .map((provider) => ({ provider, days: Array.from({ length: 7 }, blank) }))
    set({ [key]: [...state()[key], ...fresh], last: 'shift-added' } as Partial<SchedulerState>)
  },

  setShifts(rows: ShiftRow[], resource: boolean, week = -1) {
    const key=resource?'resourceShiftWeeks':'shiftWeeks'
    set({ [key]:{...state()[key],[week]:rows}, ...(week===-1?{[resource?'resourceShifts':'shifts']:rows}:{}) } as Partial<SchedulerState>)
  },

  copyShiftWeeks({sourceWeek,startWeek,weeks,days,resource,owner,targetOwner,allOwners=false}:{sourceWeek:number;startWeek:number;weeks:number;days:number[];resource:boolean;owner:string;targetOwner?:string;allOwners?:boolean}) {
    const source=shiftRowsForWeek(state(),sourceWeek,resource).filter(row=>allOwners||row.provider===owner)
    if(!source.length||!days.length||!Number.isInteger(weeks)||weeks<1||weeks>52)return false
    const key=resource?'resourceShiftWeeks':'shiftWeeks'
    const next={...state()[key]}
    for(let i=0;i<weeks;i++){
      const week=startWeek+i*7
      let destination=shiftRowsForWeek(state(),week,resource).map(row=>({...row,days:row.days.map(day=>({...day}))}))
      for(const from of source){
        const name=targetOwner||from.provider
        let at=destination.findIndex(row=>row.provider===name)
        if(at<0){at=destination.length;destination.push({provider:name,days:Array.from({length:7},()=>({from1:'',to1:'',from2:'',to2:'',note:''}))})}
        destination[at]={...destination[at]!,days:destination[at]!.days.map((day,index)=>days.includes(index)?{...from.days[index]!}:day)}
      }
      next[week]=destination
    }
    set({[key]:next,...(next[-1]?{[resource?'resourceShifts':'shifts']:next[-1]}:{}),shiftCopy:{weeks,days:days.length,owners:source.length},last:'shifts-copied'} as Partial<SchedulerState>)
    return true
  },

  setShiftSelection(owner: string, week: number, resource: boolean) {
    const c = state().shiftSelection
    if (c && c.owner === owner && c.week === week && c.resource === resource) return
    set({ shiftSelection: { owner, week, resource } })
  },

  shiftsCopied() { set({ last: 'shifts-copied' }) },

  setPrefill(prefill: SchedulerState['prefill']) { set({ prefill }) },

  done(last: string) { set({ last }) },
}

function findRow(key: string): Omit<Added, 'key'> | null {
  const added = state().added.find((x) => x.key === key)
  if (added) return added
  const [provider, off, b] = key.split('|')
  if (!provider || off === undefined || !b) return null
  const offset = Number(off)
  const row = daybookFor(provider, offset)[Number(b.slice(1))]
  return row ? { row: { ...row, as: state().statuses[key] ?? row.as }, provider, offset } : null
}

/* The frame forwards the encounter window's bar here (it reports
   `host.mois.encounterMenu`): Save on an encounter the day book opened
   completes its note — art. 303845, "Save (F2) to mark the Progress Note as
   complete (DS, or Document Status, on the Day Book view will change from I
   to C)" — and Close lets it go. The window closes itself. */
export function schedulerKitAction(action: string, payload?: Record<string, unknown>): void {
  if (action !== 'host.mois.encounterMenu' || !state().openedFrom) return
  if (payload?.menu === 'save') schedulerStore.noteSaved()
  if (payload?.menu === 'close') schedulerStore.openedEncounter(null)
}

export { TRAINING_CHART }
