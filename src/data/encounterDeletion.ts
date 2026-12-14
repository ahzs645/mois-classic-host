import type { EncounterSession, SessionEncounter } from '../host/encounterArea'
import type { ScreenReport } from '../host/screen-state'
import type { EncounterFormRow } from './encounterForms'
import { currentRow, dayRows, schedulerStore, stampOf, type DayRow, type SchedulerState } from './schedulerStore'
import { DESKTOP_PROVIDER_DEFAULT as provider } from './session'
import { onSessionReset } from './sessionStore'
import { NEW_WCB_FORM } from './wcbForm'

// Article 303847. Only a freshly booked duplicate can be removed in this case.
// The exported appointments for the very same chart must remain untouched.
const id = '9903847'
const wcb = 'practice-wcb-303847'
const hr = '15', mn = '15'
export type DeletionPractice = { chart: string; key: string; encounter: string; forms: EncounterFormRow[] }
let initial: EncounterSession | undefined
onSessionReset(() => { initial = undefined })

export function seedEncounterDeletion(chart: string, empty: EncounterSession) {
  const record: SessionEncounter = {
    id, provider, date: stampOf(0), hr, mn, reason: 'Training duplicate', code: 'O', mode: 'DE', nbr: '3', loc: '',
  }
  const [key] = schedulerStore.bookMany([{ provider, offset: 0, draft: {
    ...record, chart, first: 'PATCH', last: 'AADAMS', slots: record.nbr, enc: id,
  } }])
  if (!key) throw new Error('Could not create the duplicate training appointment.')
  initial = {
    ...empty,
    saved: [record],
    notes: { [id]: ['Duplicate encounter entered in error.', 'Duplicate entry verified for this exercise.'].map((text, i) => ({
      key: 'practice-note-' + i, author: provider, text, complete: false, createdBy: provider, created: record.date,
    })) },
    wcbForms: { [wcb]: { ...NEW_WCB_FORM } },
    deletionPractice: { chart, key, encounter: id, forms: [
      { formId: 'practice-assessment-303847', type: 'ENCOUNTER FORMS', name: 'TRAINING ASSESSMENT', attending: provider },
      { formId: wcb, type: 'INSURANCE FORMS', name: 'WCB REPORT', attending: provider },
    ] },
  }
}

export const deletionInitial = (chart: string) => initial?.deletionPractice?.chart === chart ? initial : undefined
export const inDeletionPractice = () => !!initial

function matches(practice: DeletionPractice, row?: DayRow) {
  return row?.key === practice.key && row.enc === id && row.chart === practice.chart && row.hr === hr && row.mn === mn
}

export function deletionBlocker(s: EncounterSession, row?: DayRow): string | null {
  const target = s.deletionPractice
  if (!target || !matches(target, row) || !s.saved.some(r => r.id === id)) {
    return 'Only the 15:15 training duplicate can be deleted in this exercise.'
  }
  if (s.open.includes(id)) return 'Close the Encounter Detail window before deleting this appointment.'
  if (s.notes[id]?.length) return 'Remove all progress notes from the training duplicate first. Check Encounter Forms for forms and WCB reports as well.'
  if (target.forms.length || s.wcbForms[wcb]) return 'Remove all forms and WCB reports from the training duplicate first.'
  if (s.attachments['encounter:' + id] || Object.values(s.attachmentEncounters ?? {}).includes(id)
      || Object.values(s.measureLinks).includes(id) || s.reviews[id]?.length) {
    return 'Another record is linked to this encounter. Restart the exercise to restore the training duplicate.'
  }
  return null
}

export function removePracticeForm(s: EncounterSession, index: number): EncounterSession {
  const target = s.deletionPractice
  const form = target?.forms[index]
  if (!target || !form || s.notes[id]?.length) return s
  const wcbForms = { ...s.wcbForms }
  if (form.formId === wcb) delete wcbForms[wcb]
  return { ...s, wcbForms, deletionPractice: { ...target, forms: target.forms.filter(f => f !== form) } }
}

export function confirmPracticeDeletion(s: EncounterSession): EncounterSession {
  const row = currentRow()
  if (!row || deletionBlocker(s, row)) return s
  const notes = { ...s.notes }
  delete notes[id]
  schedulerStore.deleteAppointment(row.key)
  return {
    ...s, notes, saved: s.saved.filter(r => r.id !== id),
    activeEnc: s.activeEnc === id ? null : s.activeEnc,
    attachTarget: s.attachTarget === 'encounter:' + id ? null : s.attachTarget,
  }
}

export function deletionOutcomes(s: EncounterSession, scheduler: SchedulerState): ScreenReport {
  const target = s.deletionPractice
  if (!target) return {}
  const rows = dayRows(scheduler, provider, 0)
  return {
    deletionTargetSelected: matches(target, currentRow(scheduler)),
    deletionAppointmentPresent: rows.some(row => matches(target, row)),
    deletionEncounterPresent: s.saved.some(r => r.id === id),
    deletionOtherVisitsIntact: rows.some(row => row.enc === '530205') && scheduler.removed.every(key => key === target.key),
    deletionForms: target.forms.length,
    deletionWcb: !!s.wcbForms[wcb] || target.forms.some(f => f.formId === wcb),
    deletionNotes: s.notes[id]?.length ?? 0,
  }
}
