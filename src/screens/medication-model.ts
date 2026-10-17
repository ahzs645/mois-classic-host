import {downtime563Meds,projectDowntime563Meds} from '../data/cih-downtime563-source'
import {nhvsuc132Meds,projectNhvsuc132Meds} from '../data/cih-nhvsuc132-paper'
import {harbourFaxMeds,projectHarbourFaxMeds} from '../data/cih-harbour-fax-source'
import {harbourRefillSeeds,projectHarbourRefillMeds} from '../data/cih-harbour-refill-source'
import {rxLtm263LifeSeeds} from '../data/cih-rx-ltm263-lifecycle'
import {rxLtm263Seeds,projectRxLtm263,isRxLtm263} from '../data/cih-rx-ltm263-source'
import {tb2017RxChangeSeeds,projectTb2017RxChangeSession} from '../data/cih-tb2017-rx-change'
import {currentMarCreationRxSeed,projectCurrentMarCreationRx} from '../data/cih-current-mar-creation'
import {tb2017CommunicationSeed,projectTb2017CommunicationSession} from '../data/cih-tb2017-communication'
import {projectTb2017CdHubSession} from '../data/cih-tb2017-cdhub'
import {tb2017DotSeeds,projectTb2017DotMedication} from '../data/cih-tb2017-dot'
import {tb2017TreatmentSeed,projectTb2017TreatmentSession} from '../data/cih-tb2017-treatment'
import {tb2017NonTbSeed,projectTb2017MedicationSession} from '../data/cih-tb2017-medication-change'
import {projectScp2017Medications} from '../data/cih-scp2017-state'
import {renewal2016Seed} from '../data/cih-renewal2016-source'
import {cihHimRxSeed,projectCihHimRxSession} from '../data/cih-him-rcd'
import {sourceLtmSeed} from '../data/cih-tb-oat-medication'
import {cihStiRxSeed,projectCihStiRxSession} from '../data/cih-sti-rx-source'
import {cihInjectionInitialMedication} from '../data/cih-injection-source'
import type {CppDetails} from './ControlledRxWindows'
import {medicationConditionKey,type MedicationConditionLink} from '../data/cih-medication-condition-links'
import {office82MedicationSeed} from '../data/cih-office82-medication-condition-contract'
import { useMemo,useEffect } from 'react'
import { useChartExport, useNodeRecords } from '../data/chart-records'
import type { MoisRecord } from '../data/charts'
import { favouriteSeed, type FavouriteRow } from '../data/medications'
import { usePatient } from '../data/patient-context'
import { MOIS_TODAY } from '../data/patients'
import { DESKTOP_PROVIDER_DEFAULT } from '../data/session'
import { useSessionState } from '../host/screen-windows'

/* ============================================================================
   The medication folders' records, as one list per folder.

   Rows start as the chart export's prescriptions (Long Term Medication reads
   the same table — see ROW_MAPS.ltm). What the learner does to them on the
   stage — a saved New Record, a duplicate, a renewal, a void, an end date,
   a print — is kept for the life of the frame in the session store
   (host/screen-windows.tsx), so it is still there when they move between
   Long Term Meds and Prescriptions the way the lessons ask them to.
   ========================================================================= */

/** The Desktop For user every record the stage writes is stamped with. */
export const STAGE_USER = DESKTOP_PROVIDER_DEFAULT

export type Med = {
  conditionLink?:MedicationConditionLink
  cppDetails?:CppDetails
  cppAuthor?:string
  sourceStiCode?:string
  sourceStiProvenance?:string
  sourceLot?:string
  sourceDispensedDate?:string
  ordinaryDoseState?:{multi:boolean;single:{dose:string;units:string;route:string;freq:string}[];groups:{duration:string;doses:{dose:string;units:string;route:string;freq:string}[]}[];amount:string;amountUnits:string}
  ordinaryInstructions?:{noSubstitute:boolean;noAdapt:boolean;prn:boolean;repeat:boolean;repeatCount:string;note:string}
  id: string
  /** Rx: the Order date. LTM: Start. */
  order: string
  /** LTM: End */
  end: string
  cdic: string
  med: string
  generic: string
  atc: string
  dose: string
  amount: string
  /** CPP for a controlled prescription */
  type: string
  indic: string
  comment: string
  office: string
  orderBy: string
  lastPrinted: string
  /** F = free-text dose, S = built by the Medication Dose Wizard (art. 303217) */
  doseKind: 'F' | 'S'
  /** the Dose Detail tree: DISPENSE line, then one line per dose */
  dispense: string
  doses: string[]
  voided?: { by: string; date: string; reason: string }
  created: string
  modified: string
  encounter?: string
  record?: MoisRecord
  /** tdt_prescription columns no captured control prints: the workflow the
      prescription was written in (str_workflow — CPP for a controlled
      prescription; the Type column shows str_type), Ordered By's coded
      identity (str_order_by_id / _system; the box shows str_order_by,
      MATRIX-R0750), part fill (str_partfill) and Not authorized for
      delivery (str_delivery_not_authorized — the CPP prescribing window's
      box, ControlledRxWindows, which opens for a new prescription only) */
  workflow?: string
  orderById?: { id: string; system: string }
  partFill?: boolean
  deliveryNotAuthorized?: boolean
}

export type PrintLogEntry = {
  /** Local source263 provenance only; not a verified vendor schema/key. */
  outputHtml?:string; pharmacyName?:string; id?:string; signedBy?:string; signedAt?:string; completedBy?:string; completedAt?:string; deliveryMode?:'print'|'sign-print'|'sign-fax'|'sign-task'
  date: string; by: string; station: string; items: Med[]; version: 'Original' | 'Copy'
  /** signed on Please Sign (Sign and Print / Fax / Task), and how it went */
  signed?: boolean; method?: 'PRINT' | 'FAX'; printer?:string; offset?:string
}

export type MedSession = {
  conditionLinks?:Record<string,MedicationConditionLink>
  rxAdded: Med[]
  ltmAdded: Med[]
  deleted: string[]
  voided: Record<string, NonNullable<Med['voided']>>
  ltmEnded: Record<string, string>
  printed: Record<string, string>
  printLog: PrintLogEntry[]
  favourites: FavouriteRow[]
}

const EMPTY: MedSession = {
  rxAdded: [], ltmAdded: [], deleted: [], voided: {}, ltmEnded: {}, printed: {},
  printLog: [], favourites: favouriteSeed,
}

const dot = (v?: string) => (v ? v.split(' ')[0]!.replace(/\//g, '.') : '')
/* drops the seconds of an `HH:MM:SS` stamp only — a stamp already written
   `HH:MM` (charts/captured-*.ts) keeps its minutes */
const stampOf = (date?: string, user?: string) => [date?.replace(/\//g, '.').replace(/(\d\d:\d\d):\d\d$/, '$1'), user].filter(Boolean).join('  ')

/** An export prescription, or long-term medication (tdt_medication_lt: its
    own id, dtm_start / dtm_end), as the folder's row. */
export function medFromRecord(r: MoisRecord, doses: MoisRecord[] = [], durations: MoisRecord[] = []): Med {
  const id = r.id_prescription ?? r.id_medication_lt ?? ''
  const table = r.id_medication_lt ? 'tdt_medication_lt' : 'tdt_prescription'
  /* a dose tree hangs off either table through drug_duration's object id */
  const duration = durations.find((d) => d.id_object === id && (!d.str_object || d.str_object === table))
  /* the dose lines in their own order (tdt_drug_dose.num_sequence) */
  const own = duration
    ? doses.filter((d) => d.id_drug_duration === duration.id_drug_duration)
      .map((d, i) => ({ d, i })).sort((a, b) => (Number(a.d.num_sequence) || 0) - (Number(b.d.num_sequence) || 0) || a.i - b.i).map((x) => x.d)
    : []
  const fixed = (v?: string) => (v ? Number(v).toFixed(1) : '')
  return {
    id,
    order: dot(r.dtm_order ?? r.dtm_start),
    end: dot(r.dtm_end),
    cdic: r.str_cdic ?? '',
    med: r.str_medication ?? '',
    generic: r.str_generic_name ?? '',
    atc: r.str_atc_code ?? '',
    dose: r.str_dose_freq ?? '',
    amount: r.str_amount ?? '',
    type: r.str_type ?? '',
    indic: '',
    comment: r.str_comment ?? '',
    office: r.str_office_note ?? '',
    orderBy: r.str_order_by ?? r.str_ordered_by ?? '',
    lastPrinted: r.dtm_last_printed ? r.dtm_last_printed.replace(/\//g, '.').replace(/:\d\d$/, '') : '',
    doseKind: r.str_dose_type === 'FREETEXT' ? 'F' : 'S',
    dispense: duration?.num_duration ? `${fixed(duration.num_duration)} ${duration.str_duration_units ?? ''}`.trim() : '',
    doses: own.map((d) => [fixed(d.num_dose), d.str_dose_units, d.str_route, d.str_frequency].filter(Boolean).join(' ')),
    voided: r.str_void === 'Y' ? { by: r.stp_user_modify ?? '', date: dot(r.stp_date_modify), reason: '' } : undefined,
    created: stampOf(r.stp_date_create, r.stp_user_create),
    modified: stampOf(r.stp_date_modify, r.stp_user_modify),
    encounter: r.id_encounter,
    record: r,
    workflow: r.str_workflow ?? '',
    orderById: r.str_order_by_id ? { id: r.str_order_by_id, system: r.str_order_by_id_system ?? '' } : undefined,
    partFill: r.str_partfill === 'Y',
    deliveryNotAuthorized: r.str_delivery_not_authorized === 'Y',
  }
}

/** A blank row, the way New Record starts one: today's date and the Desktop For user. */
export function blankMed(id: string): Med {
  return {
    id, order: MOIS_TODAY, end: '', cdic: '', med: '', generic: '', atc: '', dose: '', amount: '',
    type: '', indic: '', comment: '', office: '', orderBy: STAGE_USER, lastPrinted: '', doseKind: 'F',
    dispense: '', doses: [], created: `${MOIS_TODAY}  ${STAGE_USER}`, modified: '',
  }
}

/** The session store for the open chart's medication records. */
export function useMedSession(): [MedSession, (fn: (s: MedSession) => MedSession) => void] {
  const { chart } = usePatient()
  const original=tb2017CommunicationSeed(chart)??tb2017TreatmentSeed(chart)??tb2017NonTbSeed(chart)??renewal2016Seed(chart)??sourceLtmSeed(chart)??cihInjectionInitialMedication(chart)
  const currentSource=office82MedicationSeed(chart)??downtime563Meds(chart)??nhvsuc132Meds(chart)??harbourFaxMeds(chart)??harbourRefillSeeds(chart)??rxLtm263LifeSeeds(chart)??rxLtm263Seeds(chart)
  const changedRx=tb2017RxChangeSeeds(chart),creationRx=currentMarCreationRxSeed(chart)
  const dot=tb2017DotSeeds(chart),him=cihHimRxSeed(chart),sti=cihStiRxSeed(chart)
  const [session, set] = useSessionState<MedSession>(`meds:${chart}`, currentSource?{...EMPTY,rxAdded:currentSource.rx,ltmAdded:currentSource.ltm}:changedRx?{...EMPTY,rxAdded:changedRx.rx,ltmAdded:changedRx.ltm}:creationRx?{...EMPTY,rxAdded:[creationRx]}:dot.length?{...EMPTY,ltmAdded:dot}:him?{...EMPTY,rxAdded:[him]}:sti?{...EMPTY,rxAdded:[sti]}:original?{...EMPTY,ltmAdded:[original]}:EMPTY)
  useEffect(()=>{projectDowntime563Meds(chart,session);projectNhvsuc132Meds(chart,session);projectTb2017RxChangeSession(chart,session);projectRxLtm263(chart,session);projectHarbourRefillMeds(chart,session);projectHarbourFaxMeds(chart,session)},[chart,session])
  projectCurrentMarCreationRx(chart,session);projectTb2017CommunicationSession(chart,session);projectTb2017CdHubSession(chart,session);projectTb2017DotMedication(chart,session);projectTb2017TreatmentSession(chart,session);projectTb2017MedicationSession(chart,session);projectCihStiRxSession(chart,session);projectCihHimRxSession(chart,session);projectScp2017Medications(chart,session)
  return [session, (fn) => set((prev) => {const next=fn(prev);projectDowntime563Meds(chart,next);projectNhvsuc132Meds(chart,next);projectHarbourFaxMeds(chart,next);projectHarbourRefillMeds(chart,next);projectRxLtm263(chart,next);projectTb2017RxChangeSession(chart,next);projectCurrentMarCreationRx(chart,next);projectTb2017CommunicationSession(chart,next);projectTb2017CdHubSession(chart,next);projectTb2017DotMedication(chart,next);projectTb2017TreatmentSession(chart,next);projectTb2017MedicationSession(chart,next);projectCihStiRxSession(chart,next);projectCihHimRxSession(chart,next);projectScp2017Medications(chart,next);return next})]
}

/** A fresh id for a row the stage writes; never one an export uses. */
let stageSeq = 0
export const newMedId = (prefix: string) => `${prefix}-${++stageSeq}`

/** The folder's rows: what the stage added, then the export, newest first. */
export function useMedRows(mode: 'rx' | 'ltm'): Med[] {
 const {chart}=usePatient()
  const records = useNodeRecords(mode)
  const [session] = useMedSession()
  /* the dose tree hangs off the prescription through drug_duration */
  const doses = useNodeDoses()
  return useMemo(() => {
    /* Long Term rows keep an `ltm-` prefix on their id, so a session edit on
       one list never reaches the other */
    const base = records.map((r) => {
      const m = medFromRecord(r, doses.doses, doses.durations)
      return mode === 'ltm' ? { ...m, id: `ltm-${m.id}` } : m
    })
    const added = mode === 'rx' ? session.rxAdded : session.ltmAdded
    return [...added, ...base]
      .filter((m) => !session.deleted.includes(m.id))
      .map((m) => ({
        ...m,
        conditionLink: session.conditionLinks?.[medicationConditionKey(mode,m.id)] ?? m.conditionLink,
        voided: session.voided[m.id] ?? m.voided,
        end: session.ltmEnded[m.id] ?? m.end,
        lastPrinted: session.printed[m.id] ?? m.lastPrinted,
      })).sort((a,b)=>mode==='ltm'&&isRxLtm263(chart)?Number(!!a.end)-Number(!!b.end):0)
  }, [records, session, mode, doses])
}

function useNodeDoses() {
  const data = useChartExport()
  return useMemo(() => ({ doses: data?.drug_dose ?? [], durations: data?.drug_duration ?? [] }), [data])
}
