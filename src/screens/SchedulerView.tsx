import {isClericalMonth} from '../data/cih-clerical2016-month-source'
import {slide182,saveSlide182} from '../data/cih-scheduler-slide182'
import{CALL292_INLINE_KEY,call292,call292Case,beginCall292Inline,inlineCall292Rows,saveCall292Inline,commitCall292}from '../data/cih-callcentre292-source'
import{CihCallCentre292InlineCell,CihCallCentre292Dialogs,CihCallCentre292Reason,CihCallCentre292Provider}from './CihCallCentre292'
import{CALL290_INLINE_KEY,call290Inline,beginCall290Inline,inlineCall290Rows,saveCall290Inline}from '../data/cih-callcentre290-inline'
import{CihCallCentre290InlineCell,CihCallCentre290InlineDialogs,CihCallCentre290OriginalChartLookup}from './CihCallCentre290Inline'
import {call291}from '../data/cih-callcentre291-source'
import {isHistoricalResource286} from '../data/cih-historical-resource286-source'
import {call290,call290RowWritable}from '../data/cih-callcentre290-source'
import {isNhvsuc132,nhvsuc132,nhvsuc132RoomValue,draftNhvsuc132Room,commitNhvsuc132Rooms} from '../data/cih-nhvsuc132-source'
import {isPostpartumBooking,postpartumBookingRoom,draftPostpartumBookingRoom,commitPostpartumBookingRooms} from '../data/cih-postpartum-booking'
import {isMhsu266,mhsu266} from '../data/cih-mhsu266-source'
import {isHarbourNoShow,harbourNoShow,rememberHarbourNoShowStatus} from '../data/cih-harbour-noshow-source'
import {isHarbourClinical,harbourClinical,harbourClinicalRoomValue,harbourClinicalRoomDraft,commitHarbourClinicalRoom,rememberHarbourClinicalStatus} from '../data/cih-harbour-clinical-source'
import {isHarbourScheduling,harbourScheduling} from '../data/cih-harbour-scheduling-source'
import {recordLeadershipGroupScheduleSelection} from '../data/cih-leadership-group-source'
import {isMaternity257,maternity257,maternity257Directory,maternity257Draft,commitMaternity257} from '../data/cih-maternity257-source'
import { DaybookColumn } from './scheduler/DaybookColumn'
import { daySheetJobs, ALL_SHEETS } from '../data/daySheet'
import { deletionOutcomes } from '../data/encounterDeletion'
import {useEncounterSession} from '../host/encounterArea'
import {isTeladoc256,teladoc256,teladoc256Draft,commitTeladoc256} from '../data/cih-teladoc256-source'
import {TELADOC256_PROVIDER,TELADOC256_ORG} from '../data/cih-teladoc256-contract'
import {isNhvcSopSource,nhvcSopOutcomes,nhvcSopRoomDrafts,nhvcSopRoomValue,setNhvcSopRoomDraft,commitNhvcSopRooms} from '../data/cih-nhvc-sop-source'
import {isWellnessSource} from '../data/cih-wellness-source'
import {wellnessRoomDrafts,wellnessRoomValue,setWellnessRoomDraft,commitWellnessRooms,wellnessSchedulingOutcomes} from '../data/cih-wellness-scheduling'
import {cnAdmOutcomes,cnAdmSavedRows,cnAdmCopies,commitCnAdmDay} from '../data/cih-cn-adm-source'
import {isPhaseIIGroupProfile,phaseIIGroupOutcomes,phaseIIGroupRecords} from '../data/cih-phaseii-groups'
import {isBpmhScheduler,bpmhRoomValue,setBpmhRoomDraft,commitBpmhRooms,bpmhComplementRoomDrafts,bpmhComplementOutcomes} from '../data/cih-nhvc-bpmh-complements'
import {nhvcAssessmentOutcomes,nhvcAssessmentRoomDrafts,nhvcAssessmentRoomValue,setNhvcAssessmentRoomDraft,commitNhvcAssessmentRooms} from '../data/cih-nhvc-assessment-source'
import {nhvcAssessmentCase} from '../data/cih-nhvc-assessment-contract'
import {mhkScheduling,isMhkScheduling,mhkRowOnline,mhkSchedulingSnapshot} from '../data/cih-mhk-scheduling'
import {oatAppointmentOutcomes} from '../data/cih-oat-appointments'
import {cihCovidAppointments,cihCovidAppointmentOutcomes,commitCihCovidAppointments} from '../data/cih-covid-scheduler'
import {isCihFallsSource} from '../data/cih-source-measure-panels'
import {cihFallsAppointmentOutcomes,cihFallsRoomDrafts,cihFallsRoomValue,setCihFallsRoomDraft,commitCihFallsRooms} from '../data/cih-falls-scheduling'
import {isSus251Booking} from '../data/cih-programme251-sus-booking-source'
import {SUS251_BOOKING_RESOURCE} from '../data/cih-programme251-sus-booking-contract'
import { useProviderRoster, useResourceRoster } from '../data/user-account-session'
import { useScreenReport } from '../host/screen-state'
import { useEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react'
import {
  PBButton, PBCheckbox, PBCommandRow, PBDataWindow, PBInput, PBRadio,
  PBDropDownDataWindow, PBSelect, PBTextArea, PBViewHeader,
  pbSlug, usePBInstrumentation, type PBColumn, type PBCommand,
} from '../pb'
import { dotsOf } from '../data/clock'
import {
  APPOINTMENT_STATUSES, HIDDEN_BY_DEFAULT, VISIT_CODE_FILL, visitCodeRows, weekdayOf,
} from '../data/daybook'
import {
  dayRows, encounterOf, resourceRows, shiftRowsForWeek, schedulerStore, setSchedulerBridge, useSchedulerStore,
  type DayRow, type EncounterOpen,
} from '../data/schedulerStore'
import { shiftMinutes } from '../data/schedulerSetup'
import { DESKTOP_PROVIDER_DEFAULT } from '../data/session'
import { schedulerExtras, useSchedulerExtras } from '../data/schedulerExtras'
import { useWorkspaceStore } from '../data/workspaceStore'
import { useOpenWindow } from './areaWindowRegistry'
import { commitDaybookMspLoc, DaybookMspLoc } from './billing/DaybookMspLoc'
import { PatientDetailSlide } from './scheduler/PatientDetailSlide'
import { hasDueReminder } from './scheduler/EncounterOpeningReminder'
import { usePatientRoster } from '../data/patient-context'

type Appt = DayRow & Record<string, string>

/* ============================================================================
   Scheduler ▸ Provider Schedules ▸ Day Book, and its resource twin.

   Column set, row pitch and the visit-code palette are transcribed from
   `Screenshot_2024-01-02_160729.png` (MOIS v02.30.22, 1920 px, maximised);
   the v02.30.22 captures in the manual (art. 303834 `d2620a14…` /
   `a62ac8da…` / `74e88fd1…`) add the Launch Provider Virtual Room… button,
   the green LFP Time strip under the time bar, the appointment bars on the
   time bar, and `I` / `-` in every untouched flag cell.

   The two day books are one DataWindow with one column swapped: the provider
   book names the Resource, the resource book names the Provider. The field
   audit counts 24 columns on Provider Schedules ▸ Day Book (matrix rows
   1269-1292) and 22 on Resource Schedules ▸ Day Book (1299-1320) — the
   resource book stops at RP and carries no M or attachment column.

   What the day book does, from the manual:
   - View Type re-orders the columns: Provider drops Resource; Biller drops
     Room and adds `# Fees` (art. 303795).
   - The two boxes over First Name and Last Name are a jump: type and press
     Enter and the first matching patient becomes current (art. 303828).
   - Double-click (or Alt+Z) opens the appointment's Encounter Detail Window
     (art. 303845) — here only for rows on the open training chart, since
     only it has an encounter export.
   - Right-click a row: the row menu (art. 303834 `74e88fd1…`); right-click
     the blue title bar: Turn Editor - On / Save Layout / Reset Layout
     (art. 303836 `07221e59…`).
   - The time bar greys the hours outside the provider's shift (art. 303843).
   - Appt Series opens Create Appointment Series and a series row carries the
     circling glyph in the gutter (art. 3266635 `259086eb…`); Print Encounter
     opens the Print Encounter Note window (art. 303239).
   - The form's Service Location + Show Only filter the rows to that location;
     "or Show Only: AS / DS" keep only rows with that status; MSP Loc., Alias,
     Comment ("see more") and Do Not Auto-Generate a Call List are kept per
     provider and day; Open Call List opens the day's Call List (art. 303795).
     The Alias is the preceptor a resident's claims bill under (art. 304078).
   - TK / MG count the tasks and messages raised for the row's patient; a
     double-click on either opens that patient's list, with New (art.
     3268648 `e528187d…`).
   - The foot is the Patient Detail Slide (scheduler/PatientDetailSlide.tsx).
   ========================================================================= */

/* Widths are the DEV v02.31.23 day book's, read off the header separators of
   `scheduler-provider-daybook-left.png` / `-right.png` (Aug 2026, 100 %);
   the v02.30.22 manual capture art. 303834 `74e88fd1…` (taken at 125 %)
   gives the same set once divided by 1.25. The grid has four narrow "…"
   lookup columns, not one — after Chart, Visit Reason, Health Issue and
   Services — blank in the header and dotted in every row (`74e88fd1…`; the
   DEV header shows the first two as 13 px / 15 px blank cells). */
/* Code, Mode and Chart print left in their cells (Desktop 11.43.34 PM:
   "R", "DE", "3424" against the left rule); HR, MN and # stay centred. */
const identityColumns: PBColumn<Appt>[] = [
  { key: 'hr', header: 'HR', width: 23, align: 'center' },
  { key: 'mn', header: 'MN', width: 23, align: 'center' },
  { key: 'code', header: 'Code', width: 39 },
  { key: 'mode', header: 'Mode', width: 42 },
  { key: 'n', header: '#', width: 24, align: 'center' },
  { key: 'chart', header: 'Chart', width: 59 },
  { key: 'chartDots', header: '', width: 13, align: 'center', dots: true },
  { key: 'first', header: 'First Name', width: 74 },
  { key: 'last', header: 'Last Name', width: 92 },
  { key: 'reason', header: 'Visit Reason', width: 142 },
  { key: 'reasonDots', header: '', width: 15, align: 'center', dots: true },
  { key: 'loc', header: 'Service Location', width: 135 },
]

/* everything past Room runs off the right-hand edge of the pane: the audit
   could not focus a single one of these without scrolling the grid
   ("The column continues beyond the visible right edge of the shared Day Book
   grid" — MATRIX-R1311-as, MATRIX-R1320-rp). */
const flagColumns: PBColumn<Appt>[] = [
  { key: 'as', header: 'AS', width: 35, align: 'center' },
  { key: 'tk', header: 'TK', width: 21, align: 'center' },
  { key: 'mg', header: 'MG', width: 24, align: 'center' },
  { key: 'issue', header: 'Health Issue', width: 74 },
  { key: 'issueDots', header: '', width: 14, align: 'center', dots: true },
  { key: 'services', header: 'Services', width: 54 },
  { key: 'servicesDots', header: '', width: 18, align: 'center', dots: true },
  { key: 'payor', header: 'Payor', width: 49, align: 'center' },
  { key: 'ds', header: 'DS', width: 23, align: 'center' },
  { key: 'bs', header: 'BS', width: 23, align: 'center' },
  { key: 'tm', header: 'TM', width: 23, align: 'center' },
  { key: 'rp', header: 'RP', width: 27, align: 'center' },
]

/* past RP: M and the attachment clip (matrix rows 1291-1292; drawn in
   `74e88fd1…`, 21 px / 18 px at 100 %) */
const tailColumns: PBColumn<Appt>[] = [
  { key: 'm', header: 'M', width: 21, align: 'center' },
  { key: 'clip', header: '\u{1F4CE}', width: 18, align: 'center' },
]

/** the column keys in each View Type's order (art. 303795) */
function viewColumns(view: string): PBColumn<Appt>[] {
  const resource: PBColumn<Appt> = { key: 'resource', header: 'Resource', width: 76 }
  const room: PBColumn<Appt> = { key: 'room', header: 'Room', width: 58, render:row=>isNhvsuc132(row.chart)&&schedulerStore.get().added.some(a=>a.key===row.key)?<PBInput w={56} value={nhvsuc132RoomValue(row.key,row.room)} data-tutorial-id={'host.mois.field.nhvsuc132-daybook-room-'+row.hr+row.mn} onChange={e=>draftNhvsuc132Room(row.key,e.target.value)}/>:isPostpartumBooking(row.chart)&&schedulerStore.get().added.some(a=>a.key===row.key)?<PBInput w={56} value={postpartumBookingRoom(row.key,row.room)} data-tutorial-id={'host.mois.field.postpartum-booking-room-'+row.chart} onChange={e=>draftPostpartumBookingRoom(row.key,e.target.value)}/>:isHarbourClinical(row.chart)&&row.key===harbourClinical.get().appointmentKey?<PBInput w={56} value={harbourClinicalRoomValue(row.key,row.room)} data-tutorial-id='host.mois.field.harbour-daybook-room' onChange={event=>harbourClinicalRoomDraft(row.key,event.target.value)}/>:isMaternity257(row.chart)&&schedulerStore.get().added.some(e=>e.key===row.key)?<PBInput w={56} value={maternity257.get().drafts[row.key]?.room??row.room} data-tutorial-id={'host.mois.field.maternity257-room-'+row.hr+row.mn} onChange={event=>maternity257Draft(row.key,{room:event.target.value})}/>:isTeladoc256(row.chart)&&schedulerStore.get().added.some(e=>e.key===row.key)?<PBInput w={56} value={teladoc256.get().drafts[row.key]?.room??row.room} data-tutorial-id='host.mois.field.teladoc256-daybook-room' onChange={event=>teladoc256Draft(row.key,{room:event.target.value})}/>:isNhvcSopSource(row.chart)&&schedulerStore.get().added.some(entry=>entry.key===row.key)?<PBInput w={56} value={nhvcSopRoomValue(row.key,row.room)} data-tutorial-id={`host.mois.field.nhvc-sop-daybook-room-${row.hr}${row.mn}`} onChange={e=>setNhvcSopRoomDraft(row.key,e.target.value)}/>:isWellnessSource(row.chart)&&schedulerStore.get().added.some(entry=>entry.key===row.key)?<PBInput w={56} value={wellnessRoomValue(row.key,row.room)} data-tutorial-id={`host.mois.field.wellness-daybook-room-${row.hr}${row.mn}`} onChange={e=>setWellnessRoomDraft(row.key,e.target.value)}/>:isBpmhScheduler(row.chart)&&schedulerStore.get().added.some(entry=>entry.key===row.key)?<PBInput w={56} value={bpmhRoomValue(row.key,row.room)} data-tutorial-id={`host.mois.field.bpmh-daybook-room-${row.hr}${row.mn}`} onChange={e=>setBpmhRoomDraft(row.key,e.target.value)}/>:isCihFallsSource(row.chart)&&schedulerStore.get().added.some(entry=>entry.key===row.key)?<PBInput w={56} value={cihFallsRoomValue(row.key,row.room)} data-tutorial-id={`host.mois.field.cih-falls-daybook-room-${row.hr}${row.mn}`} onChange={e=>setCihFallsRoomDraft(row.key,e.target.value)}/>:nhvcAssessmentCase(row.chart)&&schedulerStore.get().added.some(entry=>entry.key===row.key)?<PBInput w={56} value={nhvcAssessmentRoomValue(row.key,row.room)} data-tutorial-id={`host.mois.field.nhvc-assessment-daybook-room-${row.hr}${row.mn}`} onChange={e=>setNhvcAssessmentRoomDraft(row.key,e.target.value)}/>:row.room }
  const fees: PBColumn<Appt> = { key: 'fees', header: '# Fees', width: 44, align: 'center' }
  if (view === 'Provider') return [...identityColumns, room, ...flagColumns, ...tailColumns]
  if (view === 'Biller') {
    const flags = [...flagColumns]
    flags.splice(flags.findIndex((c) => c.key === 'servicesDots') + 1, 0, fees)
    return [...identityColumns, resource, ...flags, ...tailColumns]
  }
  return [...identityColumns, resource, room, ...flagColumns, ...tailColumns]
}

/* The cells a lesson rings carry their own anchors: a day-book row is wider
   than the window, and the tutorial player will not ring an anchor it cannot
   fully contain. `minHeight` is load-bearing — an empty span collapses to
   0 px and driver.js then rings a box 0 px tall. */
const ANCHORED = ['services', 'bs', 'ds', 'issue', 'chart', 'first', 'last']

function decorate(
  cols: PBColumn<Appt>[],
  shown: { row: Appt; i: number }[],
  current: number,
  onStatus: (i: number, code: string) => void,
  onIssueDots: () => void,
  onReasonDots: () => void,
  onMhkChartDots?: (row:Appt)=>void,
): PBColumn<Appt>[] {
  return cols.map((c) => {
    if(call292.get().active&&shown.some(({row})=>row.key===CALL292_INLINE_KEY)){const prior=c.render;return {...c,render:(row:Appt,n:number)=>row.key===CALL292_INLINE_KEY?<CihCallCentre292InlineCell column={c.key}/>:prior?prior(row,n):row[c.key]}}
    if(c.key==='reason'&&call292.get().enabled)return {...c,render:(row:Appt)=>row.key===call292.get().originalKey?<CihCallCentre292Reason/>:row.reason}
    const originalRender=c.render;const inlineRender=(row:Appt,n:number)=>row.key===CALL290_INLINE_KEY?<CihCallCentre290InlineCell column={c.key}/>:originalRender?originalRender(row,n):row[c.key];
    if(call290Inline.get().active&&shown.some(({row})=>row.key===CALL290_INLINE_KEY))return {...c,render:inlineRender};
    if(c.key==='chartDots'&&call290.get().enabled)return {...c,render:(row:Appt)=>row.key===call290.get().originalKey?<CihCallCentre290OriginalChartLookup/>:'…'}
    if(c.key==='reason')return {...c,render:(row:Appt,n:number)=>row.chart==='900223'&&n===current?<PBInput w="100%" value={row.reason} data-tutorial-id="host.mois.field.cn-adm-daybook-reason" onChange={e=>schedulerStore.setReason(row.key,e.target.value)}/>:row.reason}

    if(isMhkScheduling()&&c.key==='chartDots')return {...c,render:(row:Appt)=>mhkRowOnline(row.key)?<span title="Remove from Online Schedule before booking this published slot." data-tutorial-id={`host.mois.field.mhk-published-blocked-${row.hr}${row.mn}`}> </span>:<button className="pb-dw__dots" data-tutorial-id={`host.mois.lookup.mhk-slot-chart-${row.hr}${row.mn}`} onClick={()=>{onMhkChartDots?.(row)}}>…</button>}
    if(isMhkScheduling()&&c.key==='hr')return {...c,render:(row:Appt)=><span title={mhkRowOnline(row.key)?'myhealthkey — published local slot':undefined}>{row.hr}{mhkRowOnline(row.key)?<small style={{color:'#087e8b',marginLeft:2}}>◆</small>:null}</span>}
    if (c.key === 'code') return { ...c, render: (row: Appt, n: number) => n !== current ? row.code :
      <PBSelect w="100%" options={[...new Set([...Object.keys(VISIT_CODE_FILL), ...visitCodeRows.map(item => item.code), 'X', 'T'])]}
        value={row.code} data-tutorial-id={`host.mois.field.daybook-code-${row.hr}${row.mn}`}
        onChange={event => schedulerStore.correctRow(row.key, { code: event.target.value })} /> }
    if (['chart', 'first', 'last'].includes(c.key)) return { ...c, render: (row: Appt, n: number) =>
      <span data-tutorial-id={`host.mois.cell.${c.key}-${row.hr}${row.mn}`} style={{ display: 'block', minHeight: '1em' }}>
        {n !== current ? String(row[c.key] ?? '') : <PBInput w="100%" value={String(row[c.key] ?? '')} readOnly={!call290RowWritable(row.key)||c.key==='chart'}
          onChange={event=>{if(call290RowWritable(row.key)&&(c.key==='first'||c.key==='last'))schedulerStore.correctRow(row.key,{[c.key]:event.target.value})}}
          data-tutorial-id={`host.mois.field.daybook-${c.key}-${row.hr}${row.mn}`}
          style={{ border: 0, background: 'transparent', padding: 0, height: 16, color: 'inherit' }}
          onKeyDown={event => { if (event.key === 'Delete') { event.preventDefault(); schedulerStore.correctRow(row.key, { [c.key]: '' }) } }} />}
      </span> }
    if (c.key === 'as') {
      return {
        ...c,
        render: (row: Appt, n: number) => {
          const i = shown[n]?.i ?? n
          return (
            <span data-tutorial-id={`host.mois.as.${row.hr}${row.mn}`} style={{ display: 'block', minHeight: '1em' }}>
              {n !== current ? row.as : (
                /* the AS cell turns into a drop-down when its row is current
                   (art. 303827, `qu/8876/image.png`) */
                <PBDropDownDataWindow
                  key={i}
                  w="100%"
                  value={row.as}
                  tutorialId={`host.mois.field.appt-status-${row.hr}${row.mn}`}
                  display="code"
                  columns={[
                    { key: 'code', header: 'Code', width: 46 },
                    { key: 'label', header: 'Description', width: 140 },
                  ]}
                  rows={APPOINTMENT_STATUSES}
                  onSelect={(r) => onStatus(i, String(r.code))}
                />
              )}
            </span>
          )
        },
      }
    }
    if (c.key === 'issueDots') {
      return {
        ...c,
        render: (row: Appt, n: number) => (n === current
          ? <button className="pb-dw__dots" data-tutorial-id={`host.mois.lookup.issue-${row.hr}${row.mn}`} onClick={onIssueDots}>…</button>
          : '…'),
      }
    }
    /* the Visit Reason "…" on the current row opens the Visit Reason Code
       List (Desktop 11.43.39 PM) */
    if (c.key === 'reasonDots') {
      return {
        ...c,
        render: (row: Appt, n: number) => (n === current
          /* painted as the plain "…" the other rows carry, not a face */
          ? <span role="button" tabIndex={-1} style={{ display: 'block', cursor: 'default' }} data-tutorial-id={`host.mois.lookup.reason-${row.hr}${row.mn}`} onClick={onReasonDots}>…</span>
          : '…'),
      }
    }
    if (ANCHORED.includes(c.key)) {
      return {
        ...c,
        render: (row: Appt) => (
          <span data-tutorial-id={`host.mois.cell.${c.key}-${row.hr}${row.mn}`} style={{ display: 'block', minHeight: '1em' }}>
            {String(row[c.key] ?? '')}
          </span>
        ),
      }
    }
    return c
  })
}

/* the resource book's header (`scheduler-resource-daybook-left.png`) carries
   the Chart and Visit Reason "…" columns too, and a 77 px Provider */
const resourceColumns: PBColumn<Appt>[] = [
  ...identityColumns,
  { key: 'provider', header: 'Provider', width: 77,render:row=>isMaternity257(row.chart)&&schedulerStore.get().added.some(e=>e.key===row.key)?<PBSelect w={75} options={maternity257Directory(row.chart).filter(r=>r.kind==='role'||r.name.startsWith('TRAINING MATERNITY')).map(r=>r.name)} value={maternity257.get().drafts[row.key]?.provider??row.provider??''} data-tutorial-id={'host.mois.field.maternity257-provider-'+row.hr+row.mn} onChange={event=>maternity257Draft(row.key,{provider:event.target.value})}/>:isTeladoc256(row.chart)&&schedulerStore.get().added.some(e=>e.key===row.key)?<PBSelect w={75} options={[TELADOC256_ORG,TELADOC256_PROVIDER]} value={teladoc256.get().drafts[row.key]?.provider??row.provider??''} data-tutorial-id='host.mois.field.teladoc256-daybook-provider' onChange={event=>teladoc256Draft(row.key,{provider:event.target.value})}/>:row.provider },
  { key: 'room', header: 'Room', width: 58, render:row=>isNhvsuc132(row.chart)&&schedulerStore.get().added.some(a=>a.key===row.key)?<PBInput w={56} value={nhvsuc132RoomValue(row.key,row.room)} data-tutorial-id={'host.mois.field.nhvsuc132-daybook-room-'+row.hr+row.mn} onChange={e=>draftNhvsuc132Room(row.key,e.target.value)}/>:isPostpartumBooking(row.chart)&&schedulerStore.get().added.some(a=>a.key===row.key)?<PBInput w={56} value={postpartumBookingRoom(row.key,row.room)} data-tutorial-id={'host.mois.field.postpartum-booking-room-'+row.chart} onChange={e=>draftPostpartumBookingRoom(row.key,e.target.value)}/>:isHarbourClinical(row.chart)&&row.key===harbourClinical.get().appointmentKey?<PBInput w={56} value={harbourClinicalRoomValue(row.key,row.room)} data-tutorial-id='host.mois.field.harbour-daybook-room' onChange={event=>harbourClinicalRoomDraft(row.key,event.target.value)}/>:isMaternity257(row.chart)&&schedulerStore.get().added.some(e=>e.key===row.key)?<PBInput w={56} value={maternity257.get().drafts[row.key]?.room??row.room} data-tutorial-id={'host.mois.field.maternity257-room-'+row.hr+row.mn} onChange={event=>maternity257Draft(row.key,{room:event.target.value})}/>:isTeladoc256(row.chart)&&schedulerStore.get().added.some(e=>e.key===row.key)?<PBInput w={56} value={teladoc256.get().drafts[row.key]?.room??row.room} data-tutorial-id='host.mois.field.teladoc256-daybook-room' onChange={event=>teladoc256Draft(row.key,{room:event.target.value})}/>:isNhvcSopSource(row.chart)&&schedulerStore.get().added.some(entry=>entry.key===row.key)?<PBInput w={56} value={nhvcSopRoomValue(row.key,row.room)} data-tutorial-id={`host.mois.field.nhvc-sop-daybook-room-${row.hr}${row.mn}`} onChange={e=>setNhvcSopRoomDraft(row.key,e.target.value)}/>:isWellnessSource(row.chart)&&schedulerStore.get().added.some(entry=>entry.key===row.key)?<PBInput w={56} value={wellnessRoomValue(row.key,row.room)} data-tutorial-id={`host.mois.field.wellness-daybook-room-${row.hr}${row.mn}`} onChange={e=>setWellnessRoomDraft(row.key,e.target.value)}/>:row.room },
  ...flagColumns.filter((c) => c.key !== 'issueDots' && c.key !== 'servicesDots'),
]

/* the circling glyph a series row carries in the gutter */
const SeriesGlyph = () => (
  <svg width="11" height="11" viewBox="0 0 11 11" aria-label="series">
    <path d="M9 5.5a3.5 3.5 0 1 1-1-2.5" fill="none" stroke="#1f3f7a" strokeWidth="1.4" />
    <path d="M8.2 1.2v2.4h-2.4" fill="none" stroke="#1f3f7a" strokeWidth="1.4" />
  </svg>
)

/* The time bar, from the 2026-10-02 / 10-03 TRAINING captures (Desktop
   11.43.34 PM, 12.05.07–12.05.34 AM; ≈1.13× CSS px): a sunken white strip
   56 px deep holding the whole day at a fixed 63 px an hour — 0:00 is the
   first cell (12.05.16) — that opens scrolled to about 7:27, so 7:00 is cut
   at the left edge and 8:00 is the first whole hour. Each hour is ruled at
   its left edge top to bottom, its label bold and centred over a solid grey
   half-hour rule, with dotted quarter-hour rules either side. The two Scroll
   buttons pan this strip, not the grid (12.05.07 → 12.05.16 move the hours
   while the grid stays put); the grid has its own scroll bar.
   INFERRED: the strip ends at 23:00 (no capture scrolls past 21:00), and the
   Scroll step is 56 px, the one consecutive pair (12.05.26 → 12.05.34). */
const HOURS = Array.from({ length: 24 }, (_, i) => i)
const HOUR_W = 63
/** the day-book form's three option columns */
const COL3 = 82
const TIMEBAR_OPEN = Math.round(7.45 * HOUR_W)
const TIMEBAR_STEP = 56

/* Scoped rules the kit has no prop for (kit-prop candidates): the time bar's
   rules, the warm-grey scroll strip and the 70 px gap before the count. */
const DAYBOOK_CSS = `
.sch-timebar { position: relative; flex: none; height: 57px; box-sizing: border-box; overflow: hidden; background: #fff;
  border-top: 2px solid #808080; border-bottom: 1px solid #8a8a8a; box-shadow: inset 0 1px 0 #b4b4b4; }
.sch-timebar__track { position: relative; display: flex; height: 100%; width: ${24 * HOUR_W}px; }
.sch-timebar__hour { position: relative; flex: none; width: ${HOUR_W}px; height: 100%; border-left: 1px solid #2d2d2d;
  box-sizing: border-box; font-size: 11px; font-weight: 700; text-align: center; padding-top: 3px; }
.sch-timebar__rule { position: absolute; top: 16px; bottom: 0; width: 0; }
.sch-timebar__rule--half { left: 50%; border-left: 1px solid #e0e0e0; }
.sch-timebar__rule--quarter { border-left: 1px dotted #d0d0d0; }
.sch-daybook-scroll.pb-scrollrow { background: #dcd7d2; min-height: 22px; }
.sch-daybook-meta { font-size: 16px; font-weight: 400; letter-spacing: 0.8px; margin-left: 46px; }
`

/* The day the training day book opens on, and the moves the manual's "How to
   Change the Date on the Day Book" lists: F7/F8 a day either way, Page
   Up/Page Down a week, and Today back to the start. */
const DAYBOOK_EPOCH = new Date(2026, 7, 11)
const DAYBOOK_MOVES = { 'prev-week': -7, 'prev-day': -1, today: 0, 'next-day': 1, 'next-week': 7 } as const
export type DaybookMove = keyof typeof DAYBOOK_MOVES

export function daybookDate(offset: number): Date {
  const d = new Date(DAYBOOK_EPOCH)
  d.setDate(d.getDate() + offset)
  return d
}

/** `2026.08.11`, the way the Date field prints it. */
export function daybookStamp(offset: number): string {
  return dotsOf(daybookDate(offset))
}

/** Where a move lands, so the frame can hold the offset rather than a date. */
export function daybookOffsetAfter(offset: number, move: DaybookMove): number {
  return move === 'today' ? 0 : offset + DAYBOOK_MOVES[move]
}

/* PowerBuilder glues the weekday straight onto the date with a space —
   "Tuesday Aug 11, 2026", not the comma `Intl` puts after a long weekday. */
const LONG = new Intl.DateTimeFormat('en-CA', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
const SHORT = new Intl.DateTimeFormat('en-CA', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })
const pbDate = (f: Intl.DateTimeFormat, d: Date) => f.format(d).replace(', ', ' ')

export function SchedulerView({
  mode = 'provider', offset = 0, onMove,onDate, provider = DESKTOP_PROVIDER_DEFAULT, onProvider,
  apptRow = 0, onApptRow, onApptStatus, chart, onOpenEncounter, onOpenNode,
}: {
  mode?: 'provider' | 'resource'
  /** days from the day book's opening day; the frame owns it */
  offset?: number
  onMove?: (move: DaybookMove) => void
  /** Source18285381 manual Date/F4 calendar selection. */
  onDate?: (offset:number)=>void
  /** whose day book this is; the frame owns it so a lesson can check it */
  provider?: string
  onProvider?: (provider: string) => void
  /** the day book's current row — an index into the whole day, before Hide
      Status — which the frame owns so a lesson can check it */
  apptRow?: number
  onApptRow?: (row: number) => void
  /** kept for the frame's own AS handling; the store is what records it */
  onApptStatus?: (row: number, code: string) => void
  /** the chart the frame has open: the only one whose encounters can open */
  chart?: string
  onOpenEncounter?: (row: EncounterOpen, origin?: { appointment: string }) => void
  onOpenNode?: (node: string) => void
  /** @deprecated — booking, billing and statuses live in data/schedulerStore */
  apptStatuses?: unknown; booked?: unknown; billedRows?: unknown; onBill?: unknown; onNewAppt?: unknown
}) {
  const [enteredDate,setEnteredDate]=useState(daybookStamp(offset))
  const datePicker=useRef<HTMLInputElement>(null)
  useEffect(()=>setEnteredDate(daybookStamp(offset)),[offset])
  const chooseDate=(value:string)=>{const normal=value.replaceAll('-','.');setEnteredDate(normal);if(!/^\d{4}\.\d{2}\.\d{2}$/.test(normal))return;const [year,month,day]=normal.split('.').map(Number);const date=new Date(year!,month!-1,day!);if(date.getFullYear()!==year||date.getMonth()+1!==month||date.getDate()!==day)return;onDate?.(Math.round((Date.UTC(year!,month!-1,day!)-Date.UTC(2026,7,11))/86400000))}
  const sched = useSchedulerStore()
  cnAdmSavedRows.use()
  cnAdmCopies.use()
  useScreenReport(cnAdmOutcomes(chart??''))
  mhkScheduling.use()
  useScreenReport(mhkSchedulingSnapshot())
  useScreenReport(oatAppointmentOutcomes(chart??''))
  cihCovidAppointments.use()
  useScreenReport(['900171','900191'].includes(chart??'')?cihCovidAppointmentOutcomes(sched,chart):{})
  const teladocEncounterArea=useEncounterSession();teladoc256.use();maternity257.use();wellnessRoomDrafts.use()
  useScreenReport(wellnessSchedulingOutcomes(chart??''))
  // Keep the controlled Room cell in sync while the learner types, before Save.
  harbourClinical.use()
  nhvsuc132.use();cihFallsRoomDrafts.use()
  bpmhComplementRoomDrafts.use()
  useScreenReport(bpmhComplementOutcomes(chart??''))
  nhvcAssessmentRoomDrafts.use();nhvcSopRoomDrafts.use();useScreenReport(nhvcSopOutcomes(chart??''))
  useScreenReport(nhvcAssessmentOutcomes(chart??''))
  const extras = useSchedulerExtras()
  const ws = useWorkspaceStore()
  const openWindow = useOpenWindow()
  const roster = usePatientRoster()
  const [view, setView] = useState('Scheduler')
  const [hide, setHide] = useState({ noshow: !(call290.get().enabled||call291.get().enabled||(call292.get().enabled&&call292Case()?.mode!=='create')), rebooked: !(call290.get().enabled||call291.get().enabled||(call292.get().enabled&&call292Case()?.mode!=='create')), cancelled: !(call290.get().enabled||call291.get().enabled||(call292.get().enabled&&call292Case()?.mode!=='create')), discharged: false })
  const daybookProviders = useProviderRoster(chart)
  useScreenReport(phaseIIGroupOutcomes())
  const resources = useResourceRoster(chart)
  const [resource, setResource] = useState('1')
  const [jump, setJump] = useState({ first: '', last: '' })
  /* or Show Only: AS / DS */
  const [only, setOnly] = useState({ as: '', ds: '' })
  /* the column the editor has picked up (art. 303837: "The column will
     highlight black") */
  const [picked, setPicked] = useState<string | null>(null)
  const dragging = useRef<string | null>(null)
  const [sizing, setSizing] = useState<{ column: string; width: number } | null>(null)
  const order = sched.columns
  const gridRef = useRef<HTMLDivElement>(null)
  const isResource = mode === 'resource'
  const host = usePBInstrumentation()

  const earlyInline=call292.use();const callInline=call290Inline.use()
  const all: Appt[] = useMemo(
    () => (isResource ? resourceRows(resource, offset) : [...inlineCall292Rows(provider,offset),...inlineCall290Rows(provider,offset),...dayRows(sched, provider, offset)]) as Appt[],
    [isResource, resource, offset, sched, provider,callInline,earlyInline],
  )
  const hidden = (code: string) => (
    (code === 'N' && hide.noshow) || (code === 'R' && hide.rebooked)
    || (code === 'C' && hide.cancelled) || (code === 'D' && hide.discharged)
  )
  const locOnly = !isResource && extras.showOnly && extras.serviceLocation
  const shown = all
    .map((row, i) => ({ row, i }))
    .filter(({ row }) => !hidden(row.as))
    .filter(({ row }) => !locOnly || row.loc === extras.serviceLocation)
    .filter(({ row }) => isResource || !only.as.trim() || row.as === only.as.trim().toUpperCase())
    .filter(({ row }) => isResource || !only.ds.trim() || row.ds === only.ds.trim().toUpperCase())
  const count = shown.length
  const curRow = Math.max(0, shown.findIndex(({ i }) => i === apptRow))
  const current = shown[curRow]?.row
  const day = daybookDate(offset)

  /* the menus and the Scheduler windows act on the current appointment */
  useEffect(() => {
    if (isResource) return
    if (current) {schedulerStore.setCurrent(provider, offset, current.key);recordLeadershipGroupScheduleSelection(provider,current.key)}
  }, [isResource, provider, offset, current?.key])
  useEffect(() => {
    if (isResource) return
    setSchedulerBridge({
      chart,
      openEncounter: onOpenEncounter,
      openNode: onOpenNode,
      showDay: (to, off) => {
        onProvider?.(to)
        if (off === 0) { onMove?.('today'); return }
        for (let d = offset; d !== off; d += off > offset ? 1 : -1) onMove?.(off > offset ? 'next-day' : 'prev-day')
      },
    })
  }, [isResource, chart, onOpenEncounter, onOpenNode, onProvider, onMove, offset])

  const setStatus = (i: number, code: string) => {
    const key = all[i]?.key
    if (code === 'C' && key && extras.seriesOf[key]) { openWindow('cancel-recurring-appointment', { key }); return }
    schedulerStore.setStatus(provider, offset, i, code)
    rememberHarbourClinicalStatus(chart??'',key,code)
    rememberHarbourNoShowStatus(chart??'',key,code)
    onApptRow?.(i)
    onApptStatus?.(i, code)
  }

  const openEncounter = (row: Appt | undefined) => {
    const enc = encounterOf(row, offset, chart ?? '')
    if (!enc || !row) return
    schedulerStore.openedEncounter(row.key)
    onOpenEncounter?.(enc, { appointment: `${row.hr}${row.mn}` })
    /* a chart with a reminder due greets the Encounter Detail Window with
       "Reminder: Opening Encounter Detail" (Drive Mois 2026-09-21 4.38.59 PM;
       Desktop 2026-10-02 11.43.48 PM) — scheduler/EncounterOpeningReminder */
    if (row.chart && hasDueReminder(roster, row.chart)) openWindow('encounter-opening-reminder', { chart: row.chart })
  }

  const moveButton = (move: DaybookMove, label: string, width?: number) => (
    <PBButton
      size={width ? 'sm' : undefined}
      style={width ? { width } : { flex: '1 1 auto', minWidth: 0 }}
      data-tutorial-id={host?.anchor('daybook', move)}
      onClick={() => { host?.report('daybook', { move }); onMove?.(move) }}
    >
      {label}
    </PBButton>
  )

  /* the jump: Enter lands on the first patient whose name starts with it */
  const jumpTo = (field: 'first' | 'last', value: string) => {
    const want = value.trim().toUpperCase()
    if (!want) return
    const hit = shown.find(({ row }) => String(row[field]).toUpperCase().startsWith(want))
    if (hit) onApptRow?.(hit.i)
  }

  /* < Scroll < / > Scroll > pan the time bar an hour-ish at a time */
  const timeRef = useRef<HTMLDivElement>(null)
  useEffect(() => { if (timeRef.current) timeRef.current.scrollLeft = TIMEBAR_OPEN }, [])
  const scroll = (dir: -1 | 1) => {
    const el = timeRef.current
    if (el) el.scrollLeft += dir * TIMEBAR_STEP
  }

  /* right-click: a row takes the current row and drops its menu; the blue
     title bar drops the editor's */
  const onContextMenu = (e: ReactMouseEvent) => {
    if (isResource) return
    const target = e.target as HTMLElement
    e.preventDefault()
    const at = { x: e.clientX, y: e.clientY }
    if (target.closest('thead')) {
      const heading = target.closest('th')?.querySelector('[data-tutorial-id^="host.mois.field.daybook-heading-"]')
      const field = heading?.getAttribute('data-tutorial-id')?.split('.').pop()
      if (field && e.nativeEvent.isTrusted) host?.report('rightClickField', { field })
      openWindow('daybook-header-menu', at)
      return
    }
    const tr = target.closest('tbody tr')
    if (!tr) return
    const n = [...(tr.parentElement?.children ?? [])].indexOf(tr)
    const hit = shown[n]
    if (hit) onApptRow?.(hit.i)
    openWindow('daybook-row-menu', at)
  }

  /* the editor: click a heading to pick it up, drag it onto another */
  const baseCols = viewColumns(view)
  const ordered = order
    ? [...baseCols].sort((x, y) => (order.indexOf(x.key) + 1 || 999) - (order.indexOf(y.key) + 1 || 999))
    : baseCols
  const editable = sched.editor && !isResource
  const move = (column: string, before: string) => {
    const keys = ordered.map(c => c.key)
    if (!editable || column === before || !keys.includes(column) || !keys.includes(before)) return
    keys.splice(keys.indexOf(column), 1)
    keys.splice(keys.indexOf(before), 0, column)
    schedulerStore.setColumns(keys)
    host?.report('daybookColumn', { column, change: 'move', before })
  }
  const headed = ordered.map((c, i) => {
    if (!c.header) return c
    const width = sizing?.column === c.key ? sizing.width : sched.widths[c.key] ?? Number(c.width)
    return { ...c, width, header: (
      <DaybookColumn column={c.key} label={c.header} width={width} editable={editable}
        dragging={dragging} preview={width => setSizing(width === null ? null : { column: c.key, width })}
        active={picked === c.key} select={() => setPicked(c.key)} move={move} previous={ordered[i - 1]?.key} />
    ) }
  })
  const jobs = daySheetJobs.use()
  const reasonWidth = sched.widths.reason
  const lastFirst = headed.findIndex(c => c.key === 'last') + 1 === headed.findIndex(c => c.key === 'first')
  const saved = sched.savedLayout
  useScreenReport(isResource ? {} : {
    daybookReasonWider: Number(reasonWidth) >= 162,
    daybookLastFirst: lastFirst,
    daybookLayoutRetained: !!saved && sched.layout === 'saved' && saved.widths.reason === reasonWidth &&
      lastFirst && saved.columns?.indexOf('last') === headed.findIndex(c => c.key === 'last'),
    daySheetJobs: jobs.length,
    daySheetAllPrinted: jobs.some(job => job.menu === ALL_SHEETS && job.date === '2026.08.11'),
  })
  useEffect(() => { if (!sched.editor) { setPicked(null); setSizing(null); dragging.current = null } }, [sched.editor])

  /* TK / MG: what this session raised for the row's patient, over the
     training count; a double-click opens that patient's list (3268648) */
  const countFor = (row: Appt, kind: 'tk' | 'mg') => {
    const list = kind === 'tk' ? ws.tasks : ws.messages
    const n = list.filter((t) => (row.chart ? t.chart === row.chart : t.patient === `${row.last}, ${row.first}`)).length
    const base = Number(row[kind]) || 0
    return n + base ? String(n + base) : '-'
  }
  const itemCell = (kind: 'tk' | 'mg') => (row: Appt) => (
    <span
      data-tutorial-id={`host.mois.cell.${kind}-${row.hr}${row.mn}`}
      style={{ display: 'block', minHeight: '1em' }}
      onDoubleClick={(e) => {
        e.stopPropagation()
        host?.report('command', { command: `daybook-${kind}` })
        openWindow(kind === 'tk' ? 'appointment-tasks' : 'appointment-messages', { chart: row.chart, patient: `${row.last}, ${row.first}` })
      }}
    >
      {countFor(row, kind)}
    </span>
  )
  const withItems = (cols: PBColumn<Appt>[]) => cols.map((c) => (c.key === 'tk' || c.key === 'mg' ? { ...c, render: itemCell(c.key) } : c))
  const columns = isResource
    ? resourceColumns
    : withItems(decorate(headed, shown, curRow, setStatus, () => {
      host?.report('openUtility', { window: 'daybook-health-issue' })
      openWindow('daybook-health-issue')
    }, () => {
      host?.report('openUtility', { window: 'daybook-visit-reason' })
      openWindow('daybook-visit-reason')
    },row=>{const hit=shown.find(entry=>entry.row.key===row.key);if(hit)onApptRow?.(hit.i);schedulerStore.setCurrent(provider,offset,row.key);host?.report('lookup',{field:'mhk-slot-chart-'+row.hr+row.mn});openWindow('cih-mhk-published-chart')}))
  const form = schedulerExtras.daybookForm(provider, offset)
  useScreenReport({
    ...deletionOutcomes(teladocEncounterArea.session, sched),
    hideCancelledAppointments: hide.cancelled,
    hideNoShowAppointments: hide.noshow,
    daybookSearchReady: jump.last.trim().toUpperCase() === 'RAO',
    daybookPracticeAlias: form.alias === 'BEARDWOOD, WALTER',
    daybookAliasEmpty: !form.alias,
  })
  useScreenReport({clericalMonthDaybookDate:isClericalMonth(chart??'')?daybookStamp(offset):'',clericalMonthDaybookProvider:isClericalMonth(chart??'')?provider:'',cihOrderWorkflowSchedulerAppointmentVisible:!!current&&current.chart==='900129'&&current.reason==='INITIAL ASSESSMENT — FICTIONAL SUPPLIED BOOKING'&&provider==='BEARDWOOD, WALTER'&&sched.added.some(entry=>entry.key===current.key&&entry.kind==='booked'&&entry.offset===offset),...cihFallsAppointmentOutcomes('900126'), daybookAliasPresent: Boolean(form.alias), resource: isResource ? pbSlug(resource) : null, resourceAppointments: isResource ? all.length : 0, savedSeries: extras.series.length, groupSeries: extras.series.filter((series) => series.kind === 'group').length, seriesLast: extras.last, activeSeriesAppointments: extras.series.flatMap(series => series.keys).filter(key => !sched.removed.includes(key)).length, seriesProvider: extras.series[0] ? pbSlug(extras.series[0].provider) : '', seriesTime: extras.series[0] ? `${extras.series[0].hr}${extras.series[0].mn}` : '', cancelledSeriesAppointments: sched.added.filter(item => extras.seriesOf[item.key] && sched.statuses[item.key] === 'C').length })
  const setForm = (patch: Parameters<typeof schedulerExtras.setDaybookForm>[2]) => schedulerExtras.setDaybookForm(provider, offset, patch)
  const LOCATIONS = ['', ...new Set([...all.map((r) => r.loc), ...daybookProviders.map((p) => p.loc)].filter((location): location is string => typeof location === 'string' && location.length > 0))]

  /* the time bar: shift hours clear, the rest grey, and a bar per booking */
  const shifts = isResource ? [] : shiftMinutes(shiftRowsForWeek(sched,offset-((weekdayOf(offset)+6)%7)), provider, weekdayOf(offset))
  const offShift = (h: number) => shifts.length > 0 && !shifts.some(([a, b]) => h * 60 >= a && h * 60 < b)

  /* the resource book's six are the provider book's first six, in the same
     order (`scheduler-resource-daybook-left.png`) */
  const commands: PBCommand[] = isResource
    ? [
      { label: 'New Appt', onClick: () => openWindow('new-appointment',isHistoricalResource286(chart??'')?{historicalResource2016:'1',resource}:chart==='900223'?{provider,date:daybookStamp(offset)}:undefined) },
      { label: 'Appt Series', onClick: () => openWindow('appointment-series', { kind: 'patient' }) },
      { label: 'Save',onClick:isHarbourClinical(chart??'')?()=>{commitHarbourClinicalRoom();schedulerStore.saveDay(provider,offset)}:isMaternity257(chart??'')?()=>{commitMaternity257(teladocEncounterArea.update);schedulerStore.saveDay(provider,offset)}:isTeladoc256(chart??'')?()=>{commitTeladoc256(teladocEncounterArea.update);schedulerStore.saveDay(provider,offset)}:isWellnessSource(chart??'')?()=>{commitWellnessRooms(chart??'');schedulerStore.saveDay(provider,offset)}:undefined }, { label: 'Delete Appt' }, { label: 'Undo' }, { label: 'Refresh' },
    ]
    : [
      { label: 'New Appt', onClick: () => {if(call292.get().enabled)beginCall292Inline(provider,daybookStamp(offset));else if(call290.get().enabled)beginCall290Inline(provider,daybookStamp(offset));else openWindow('new-appointment',chart==='900223'?{provider,date:daybookStamp(offset)}:undefined)} },
      { label: 'Appt Series', onClick: () => openWindow('appointment-series', { kind: 'patient' }) },
      { label: 'Save', onClick: () => {
        if(slide182.get().enabled&&!saveSlide182(chart??'',provider,offset))return
        if(call292.get().active){saveCall292Inline(teladocEncounterArea.session,teladocEncounterArea.update);return}
        if(call292.get().enabled)commitCall292(provider,offset)
        if(call290Inline.get().active){saveCall290Inline(teladocEncounterArea.session,teladocEncounterArea.update);return}
        commitHarbourClinicalRoom()
        commitPostpartumBookingRooms(chart??'',provider,offset)
        commitMaternity257(teladocEncounterArea.update);commitTeladoc256(teladocEncounterArea.update);commitWellnessRooms(chart??'')
        commitDaybookMspLoc()
        commitNhvsuc132Rooms(chart??'',provider,offset)
        commitCihFallsRooms('900126',provider,offset)
        commitBpmhRooms(chart??'',provider,offset)
        commitNhvcAssessmentRooms(chart??'',provider,offset);commitNhvcSopRooms(chart??'',provider,offset)
        schedulerStore.saveDay(provider, offset)
        commitCnAdmDay(chart??'',provider,offset)
        if(['900171','900191'].includes(chart??''))commitCihCovidAppointments(schedulerStore.get(),provider,offset,chart)
      } },
      { label: 'Delete Appt', disabled: !current, onClick: () => openWindow('delete-appointment') },
      { label: 'Undo' },
      { label: 'Refresh' },
      { label: 'Print List', onClick: () => openWindow('print-current-daybook') },
      { label: 'Print Encounter', width: 81, disabled: !current, onClick: () => openWindow('scheduler-print-encounter') },
      { label: 'MSP Bill', onClick: () => { if (current) schedulerStore.bill(current.key) } },
      { label: 'Pre-Slot Wizard', width: 81, onClick: () => openWindow('pre-slot-wizard') },
    ]

  return (
    <>
      {isResource
        ? <PBViewHeader title={`Day Book: ${pbDate(LONG, day)}`} meta={`Appointment(s): ${count}`} right={`RESOURCE: ${resource}`} />
        /* 2026-10-02 TRAINING capture (Desktop 11.43.34 PM): the count in the
           title's own weight, 70 px after the date, and the provider bold */
        : <PBViewHeader title={pbDate(SHORT, day)} meta={<span className="sch-daybook-meta">Appointment(s): {count}</span>} right={<span className="pb-viewhead__chart">{provider}</span>} />}
      <style>{DAYBOOK_CSS}</style>
      <PBCommandRow commands={commands} />

      {/* ---- filter form: three panels divided by hairlines ---- */}
      <div className="pb-daybook-filters" style={{ display: 'flex', alignItems: 'stretch', borderBottom: '1px solid #c9c9c9', flex: 'none', minWidth: 800 }}>
        {/* date navigator */}
        {/* DEV: "Date:" at 12 px, an 86 px field at 55 px, and 19 px arrow
            buttons either side of an 85 px Today (both DEV day books;
            `74e88fd1…` ÷ 1.25 agrees) */}
        <div style={{ padding: '5px 8px 5px 12px', flex: 'none', width: 196 }}>
          <div className="pb-row">
            <span style={{ width: 39 }}>Date:</span>
            <PBInput w={86} align="center" value={enteredDate} onChange={event=>chooseDate(event.target.value)} onKeyDown={event=>{if(event.key==='F4'){event.preventDefault();datePicker.current?.showPicker?.()}}} data-tutorial-id="host.mois.field.cih-daybook-date" style={{ background: '#fff' }} /><input ref={datePicker} type="date" value={daybookStamp(offset).replaceAll('.','-')} onChange={event=>chooseDate(event.target.value)} tabIndex={-1} aria-label="Day Book calendar" style={{position:'absolute',width:1,height:1,opacity:0,pointerEvents:'none'}}/>
          </div>
          <div className="pb-row" style={{ marginTop: 6, gap: 3, width: 171 }}>
            {/* the captures paint these as plain ASCII, not guillemets */}
            {moveButton('prev-week', '<<', 19)}
            {moveButton('prev-day', '<', 19)}
            {moveButton('today', 'Today')}
            {moveButton('next-day', '>', 19)}
            {moveButton('next-week', '>>', 19)}
          </div>
          {/* the v02.30.22 manual captures (art. 303834) add a Launch
              Provider Virtual Room... button here; the current v02.31.23
              TRAINING build has none (Desktop 11.43.34 PM, 12.05.07 AM), and
              no rule divides this panel from the filters */}
        </div>

        {isResource ? (
          <div className="pb-form" style={{ gridTemplateColumns: 'auto 1fr', flex: '1 1 auto', minWidth: 0, alignItems: 'start' }}>
            <span className="pb-form__label pb-form__label--right" style={{ lineHeight: '19px' }}>Resource</span>
            <PBSelect options={resources} data-tutorial-id="host.mois.field.daybook-resource" w={197} value={resource} onChange={(e) => setResource(e.target.value)} />

            <span className="pb-form__label pb-form__label--right" style={{ lineHeight: '19px' }}>View Type:</span>
            <div className="pb-row pb-row--gap-lg">
              {['Scheduler', 'Provider', 'Biller'].map((v) => (
                <PBRadio key={v} name="viewtype" label={v} checked={view === v} onChange={() => setView(v)} />
              ))}
            </div>

            <span className="pb-form__label pb-form__label--right" style={{ lineHeight: '19px' }}>Hide Status:</span>
            <div className="pb-row pb-row--gap-lg">
              <PBCheckbox label="No-Show" checked={hide.noshow} onChange={(v) => setHide({ ...hide, noshow: v })} />
              <PBCheckbox label="Rebooked" checked={hide.rebooked} onChange={(v) => setHide({ ...hide, rebooked: v })} />
              <PBCheckbox label="Cancelled" checked={hide.cancelled} onChange={(v) => setHide({ ...hide, cancelled: v })} />
            </div>
          </div>
        ) : (
        <>
        {/* the main filter block — right-aligned labels, PB house style */}
        <div className="pb-form" style={{ gridTemplateColumns: 'auto 1fr', flex: '1 1 auto', minWidth: 0, alignItems: 'start' }}>
          <span className="pb-form__label pb-form__label--right" style={{ lineHeight: '19px' }}>Daybook For:</span>
          <div className="pb-row" data-tutorial-id={host?.anchor('daybookfor')}>
            {/* DEV: Daybook For 197 px, Service Location 157 px */}
            {call292.get().enabled?<CihCallCentre292Provider provider={provider} onProvider={onProvider}/>:<>            <PBDropDownDataWindow
              w={197}
              value={provider}
              display="provider"
              columns={[
                { key: 'provider', header: 'Provider', width: 170 },
                { key: 'type', header: 'Type', width: 130 },
                { key: 'loc', header: 'Service Location' },
              ]}
              rows={daybookProviders}
              onSelect={(row) => {
                host?.report('daybookFor', { provider: pbSlug(String(row.provider)) })
                onProvider?.(String(row.provider))
              }}
            /></>}
            {/* Members opens the Daybook For's member list (Desktop
                11.44.08 PM: "Members List: TECHNICAL SUPPORT") */}
            <button className="pb-link" data-tutorial-id="host.mois.command.daybook-members" onClick={() => { host?.report('command', { command: 'daybook-members' }); openWindow('daybook-members', { provider }) }}>Members</button>
          </div>

          <span className="pb-form__label pb-form__label--right" style={{ lineHeight: '14px' }}>Service<br />Location:</span>
          <div className="pb-row" style={{ gap: 0 }} data-tutorial-id="host.mois.field.daybook-service-location">
            <PBSelect
              w={COL3 * 2 - 6}
              options={LOCATIONS}
              value={extras.serviceLocation}
              onChange={(e) => schedulerExtras.setServiceLocation(e.target.value, extras.showOnly)}
              data-tutorial-id="host.mois.field.daybook-location"
            />
            <span style={{ width: 6, flex: 'none' }} />
            <PBCheckbox
              label="Show Only"
              checked={extras.showOnly}
              onChange={(v) => schedulerExtras.setServiceLocation(extras.serviceLocation, v)}
              tutorialId="host.mois.check.daybook-show-only"
            />
          </div>

          {/* the radios, the Hide Status ticks and Show Only stand in three
              82 px columns, and AS / DS sit in the control column after
              "or Show Only:" (Desktop 11.43.34 PM) */}
          <span className="pb-form__label pb-form__label--right" style={{ lineHeight: '19px' }}>View Type:</span>
          <div className="pb-row" style={{ gap: 0 }} data-tutorial-id="host.mois.field.daybook-view-type">
            {['Scheduler', 'Provider', 'Biller'].map((v) => (
              <span key={v} style={{ width: COL3, flex: 'none' }}><PBRadio name="viewtype" label={v} checked={view === v} onChange={() => setView(v)} /></span>
            ))}
          </div>

          <span className="pb-form__label pb-form__label--right" style={{ lineHeight: '19px' }}>Hide Status:</span>
          <div className="pb-row" style={{ gap: 0 }} data-tutorial-id="host.mois.field.daybook-hide-status">
            <span style={{ width: COL3, flex: 'none' }}><PBCheckbox label="No-Show" checked={hide.noshow} onChange={(v) => setHide({ ...hide, noshow: v })} tutorialId="host.mois.check.hide-no-show" /></span>
            <span style={{ width: COL3, flex: 'none' }}><PBCheckbox label="Rebooked" checked={hide.rebooked} onChange={(v) => setHide({ ...hide, rebooked: v })} /></span>
            <span style={{ width: COL3, flex: 'none' }}><PBCheckbox label="Cancelled" checked={hide.cancelled} onChange={(v) => setHide({ ...hide, cancelled: v })} tutorialId="host.mois.check.hide-cancelled" /></span>
          </div>

          <span />
          <PBCheckbox label="Discharged" checked={hide.discharged} onChange={(v) => setHide({ ...hide, discharged: v })} />

          <span className="pb-form__label pb-form__label--right" style={{ lineHeight: '19px' }}>or Show Only:</span>
          <div className="pb-row" style={{ gap: 0 }}>
            <span className="pb-row" style={{ width: 140, flex: 'none', gap: 3 }}><span style={{ width: 20 }}>AS:</span><PBInput w={79} value={only.as} onChange={(e) => setOnly({ ...only, as: e.target.value })} data-tutorial-id="host.mois.field.daybook-only-as" /></span>
            <span className="pb-row" style={{ gap: 3 }}><span style={{ width: 22 }}>DS:</span><PBInput w={76} value={only.ds} onChange={(e) => setOnly({ ...only, ds: e.target.value })} data-tutorial-id="host.mois.field.daybook-only-ds" /></span>
          </div>
        </div>

        {/* the MSP panel's rule is a faint etched pair (#dadada / #cacaca) */}
        <span style={{ flex: 'none', width: 1, borderLeft: '1px solid #dadada', borderRight: '1px solid #cacaca' }} />

        {/* MSP / comment panel */}
        {/* five 19 px rows a pixel apart: MSP Loc., Comment, see more, the
            call-list link, the tick (Desktop 11.43.34 PM, rows at 58 / 78 /
            100 / 119 / 138 capture px) */}
        <div className="pb-form" style={{ gridTemplateColumns: 'auto 1fr', gridTemplateRows: 'repeat(5, 19px)', rowGap: 1, flex: 'none', width: 300, alignItems: 'center' }}>
          <span className="pb-form__label" style={{ lineHeight: '19px' }}>MSP Loc.:</span>
          <div className="pb-row">
            {/* 3295094: the Code | Description list, and Save makes the pick the
                provider's default billing location (billing/DaybookMspLoc) */}
            <DaybookMspLoc provider={provider} value={form.mspLoc} onChange={(v) => setForm({ mspLoc: v })} />
            <span style={{ marginLeft: 6 }}>Alias:</span>
            <span data-tutorial-id="host.mois.field.daybook-alias">
              <PBSelect w={130} options={['', ...daybookProviders.map((p) => p.provider).filter((p) => p !== provider)]} value={form.alias} onChange={(e) => setForm({ alias: e.target.value })} />
            </span>
          </div>

          {/* "see more" sits under Comment:, beside the box's second line, and
              the call-list link has a row of its own under the box (DEV
              `scheduler-provider-daybook-left.png`; v02.30.22 `74e88fd1…`) */}
          <span className="pb-form__label" style={{ lineHeight: '19px', gridColumn: 1, gridRow: 2 }}>Comment:</span>
          <span style={{ gridColumn: 2, gridRow: '2 / span 2', display: 'flex' }}>
            {/* 39 px deep, its foot level with "see more" (Desktop 11.43.34 PM) */}
            <PBTextArea rows={2} w="100%" style={{ height: 39, resize: 'none' }} value={form.comment} onChange={(e) => setForm({ comment: e.target.value })} data-tutorial-id="host.mois.field.daybook-comment" />
          </span>
          <button className="pb-link" style={{ gridColumn: 1, gridRow: 3, justifySelf: 'end', alignSelf: 'end' }} data-tutorial-id="host.mois.command.see-more" onClick={() => { host?.report('command', { command: 'see-more' }); openWindow('daybook-comment') }}>see more</button>

          <button className="pb-link" style={{ gridColumn: 2, gridRow: 4, justifySelf: 'start' }} data-tutorial-id="host.mois.command.open-call-list" onClick={() => { host?.report('command', { command: 'open-call-list' }); if (!form.noCallList) setForm({ callListMade: true }); openWindow('daybook-call-list') }}>
            {/* TRAINING reads Create Call List on a day with a charted
                booking (Desktop 11.43.34 PM), so the link only turns to Open
                once this day's list has been made */}
            {form.noCallList || !form.callListMade ? 'Create Call List' : 'Open Call List'}
          </button>

          <span style={{ gridColumn: 1, gridRow: 5 }} />
          <span style={{ gridColumn: 2, gridRow: 5 }}>
            <PBCheckbox label="Do Not Auto-Generate a Call List" checked={form.noCallList} onChange={(v) => setForm({ noCallList: v })} tutorialId="host.mois.check.no-call-list" />
          </span>
        </div>
        </>
        )}
      </div>

      {/* ---- time bar: the whole day at 63 px an hour, a bar per booking,
           and the hours off shift painted grey (art. 303843) ---- */}
      <div ref={timeRef} className="sch-timebar" data-tutorial-id="host.mois.field.daybook-time-bar">
        <div className="sch-timebar__track">
          {HOURS.map((h) => {
            const inHour = all.filter((r) => Number(r.hr) === h)
            return (
              <div key={h} className="sch-timebar__hour" style={offShift(h) ? { background: '#8c8c8c' } : undefined}>
                {h}:00
                <span className="sch-timebar__rule sch-timebar__rule--quarter" style={{ left: '25%' }} />
                <span className="sch-timebar__rule sch-timebar__rule--half" />
                <span className="sch-timebar__rule sch-timebar__rule--quarter" style={{ left: '75%' }} />
                {inHour.map((r, k) => (
                  <span
                    key={r.key}
                    title={`${r.last}, ${r.first}`}
                    style={{
                      position: 'absolute', top: 20 + (k % 4) * 8, height: 5,
                      left: `${(Number(r.mn) / 60) * 100}%`,
                      width: `${Math.min(100, ((Number(r.n) || 3) * 5 / 60) * 100)}%`,
                      background: VISIT_CODE_FILL[r.code] ?? '#808080', border: '1px solid #000',
                    }}
                  />
                ))}
              </div>
            )
          })}
        </div>
      </div>
      {/* The v02.30.22 manual captures carry a green LFP Time strip here
          (art. 303834); the v02.31.23 TRAINING day book goes straight from
          the time bar to the scroll strip (Desktop 11.43.34 PM). */}

      {/* ---- the scroll strip: < Scroll < pans the time bar left, > Scroll >
           right, and the two jump boxes sit over First Name and Last Name ---- */}
      {/* the resource book keeps the strip and its two boxes but has no
          Scroll buttons, so the strip holds its own height
          (`scheduler-resource-daybook-left.png`) */}
      <div className="pb-scrollrow sch-daybook-scroll" style={{ position: 'relative' }}>
        {!isResource && <PBButton size="sm" style={{ width: 55 }} onClick={() => scroll(-1)} command="scroll-left">&lt; Scroll &lt;</PBButton>}
        <span className="pb-scrollrow__spacer" />
        {/* Keep each jump field above its own column after the layout changes. */}
        {(['first', 'last'] as const).map(key => {
          const index = columns.findIndex(c => c.key === key)
          const left = 3 + 13 + columns.slice(0, index).reduce((sum, c) => sum + Number(c.width), 0)
          return <span key={key} style={{ position: 'absolute', left, top: 2 }}>
            <PBInput
              w={Number(columns[index]?.width) - (key === 'first' ? 2 : 0)}
              value={jump[key]}
              onChange={e => setJump({ ...jump, [key]: e.target.value })}
              onKeyDown={e => { if (e.key === 'Enter') jumpTo(key, e.currentTarget.value) }}
              data-tutorial-id={'host.mois.field.daybook-filter-' + key}
            />
          </span>
        })}
        {!isResource && <PBButton size="sm" style={{ width: 55 }} onClick={() => scroll(1)} command="scroll-right">&gt; Scroll &gt;</PBButton>}
      </div>

      <div
        ref={gridRef}
        style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', padding: '0 3px 3px' }}
        onContextMenu={onContextMenu}
        data-tutorial-id="host.mois.field.daybook-grid"
      >
        <PBDataWindow
          /* the day book carries more columns than a narrow window can show
             and MOIS lets the user pan it, unlike the chart grids */
          hscroll
          columns={columns}
          rows={shown.map(({ row }) => ({ ...row, fees: row.services ? '1' : '' }) as Appt)}
          current={curRow}
          onCurrentChange={(n) => onApptRow?.(shown[n]?.i ?? 0)}
          onActivate={(row) => openEncounter(row)}
          rowFill={(row) => VISIT_CODE_FILL[row.code]}
          /* a series booking's circling glyph (art. 3266635 `259086eb…`) */
          rowIcon={isResource ? undefined : (row) => (extras.seriesOf[row.key] ? <SeriesGlyph /> : null)}
          rowClassName={(row) => {
            const code = row.as
            if (code === 'A' || code === 'I' || code === 'S') return 'pb-dw--arrived'
            return HIDDEN_BY_DEFAULT.has(code) ? 'pb-dw--struck' : undefined
          }}
          rowTutorialId={(row) => row.key===CALL292_INLINE_KEY?'host.mois.row.call292-inline-draft':call292.get().enabled&&row.key===call292.get().originalKey?'host.mois.row.call292-original':call292.get().enabled&&row.chart==='900292'?'host.mois.row.call292-created':row.key===CALL290_INLINE_KEY?'host.mois.row.call290-inline-draft':call290.get().enabled&&row.chart==='900290'&&schedulerStore.get().added.some(a=>a.key===row.key)&&row.key!==call290.get().originalKey?'host.mois.row.call290-booked':call290.get().enabled&&row.key===call290.get().originalKey?'host.mois.row.call290-original':call291.get().enabled&&row.chart==='900291'&&schedulerStore.get().added.some(a=>a.key===row.key)?'host.mois.row.call291-actual-appointment':call290.get().enabled&&row.key===call290.get().destinationKey?'host.mois.row.call290-empty-target':isMhsu266(row.chart)&&row.key===mhsu266.get().appointmentKey?'host.mois.row.mhsu266-actual-appointment':isHarbourNoShow(chart??'')&&row.key===harbourNoShow.get().key?'host.mois.row.harbour-noshow-appointment':isHarbourClinical(chart??'')&&row.key===harbourClinical.get().appointmentKey?'host.mois.row.harbour-clinical-appointment':isHarbourScheduling(chart??'')&&row.key===harbourScheduling.get().bookedKey?'host.mois.row.harbour-actual-appointment':isHarbourScheduling(chart??'')&&row.key===harbourScheduling.get().priorKey?'host.mois.row.harbour-prior-appointment':isSus251Booking(chart??'')&&isResource&&row.resource===SUS251_BOOKING_RESOURCE?(row.chart===chart?'host.mois.row.sus251-actual-appointment':'host.mois.row.sus251-provided-appointment'):isPhaseIIGroupProfile(chart??'')&&!isResource&&row.key===phaseIIGroupRecords.get().appointmentKey?'host.mois.row.leadership-original-group-appointment':isNhvcSopSource(row.chart)?'host.mois.row.nhvc-sop-appointment':isPhaseIIGroupProfile(chart??'')&&isResource&&row.resource==='GROUP ROOM'&&row.code==='G'&&!row.chart&&['Fall Prevention Assessment','Falls Prevention Assessment'].includes(row.reason)?'host.mois.row.phaseii-group-resource':isBpmhScheduler(row.chart)?'host.mois.row.bpmh-actual-appointment':isPhaseIIGroupProfile(chart??'')&&row.code==='X'&&!row.chart&&row.reason==='GROUP VISIT'?'host.mois.row.phaseii-group-provider-x':nhvcAssessmentCase(row.chart)?'host.mois.row.nhvc-assessment-appointment':row.chart==='900129'&&row.reason==='INITIAL ASSESSMENT — FICTIONAL SUPPLIED BOOKING'?'host.mois.row.cih-workflow-booked-appointment':`host.mois.row.appt-${row.hr}${row.mn}`}
          /* a day with no appointments paints a bare grid — every day-book
             capture reads "Appointment(s): 0" and carries no message */
          empty={false}
        />
      </div>

      {!isResource && <PatientDetailSlide row={current} />}
      {call292.get().enabled&&<CihCallCentre292Dialogs/>}
      {call290.get().enabled&&<CihCallCentre290InlineDialogs/>}
    </>
  )
}
