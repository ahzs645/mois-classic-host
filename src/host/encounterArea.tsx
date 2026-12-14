import {covid704Initial,projectCovid704} from '../data/cih-covid704-template'
import {downtime563InitialEncounter,projectDowntime563Encounter} from '../data/cih-downtime563-source'
import {mergePracticeEncounterId} from '../data/cih-merge-practice-source'
import {publishPhaseIINoteSession} from '../data/cih-phaseii-clipboard'
import {phaseIIGroupRecords,mergePhaseIIGroupSession,recordPhaseIIGroupSession} from '../data/cih-phaseii-groups'
import {cihProgrammeInitialEncounter} from '../data/cih-programme-source'
import {cihRcdRetainInitialEncounter} from '../data/cih-rcd-source-forms'
import {cihHimInitialEncounter} from '../data/cih-him-rcd'
import {cihStiCovidInitialEncounter,projectCihStiCovidEncounter} from '../data/cih-sti-covid-source'
import {censusInitialEncounterSession,recordCensusEncounterSession} from '../data/cih-census-encounters'
import {historicalBirthInitialSession} from '../data/cihHistoricalClinicalContrasts'
import {cihNarrative2014InitialSession,recordCihNarrative2014Session} from '../data/cihNarrative2014'
import {cihWrongNoteInitialSession,recordCihWrongNoteSession} from '../data/cihWrongNotes'
import { createStore } from '../data/sessionStore'
import { useCallback,useMemo,useLayoutEffect } from 'react'
import { chartRowsFor } from '../data/chart-records'
import { deletionInitial, type DeletionPractice } from '../data/encounterDeletion'
import type { WcbFormState } from '../data/wcbForm'
import { usePatient } from '../data/patient-context'
import { useOpenWindow } from '../screens/areaWindowRegistry'
import { useSessionState } from './screen-windows'
import { DESKTOP_PROVIDER_DEFAULT } from '../data/session'

/* ============================================================================
   host/encounterArea — what the Encounters and Measures lessons change that
   has to outlive one window.

   MOIS writes a saved encounter, a progress note, a link between a result
   and a visit, or a review, to the database, and every other window reads it
   back. The emulator has no database, so this is the frame's session copy
   (host/screen-windows `useSessionState`, keyed by chart): the Encounter
   Detail Window, the Encounters list, the Measures folder and the Reviewing
   window read and write it through `useEncounterSession()`.

   The frame-level windows these folders open by name (Health Maintenance
   Review, Flow Sheet Review, Encounter Link Service, Measurement Template,
   the measurement graph) are registered in screens/encounterAreaWindows.tsx.
   ========================================================================= */

/** the user the emulator's desktop is logged in as (the frame's Desktop For;
    data/session.ts DESKTOP_PROVIDER_DEFAULT) */
export const DESKTOP_USER = DESKTOP_PROVIDER_DEFAULT

export type SessionEncounter = {
  id: string; date: string; hr: string; mn: string; code: string; mode: string
  nbr: string; provider: string; reason: string; loc: string
}
export type SessionNote = {
  key: string
  author: string
  text: string
  complete: boolean
  /** empty until the note is first saved */
  createdBy: string
  created: string
  modified?: string
  /** a note from the chart export */
  exported?: boolean
  /** the export's tdt_encounter_note.str_lock_by_author = Y: completed and
      locked by its author, so it opens read-only to everyone */
  lockedByAuthor?: boolean
  /** the export's tdt_encounter_note.isprivate = Y */
  isPrivate?: boolean
}
export type SessionReview = { folder: string; date: string; by: string; note: string }

export type EncounterSession = {
  deletionPractice?: DeletionPractice
  /** New Record + Save on the Encounters list, newest first */
  saved: SessionEncounter[]
  /** an encounter's notes once the window has touched them */
  notes: Record<string, SessionNote[]>
  /** Encounter Link Service: measure id → encounter id */
  measureLinks: Record<string, string>
  /** Order Linking Service: measure id → the order it now answers */
  orderLinks: Record<string, string>
  /** Reviewing ▸ Mark Reviewed while an encounter was open, by encounter */
  reviews: Record<string, SessionReview[]>
  /** attachments added this session, by the record they hang from */
  attachments: Record<string, number>
  /** Action ▸ Filter Measures (Ctrl+F): the code the folder is cut to */
  measureFilter: string | null
  /** rows filed into Measures this session (New Record, a template, a
      calculator, the encounter's Measurements tab) — folder-shaped */
  measureRows: Record<string, string>[]
  /** the Measures folder's current row, for Graph / Filter Measures */
  measureSelected: Record<string, string> | null
  /** the encounters whose Encounter Detail Window is open, newest last */
  open: string[]
  /** the record Taskbar ▸ Attachment would attach to (`encounter:<id>`) */
  attachTarget: string | null
  /** WCB Forms saved (F2) this session, by form header id — the chart's
      form_wcb until the window first saves one (screens/WcbFormWindow) */
  wcbForms: Record<string, WcbFormState>
  /** "Always create new note" ticked on the New Note confirmation: New Note
      stops asking (screens/EncounterChrome `NewNoteConfirmation`) */
  alwaysNewNote: boolean
  /** the encounter picked with the identity strip's Active ENC# "…" (303793,
      303427): what attachments and MAR records made in the chart folders are
      associated with while no Encounter Detail Window is open
      (screens/ActiveEncounterWindow.tsx) */
  activeEnc?: string | null
  /** an attachment filed while an encounter was active: the record it hangs
      from → that encounter */
  attachmentEncounters?: Record<string, string>
}

export const EMPTY_SESSION: EncounterSession = {
  saved: [], notes: {}, measureLinks: {}, orderLinks: {}, reviews: {}, attachments: {},
  measureFilter: null, measureRows: [], measureSelected: null, open: [], attachTarget: null, wcbForms: {},
  alwaysNewNote: false,
}

// A closing window can run its cleanup after the next lesson has seeded the
// same chart number. Only the frame that owns these encounters may publish them.
const encounterFrame = createStore(() => Symbol('encounter frame'))

export function useEncounterSession() {
  const frame = encounterFrame.get()
  const phaseIIGroups=phaseIIGroupRecords.use()
  const chart = usePatient().chart
  const [session, set] = useSessionState<EncounterSession>(`encounters:${chart}`, deletionInitial(chart)??covid704Initial(chart)??downtime563InitialEncounter(chart)??cihProgrammeInitialEncounter(chart)??cihRcdRetainInitialEncounter(chart)??cihHimInitialEncounter(chart)??cihStiCovidInitialEncounter(chart)??censusInitialEncounterSession(chart)??cihWrongNoteInitialSession(chart)??cihNarrative2014InitialSession(chart)??historicalBirthInitialSession(chart)??EMPTY_SESSION)
  const openWindow = useOpenWindow()
  const update = useCallback(
    (fn: (s: EncounterSession) => EncounterSession) => {
      if (frame !== encounterFrame.get()) return
      set((s) => {
        const next = fn(mergePhaseIIGroupSession(chart, { ...EMPTY_SESSION, ...s }))
        recordPhaseIIGroupSession(chart, next)
        publishPhaseIINoteSession(chart, next)
        recordCensusEncounterSession(chart, next)
        recordCihWrongNoteSession(chart, next)
        recordCihNarrative2014Session(chart, next)
        projectCihStiCovidEncounter(chart, next)
        projectDowntime563Encounter(chart, next)
        projectCovid704(chart, next)
        return next
      })
    },
    [set, chart, frame],
  )
  projectCihStiCovidEncounter(chart,session)
  const full = useMemo(()=>mergePhaseIIGroupSession(chart,{ ...EMPTY_SESSION, ...session }),[chart,session,phaseIIGroups])
  // Source projections notify sibling subscribers only after React commits.
  // Event-time saves still publish immediately in update() above.
  useLayoutEffect(()=>{recordPhaseIIGroupSession(chart,full);publishPhaseIINoteSession(chart,full);projectDowntime563Encounter(chart,full);projectCovid704(chart,full)},[chart,full])
  return {
    session: full,
    update,
    /** a window the frame knows by id (registered area windows included) */
    open: openWindow,
    /** the encounter the most recently opened Encounter Detail Window holds —
        the active encounter, in the one-window mode MOIS recommends (301931) */
    active: full.open.length ? full.open[full.open.length - 1]! : null,
    /** what the identity strip's Active ENC# shows: the open Encounter Detail
        Window's encounter, else the one picked with its "…" */
    activeEncounter: full.open.length ? full.open[full.open.length - 1]! : full.activeEnc ?? null,
  }
}

/** The next encounter number MOIS would hand out on this chart. */
export function nextEncounterId(chart: string, saved: SessionEncounter[]): string {
  const practice=mergePracticeEncounterId(chart,saved.length);if(practice)return practice
  const ids = chartRowsFor(chart, 'encounters').map((r) => Number(r.id)).filter((n) => Number.isFinite(n))
  return String(Math.max(500000, ...ids) + saved.length + 1)
}

/* ---------------------------------------------------------------------------
   Actions the shell forwards here: the encounter window's own menu bar, and
   highlighting text in a field. `ctx` is the frame's plumbing.
   ------------------------------------------------------------------------ */
export async function performEncounterAction(
  actionId: string,
  args: Record<string, unknown>,
  ctx: { root: HTMLElement | null; clickAnchor: (id: string) => void; nextFrame: () => Promise<void> },
): Promise<boolean> {
  const slug = (key: string) => {
    const value = args[key]
    if (typeof value !== 'string' || !value) throw new Error(`${actionId} needs a "${key}" argument.`)
    return value
  }
  switch (actionId) {
    case 'host.mois.encounterMenu': {
      /* Save and Close are commands on the bar itself; the others drop */
      const menu = slug('menu')
      ctx.clickAnchor(`host.mois.encounter.menu.${menu}`)
      if (typeof args.item === 'string' && args.item) {
        await ctx.nextFrame()
        ctx.clickAnchor(`host.mois.encounter.menu.${menu}.${args.item}`)
      }
      return true
    }
    case 'host.mois.selectText': {
      /* highlight the whole of a free-text field — the step before Print ▸
         Selected Text. Typing into one is host.mois.fill. */
      const id = `host.mois.field.${slug('field')}`
      const box = [...(ctx.root?.querySelectorAll<HTMLElement>('[data-tutorial-id]') ?? [])]
        .filter((el) => el.getAttribute('data-tutorial-id') === id).pop()
      if (!(box instanceof HTMLTextAreaElement || box instanceof HTMLInputElement)) throw new Error(`No MOIS field is on screen for ${id}.`)
      box.focus()
      const supplied=args.start!==undefined||args.end!==undefined
      const start=supplied?args.start:0,end=supplied?args.end:box.value.length
      if(typeof start!=='number'||typeof end!=='number'||!Number.isFinite(start)||!Number.isFinite(end)||!Number.isInteger(start)||!Number.isInteger(end)||start<0||end<start||end>box.value.length)throw new Error('selectText needs finite ordered positions within the field.')
      box.setSelectionRange(start,end)
      box.dispatchEvent(new Event('select',{bubbles:true}))
      return true
    }
    default:
      return false
  }
}

/** `host.mois.openWindow {encounter}`: an exported encounter row, by id. */
export function encounterRowById(chart: string, id: unknown): Record<string, string> | undefined {
  if (typeof id !== 'string') return undefined
  return chartRowsFor(chart, 'encounters').find((r) => r.id === id)
}
