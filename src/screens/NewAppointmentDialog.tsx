import {isClericalMonth} from '../data/cih-clerical2016-month-source'
import {isIce2026,canCreateIce2026Appointment,rememberIce2026Booking} from '../data/cih-ice2026-source'
import {ICE2026_PROVIDER,ICE2026_LOCATION,ICE2026_AC_LOCATION} from '../data/cih-ice2026-contract'
import {isCall291}from '../data/cih-callcentre291-source'
import {isCall290,rememberCall290Lookup,validCall290Appointment,confirmCall290Double,call290DoubleConfirmed}from '../data/cih-callcentre290-source'
import {CALL290_LOCATION}from '../data/cih-callcentre290-contract'
import {COVID_SNIPPETS}from '../data/cih-vaccination-clinic'
import {AdvancedLookupDialog}from './AdvancedLookupDialog'
import {isHistoricalResource286,rememberHistoricalResource286} from '../data/cih-historical-resource286-source'
import {isNhvsuc132} from '../data/cih-nhvsuc132-source'
import {NHVSUC132_LOCATION,NHVSUC132_BOOKINGS} from '../data/cih-nhvsuc132-contract'
import {isPostpartumBooking,validPostpartumBooking} from '../data/cih-postpartum-booking'
import {POSTPARTUM_BOOKING_LOCATION,postpartumBookingPerson} from '../data/cih-postpartum-booking-contract'
import {isSus251Booking,validSus251Appointment} from '../data/cih-programme251-sus-booking-source'
import {SUS251_BOOKING_LOCATION} from '../data/cih-programme251-sus-booking-contract'
import {harbourScheduling,isHarbourScheduling,validHarbourAppointment,rememberHarbourAppointment} from '../data/cih-harbour-scheduling-source'
import {HARBOUR_LOCATION,HARBOUR_APPOINTMENTS} from '../data/cih-harbour-contract'
import {isWitset251Booking} from '../data/cih-programme251-witset-booking-source'
import {WITSET251_BOOKING_LOCATIONS} from '../data/cih-programme251-witset-booking-contract'
import {isMaternity257,maternity257Config,validMaternity257Appointment} from '../data/cih-maternity257-source'
import {MATERNITY257_SNIPPETS} from '../data/cih-maternity257-contract'
import {censusInitialEncounterSession,recordCensusEncounterSession} from '../data/cih-census-encounters'
import {isTeladoc256,teladoc256RememberBooking} from '../data/cih-teladoc256-source'
import {TELADOC256_ORG,TELADOC256_SITE} from '../data/cih-teladoc256-contract'
import {isProgramme251Hfc} from '../data/cih-programme251-source'
import {HFC251_LOCATION} from '../data/cih-programme251-contract'
import {PHASEI175_NOTE_CHART} from '../data/cih-phasei175-note-contract'
import {PHASEI175_SCHEDULE_CHART} from '../data/cih-phasei175-contract'
import {isPhaseI175Joint} from '../data/cih-phasei175-joint'
import {HISTORICAL_JO_CHART} from '../data/cih-historical-jo-contract'
import {isNhvcSopSource} from '../data/cih-nhvc-sop-source'
import {nhvcSopCase,NHVC_SOP_LOCATION} from '../data/cih-nhvc-sop-contract'
import {isKidneySource} from '../data/cih-kidney-source'
import {KIDNEY_VISIT_SNIPPETS} from '../data/cih-kidney-source-contract'
import {SCHEDULER_TODAY} from '../data/clock'
import {isWellnessSource} from '../data/cih-wellness-source'
import {WELLNESS_LOCATIONS} from '../data/cih-wellness-contract'
import {commitCnAdmDay} from '../data/cih-cn-adm-source'
import {CN_ADM_CHART,CN_ADM_REASON} from '../data/cih-cn-adm-contract'
import {isPostCovidSource} from '../data/cih-postcovid-source'
import {POSTCOVID_CLINIC} from '../data/cih-postcovid-contract'
import {isPhaseIIGroupProfile,PHASEII_GROUP_DATE} from '../data/cih-phaseii-groups'
import {isBpmhScheduler,validBpmhAppointment,BPMH_REASON} from '../data/cih-nhvc-bpmh-complements'
import {nhvcAssessmentCase} from '../data/cih-nhvc-assessment-contract'
import {STATION_REASONS} from '../data/cih-covid-station'
import {cihProgrammeProfiles,CIH_PROGRAMME_CONFIG} from '../data/cih-programme-source'
import {validProgrammeAppointment} from '../data/cih-programme-scheduling'
import {isCihFallsSource} from '../data/cih-source-measure-panels'
import { useProviderRoster, useResourceRoster } from '../data/user-account-session'
import { practiceBookingName } from '../data/scheduler-practice'
import { useScreenReport } from '../host/screen-state'
import { useEffect, useMemo, useState } from 'react'
import {
  PBButton, PBGroup, PBInput, PBLookup, PBSelect, PBMessageBox,
} from '../pb'
import { useChartRecords } from '../data/chart-records'
import { pad2 } from '../data/clock'
import { knownPatient, VISIT_CODE_FILL } from '../data/daybook'
import { usePatient,usePatientRoster } from '../data/patient-context'
import {
  currentRow, dayRows, offsetOfStamp, schedulerStore, stampOf, useSchedulerStore,
} from '../data/schedulerStore'
import { waitingRecord, bookWaitingEntry } from '../data/waiting-list'
import { DESKTOP_PROVIDER } from '../data/schedulerPrintReports'
import { argStr } from '../data/text'
import { registerAreaWindow, type AreaWindowProps } from './areaWindowRegistry'
import { cihEncounterProcedureProfile, saveCihEncounterMetadata } from '../data/cihEncounterMetadata'
import { nextEncounterId, useEncounterSession } from '../host/encounterArea'
import { ModalWindow } from './dialogKit'

/* ============================================================================
   New Appointment — what New Appt (Ctrl+N), Action ▸ Create an Appointment
   and the status bar's "Create Appointment…" hyperlink open.

   Transcribed from `image(78).png`, the newest capture of the window (it is
   the one with Service Group), with `new appointment.png` and
   `2026_03_24_20_51_213.png` for the older two-field Provider / Location box
   and the empty form; art. 3074458 `2d3d6d32…` (v2.29) for the Availability
   panel's quarter-hour axis and the blocks painted on it. Two side-by-side
   panels — Appointment on the left, Availability on the right — and the two
   buttons underneath are `Save Appointment` and `Cancel Appointment`, not
   OK / Cancel.

   The manual's own steps (art. ID303814) are time, length in five-minute
   slots, who it is for, the reason, then anything else; F4 in Chart No.
   opens the chart lookup and F2 saves. Art. 303855: a new patient is booked
   by typing the first and last name and saving with no chart number.

   Opened from the status-bar link it arrives filled with the highlighted
   patient and defaulted to the Desktop Provider (art. 3074458).

   A registered window (screens/areaWindowRegistry): `host.mois.openUtility
   { window: 'new-appointment', hr, mn, slots, chart, first, last, reason }`
   fills the fields the way typing would, so a lesson can book one.
   ========================================================================= */

const QUARTERS = ['00', '15', '30', '45']
const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17]
const ROW_H = 18

export function NewAppointmentDialog({ args, close }: AreaWindowProps) {
  const sched = useSchedulerStore()
  const patient = usePatient()
  const patientRoster=usePatientRoster()
  const daybookProviders = useProviderRoster(patient.chart)
  const resources = useResourceRoster(patient.chart)
  const resourceOnly2016=isHistoricalResource286(patient.chart)&&args.historicalResource2016==='1'
  const [resource, setResource] = useState(()=>resourceOnly2016?argStr(args.resource):'')
  const sourceProfile = cihEncounterProcedureProfile.use()
  const programme=cihProgrammeProfiles.use()[patient.chart]
  harbourScheduling.use()
  const harbour=isHarbourScheduling(patient.chart),harbourValid=()=>validHarbourAppointment(patient.chart,{provider,date,hr,mn,slots,chart,first,last,code,mode,location,resource,reason})
  const encounterArea = useEncounterSession()
  const encounters = useChartRecords('encounter', 'dtm_appoint')
  const waitingKey = argStr(args.waitingEntry)
  const [bookingIssue, setBookingIssue] = useState('')
  const fromLink = args.from === 'link'
  /* the link fills the highlighted record's patient: the day book's current
     row when the Scheduler has one, the open chart otherwise */
  const [prefill] = useState(() => {
    if (waitingKey) return waitingRecord(waitingKey) ?? null
    if (!fromLink) return null
    if (sched.prefill) return sched.prefill
    const row = currentRow(sched)
    if (row) return { chart: row.chart, first: row.first, last: row.last }
    return { chart: patient.chart, first: patient.first.toUpperCase(), last: patient.last.toUpperCase() }
  })
  const [provider, setProvider] = useState(() => (isTeladoc256(patient.chart)?TELADOC256_ORG:fromLink ? DESKTOP_PROVIDER : patient.chart===CN_ADM_CHART&&argStr(args.provider)?argStr(args.provider):sched.current?.provider ?? DESKTOP_PROVIDER))
  /* from the context link the date defaults to the next day (art. 3797338:
     "defaulting the appointment date to the next day") */
  const [date, setDate] = useState(() => !fromLink&&patient.chart===CN_ADM_CHART&&argStr(args.date)?argStr(args.date):stampOf(fromLink ? 1 : sched.current?.offset ?? 0))
  const [hr, setHr] = useState('')
  const [mn, setMn] = useState('')
  const [slots, setSlots] = useState(patient.chart==='900219'?'2':'3')
  const [code, setCode] = useState(patient.chart==='900219'?'INJ':'R')
  const [mode, setMode] = useState(isPhaseIIGroupProfile(patient.chart)?'':'DE')
  const [location, setLocation] = useState('')
  const [sourceDoubleWarning,setSourceDoubleWarning]=useState(false)
  const [sourceChartLookup,setSourceChartLookup]=useState(false)
  const [chart, setChart] = useState(prefill?.chart ?? '')
  const [first, setFirst] = useState(prefill?.first ?? '')
  const [last, setLast] = useState(prefill?.last ?? '')
  const [reason, setReason] = useState(() => waitingRecord(waitingKey)?.reason ?? '')
  const timeReady = /^\d{1,2}$/.test(hr) && Number(hr) < 24
    && /^\d{1,2}$/.test(mn) && Number(mn) < 60
    && /^\d+$/.test(slots) && Number(slots) > 0
  const patientChosen = Boolean(chart && first && last)
  useScreenReport({
    clericalMonthAppointmentProvider:isClericalMonth(patient.chart)?provider:'',
    clericalMonthAppointmentDate:isClericalMonth(patient.chart)?date:'',
    appointmentTimeReady: timeReady,
    appointmentPracticeName: !chart && practiceBookingName(first, last),
    appointmentHour: timeReady ? Number(hr) : null,
    appointmentMinute: timeReady ? Number(mn) : null,
    appointmentSlots: timeReady ? Number(slots) : null,
    appointmentMode: mode,
    appointmentPatientChosen: patientChosen,
    appointmentMatchesCurrentChart: patientChosen && chart === patient.chart
      && first.toUpperCase() === patient.first.toUpperCase() && last.toUpperCase() === patient.last.toUpperCase(),
    appointmentReasonReady: Boolean(reason.trim()),
  })

  /* a lesson "types" by passing the values; apply every time they change */
  const typed = JSON.stringify(args)
  useEffect(() => {
    if (waitingKey) return
    const a = JSON.parse(typed) as Record<string, unknown>
    if (argStr(a.hr)) setHr(argStr(a.hr))
    if (argStr(a.mn)) setMn(argStr(a.mn))
    if (argStr(a.slots)) setSlots(argStr(a.slots))
    if (argStr(a.code)) setCode(argStr(a.code))
    if (argStr(a.reason)) setReason(argStr(a.reason))
    if (argStr(a.first)) setFirst(argStr(a.first).toUpperCase())
    if (argStr(a.last)) setLast(argStr(a.last).toUpperCase())
    if (argStr(a.chart)) pickChart(argStr(a.chart))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typed])

  /** a chart number fills the name, the way leaving Chart No. does */
  function pickChart(next: string) {
    setChart(next)
    const who = next === patient.chart ? { first: patient.first, last: patient.last } : isMaternity257(patient.chart)?patientRoster.find(p=>p.chart===next):knownPatient(next)
    if (who) { setFirst(who.first.toUpperCase()); setLast(who.last.toUpperCase()) }
  }

  /* History: the patient's own encounters — only the open chart has any on
     file here, so any other chart lists none */
  const history = chart && chart === patient.chart
    ? encounters.slice(0, 12).map((e) => ({
      date: `${String(e.dtm_appoint ?? '').replace(/\//g, '.')} ${String(e.num_appoint_hr ?? '0').padStart(2, '0')}:${String(e.num_appoint_min ?? '0').padStart(2, '0')}`,
      who: String(e.str_attending ?? e.stp_user_create ?? ''),
      reason: String(e.str_appt_note ?? ''),
      code: String(e.str_visit_code ?? ''),
    }))
    : []

  const offset = offsetOfStamp(date)
  const booked = useMemo(() => dayRows(sched, provider, Number.isFinite(offset) ? offset : 0), [sched, provider, offset])

  const programmeValid=validProgrammeAppointment(patient.chart,{provider,date,hr,mn,slots,chart,first,last,code,mode,location,resource,reason})
  const programmeBlock=(!!programme||isMaternity257(patient.chart)||harbour)&&code==='X'
  const phaseII=isPhaseIIGroupProfile(patient.chart)
  const phaseIIReservationValid=phaseII&&provider==='IPT 1 MHAC 3 PRG'&&date===PHASEII_GROUP_DATE&&hr==='11'&&mn==='00'&&slots==='12'&&code==='X'&&!chart&&!first&&!last&&!mode&&!location&&!resource&&reason==='GROUP VISIT'
  const sourceCallValid=()=>validCall290Appointment(patient.chart,{provider,date,hr,mn,slots,chart,first,last,code,mode,location,resource,reason})
  const save = () => {
    if (waitingKey) {
      const issue = bookWaitingEntry(waitingKey, { provider, date, hr, mn, slots, code, mode, location, resource, reason })
      if (issue) setBookingIssue(issue)
      else close()
      return
    }
    if(!canCreateIce2026Appointment(patient.chart,{provider,date,hr,mn,slots,chart,first,last,code,mode,location,resource,reason}))return
    if(!sourceCallValid())return
    if(isCall290(patient.chart)&&chart&&!call290DoubleConfirmed()&&booked.some(row=>row.hr===hr&&row.mn===mn&&!!row.chart)){setSourceDoubleWarning(true);return}
    if(!harbourValid()||!validPostpartumBooking(patient.chart,{provider,date,hr,mn,slots,chart,first,last,code,mode,location,resource,reason}))return
    if(!validSus251Appointment(patient.chart,{provider,date,hr,mn,slots,chart,code,mode,location,resource,reason}))return
    if(!validMaternity257Appointment(patient.chart,{provider,date,hr,mn,slots,chart,first,last,code,mode,location,resource,reason}))return
    if(!validBpmhAppointment(patient.chart,{provider,date,hr,mn,slots,chart,first,last,code,mode,location,resource,reason}))return
    if(phaseII&&!phaseIIReservationValid)return
    if(programme&&!programmeValid)return
    let enc: string | undefined
    // A saved clinical appointment on the identified current chart has a real
    // scheduled Encounter record. Named/unidentified and non-care rows do not.
    const identifiedCurrentChart=patientChosen&&chart===patient.chart&&!['X','T','TR'].includes(code)
    if (((sourceProfile&&!programmeBlock&&!phaseII)||identifiedCurrentChart)&&!(isMaternity257(patient.chart)&&chart==='900258')) {
      enc=nextEncounterId(patient.chart,encounterArea.session.saved)
      const saved={id:enc,date,hr,mn,code,mode,nbr:slots,provider,reason,loc:location}
      encounterArea.update(previous=>({...previous,saved:[saved,...previous.saved]}))
      saveCihEncounterMetadata(patient.chart,enc,{id_encounter:enc,dtm_date:date,num_time_slots:slots,str_visit_code:code,str_visit_mode:mode,str_service_location:location,str_appt_note:reason,lkp_provider:provider})
    }
    if(isMaternity257(patient.chart)&&chart==='900258'&&!programmeBlock){const child=censusInitialEncounterSession(chart);if(child){enc=nextEncounterId(chart,child.saved);recordCensusEncounterSession(chart,{...child,saved:[{id:enc,date,hr,mn,code,mode,nbr:slots,provider,reason,loc:location},...child.saved]});saveCihEncounterMetadata(chart,enc,{id_encounter:enc,dtm_date:date,num_time_slots:slots,str_visit_code:code,str_visit_mode:mode,str_service_location:location,str_appt_note:reason,lkp_provider:provider})}}
    schedulerStore.book(provider, Number.isFinite(offset) ? offset : 0, { hr, mn, slots, chart, reason, first, last, code, resource, mode, ...(location?{loc:location}:{}), ...(programmeBlock||phaseII||patient.chart===CN_ADM_CHART||isHistoricalResource286(patient.chart)?{preserveBlankLocation:true}:{}), ...(enc?{enc}:{}) })
    if(isIce2026(patient.chart)){const key=schedulerStore.get().current?.key;if(key&&enc)rememberIce2026Booking(patient.chart,key,enc)}
    if(isHistoricalResource286(patient.chart)){const key=schedulerStore.get().current?.key;if(key)rememberHistoricalResource286(patient.chart,resourceOnly2016,key)}
    if(harbour){const key=schedulerStore.get().current?.key;if(key)rememberHarbourAppointment(key)}
    if(isTeladoc256(patient.chart)){const key=schedulerStore.get().current?.key;if(key)teladoc256RememberBooking(key)}
    if(phaseII){const key=schedulerStore.get().current?.key;if(key)schedulerStore.updateAppointment(key,{row:{mode:''}})}
    if(patient.chart==='900174'&&mode===''){const key=schedulerStore.get().current?.key;if(key&&schedulerStore.get().added.some(a=>a.key===key&&a.row.chart===patient.chart))schedulerStore.updateAppointment(key,{row:{mode:''}})}
    if(patient.chart===CN_ADM_CHART)commitCnAdmDay(patient.chart,provider,offset)
    close()
  }

  return (<>
    <ModalWindow
      tutorialId="host.mois.dialog.new-appointment"
      title="New Appointment"
      onClose={close}
      zIndex={80}
      windowStyle={{ width: 980, height: 620, maxWidth: '100%', maxHeight: '100%' }}
    >
        <div style={{ display: 'flex', flex: '1 1 auto', minHeight: 0, gap: 6, padding: 6 }}>
          {/* ---- left: Appointment ---- */}
          <div style={{ display: 'flex', flexDirection: 'column', width: 430, flex: 'none', minHeight: 0 }}>
            <div className="pb-band">Appointment</div>
            <div style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto', padding: 4, display: 'flex', flexDirection: 'column', gap: 5 }}>
              <PBGroup title="Patient">
                <div className="pb-row" style={{ gap: 6 }}>
                  <span className="pb-form__label" style={{ width: 72 }}>Chart No.</span>
                  <PBLookup
                    w={120}
                    name="chart" fieldId="host.mois.field.chart"
                    value={chart} disabled={!!waitingKey}
                    onChange={pickChart}
                    onEnter={pickChart}
                    /* the lookup picks the chart that is open */
                    onDots={() => {if(isCall290(patient.chart))setSourceChartLookup(true);else pickChart(patient.chart)}}
                  />
                </div>
                <div className="pb-row" style={{ gap: 6, paddingTop: 3 }}>
                  <span className="pb-form__label" style={{ width: 72 }}>First Name</span>
                  <PBInput w={120} value={first} readOnly={!!waitingKey} onChange={(e) => setFirst(e.target.value.toUpperCase())} data-tutorial-id="host.mois.field.appt-first" />
                  <span className="pb-form__label" style={{ width: 66 }}>Last Name</span>
                  <PBInput w={120} value={last} readOnly={!!waitingKey} onChange={(e) => setLast(e.target.value.toUpperCase())} data-tutorial-id="host.mois.field.appt-last" />
                </div>
              </PBGroup>

              <PBGroup title="Provider / Location / Resource">
                <div className="pb-row" style={{ gap: 6 }}>
                  <span className="pb-form__label" style={{ width: 96 }}>Provider</span>
                  <PBSelect w={220} options={[...daybookProviders.map((p) => p.provider),...(isIce2026(patient.chart)?[ICE2026_PROVIDER]:[])]} data-tutorial-id={isMaternity257(patient.chart)?'host.mois.field.maternity257-appt-provider':isNhvcSopSource(patient.chart)?'host.mois.field.nhvc-sop-appt-provider':isPhaseIIGroupProfile(patient.chart)?'host.mois.field.phaseii-appt-provider':isCihFallsSource(patient.chart)?'host.mois.field.cih-falls-appt-provider':patient.chart==='900129'?'host.mois.field.cih-workflow-appt-provider':patient.chart==='900174'?'host.mois.field.cih-oat-appt-provider':['900211','900212'].includes(patient.chart)?'host.mois.field.nhvc-assessment-appt-provider':'host.mois.field.appt-provider'} value={provider} onChange={(e) => setProvider(e.target.value)} />
                </div>
                <div className="pb-row" style={{ gap: 6, paddingTop: 3 }}>
                  <span className="pb-form__label" style={{ width: 96 }}>Service Location</span>
                  <PBSelect w={220} options={['', 'PRINCE GEORGE CLINIC',...(isIce2026(patient.chart)?[ICE2026_AC_LOCATION,ICE2026_LOCATION]:[]),...((isCall290(patient.chart)||isCall291(patient.chart))?[CALL290_LOCATION]:[]),...([PHASEI175_SCHEDULE_CHART,PHASEI175_NOTE_CHART].includes(patient.chart)?['HOME']:[]),...(isNhvsuc132(patient.chart)?[NHVSUC132_LOCATION]:[]),...(isPostpartumBooking(patient.chart)?[POSTPARTUM_BOOKING_LOCATION]:[]),...(harbour?[HARBOUR_LOCATION]:[]),...(isMaternity257(patient.chart)&&maternity257Config()?[...new Set([maternity257Config()!.location,maternity257Config()!.acLocation,maternity257Config()!.virtualAcLocation])]:[]),...(isTeladoc256(patient.chart)?[TELADOC256_SITE,TELADOC256_SITE+' - AC']:[]),...(isProgramme251Hfc(patient.chart)?[HFC251_LOCATION]:[]),...(isWitset251Booking(patient.chart)?WITSET251_BOOKING_LOCATIONS:[]),...(isSus251Booking(patient.chart)?[SUS251_BOOKING_LOCATION]:[]),...(isNhvcSopSource(patient.chart)?[NHVC_SOP_LOCATION]:[]),...(isWellnessSource(patient.chart)?WELLNESS_LOCATIONS:[]),...(isPostCovidSource(patient.chart)?[POSTCOVID_CLINIC]:[]),...(programme?(programme.kind==='ngc'?['Northern Gender Clinic','Northern Gender Clinic - AC']:[CIH_PROGRAMME_CONFIG[programme.kind].location]):[]),...(['900171','900191'].includes(patient.chart)?['TRAINING TESTING SITE']:[]),...(patient.chart==='900174'?['TER HEALTH UNIT']:[]),...(patient.chart==='900219'?['TRAINING HEALTH UNIT']:[]),...(['900197','900211','900212'].includes(patient.chart)?['URGENT VIRTUAL CLINIC NHA']:[]), ...(isCihFallsSource(patient.chart)?['URGENT VIRTUAL CLINIC NHA','URGENT VIRTUAL CLINIC NHA - AC']:sourceProfile?['CHETWYND PRIMARY CARE CLINIC - AC','CHETWYND PRIMARY CARE CLINIC']:[])]} value={location} onChange={event=>setLocation(event.target.value)} data-tutorial-id="host.mois.field.appt-location" />
                </div>
                <div className="pb-row" style={{ gap: 6, paddingTop: 3 }}>
                  <span className="pb-form__label" style={{ width: 96 }}>Resource</span>
                  <PBSelect w={220} options={[...new Set(['', ...resources])]} value={resource} onChange={e => setResource(e.target.value)} data-tutorial-id="host.mois.field.appt-resource" />
                </div>
              </PBGroup>

              <PBGroup title="Detail">
                <div className="pb-row" style={{ gap: 6 }}>
                  <span className="pb-form__label" style={{ width: 62 }}>Date</span>
                  <PBInput w={100} value={date} onChange={(e) => setDate(e.target.value)} data-tutorial-id="host.mois.field.appt-date" onKeyDown={event=>{if(isWellnessSource(patient.chart)&&event.ctrlKey&&event.key.toLowerCase()==='t'){event.preventDefault();setDate(SCHEDULER_TODAY)}}} />
                  <span className="pb-form__label" style={{ width: 40 }}>Time</span>
                  <span className="pb-row" style={{ gap: 3 }}>
                    <PBInput w={34} align="center" value={hr} onChange={(e) => setHr(e.target.value)} data-tutorial-id="host.mois.field.appt-hr" />
                    <span>:</span>
                    <PBInput w={34} align="center" value={mn} onChange={(e) => setMn(e.target.value)} data-tutorial-id="host.mois.field.appt-mn" />
                  </span>
                </div>
                <div className="pb-row" style={{ gap: 6, paddingTop: 3 }}>
                  <span className="pb-form__label" style={{ width: 62 }}>Visit Code</span>
                  <PBSelect w={70} options={[...new Set([...Object.keys(VISIT_CODE_FILL),...(harbour?HARBOUR_APPOINTMENTS.map(c=>c.code):[]),...(isSus251Booking(patient.chart)?['R','G','N','LA','DTP','O']:[]),...(isMaternity257(patient.chart)?['PN','N','LA','X']:[]),...(isTeladoc256(patient.chart)?['V']:[]),...(patient.chart===HISTORICAL_JO_CHART||isPhaseI175Joint(patient.chart)?['JO']:[]),...(isNhvcSopSource(patient.chart)&&patient.chart==='900236'?['N']:[]),...(isPhaseIIGroupProfile(patient.chart)?['X']:[]),...(patient.chart==='900174'?['N']:[]),...(patient.chart==='900219'||isCall290(patient.chart)||isCall291(patient.chart)?['INJ']:[]),...(programme?['X']:[]),...(programme?.kind==='ngc'?['V','INJ']:[]),...(['900171','900191'].includes(patient.chart)?['DT']:[]),...(isCihFallsSource(patient.chart)?['LA','V']:sourceProfile||isClericalMonth(patient.chart)?['LA']:[])])]} value={code} onChange={(e) => setCode(e.target.value)} data-tutorial-id="host.mois.field.appt-code" />
                  <span className="pb-form__label" style={{ width: 66 }}>Visit Mode</span>
                  <PBSelect w={70} options={[...new Set(['DE', 'TE', 'VI',...(isNhvsuc132(patient.chart)?['TL']:[]),...(isPostpartumBooking(patient.chart)?['TL']:[]),...(harbour?HARBOUR_APPOINTMENTS.map(c=>c.mode):[]),...(isSus251Booking(patient.chart)?['TL']:[]),...(isMaternity257(patient.chart)?['TL']:[]),...(isTeladoc256(patient.chart)?['TM','OCA']:[]),...(isNhvcSopSource(patient.chart)?['TL']:[]),...(isWellnessSource(patient.chart)?['']:[]),...(isPostCovidSource(patient.chart)?['TL']:[]),...(isPhaseIIGroupProfile(patient.chart)?['']:[]),...(patient.chart===CN_ADM_CHART?['TL']:[]),...(patient.chart==='900174'?['','TL']:[]),...(['900197','900211','900212'].includes(patient.chart)?['TL']:[]),...(programme?['TL','TM']:[]),...(isCihFallsSource(patient.chart)?['TL','TM']:[])])]} value={mode} onChange={event=>setMode(event.target.value)} data-tutorial-id="host.mois.field.appt-mode" />
                </div>
                <div className="pb-row" style={{ gap: 6, paddingTop: 3 }}>
                  <span className="pb-form__label" style={{ width: 62 }}>Time Slots</span>
                  <PBInput w={34} align="center" value={slots} onChange={(e) => setSlots(e.target.value)} data-tutorial-id="host.mois.field.appt-slots" />
                  <span style={{ color: '#606060' }}>× 5 minutes</span>
                </div>
                <div className="pb-row" style={{ gap: 6, paddingTop: 3 }}>
                  <span className="pb-form__label" style={{ width: 62 }}>Visit Reason</span>
                  <PBLookup w={260} name="visit-reason" fieldId="host.mois.field.visit-reason" value={reason} onChange={setReason} onKeyDown={event=>{if(isCall290(patient.chart)&&['Enter','Tab'].includes(event.key)){const text=COVID_SNIPPETS[reason.toUpperCase()];if(text){if(event.key==='Enter')event.preventDefault();setReason(text)}}if(isNhvsuc132(patient.chart)&&['Enter','Tab'].includes(event.key)){const g=Object.values(NHVSUC132_BOOKINGS).find(g=>g.snippet===reason);if(g){if(event.key==='Enter')event.preventDefault();setReason(g.reason)}}if(isPostpartumBooking(patient.chart)&&['Tab','Enter'].includes(event.key)){const person=postpartumBookingPerson(patient.chart);if(person&&reason===person.snippet){if(event.key==='Enter')event.preventDefault();setReason(person.reason)}}if(isMaternity257(patient.chart)&&['Tab','Enter'].includes(event.key)){const key=reason.replace(/^`/,'').toUpperCase();const text=Object.entries(MATERNITY257_SNIPPETS).find(([code])=>code===key)?.[1];if(text){if(event.key==='Enter')event.preventDefault();setReason(text)}}if(isKidneySource(patient.chart)&&['Tab','Enter'].includes(event.key)){const key=reason.replace(/^`/,'').toUpperCase();if(key in KIDNEY_VISIT_SNIPPETS){if(event.key==='Enter')event.preventDefault();setReason(KIDNEY_VISIT_SNIPPETS[key as keyof typeof KIDNEY_VISIT_SNIPPETS])}}if(isWellnessSource(patient.chart)&&['Tab','Enter'].includes(event.key)&&reason==='`WC'){if(event.key==='Enter')event.preventDefault();setReason('WELLNESS CHECK')}if(isBpmhScheduler(patient.chart)&&['Enter','Tab'].includes(event.key)&&reason==='`LTC03'){if(event.key==='Enter')event.preventDefault();setReason(BPMH_REASON)}if(patient.chart===CN_ADM_CHART&&['Enter','Tab'].includes(event.key)&&reason.toUpperCase()==='`C21'){if(event.key==='Enter')event.preventDefault();setReason(CN_ADM_REASON)}if(patient.chart==='900219'&&event.key==='Tab'){const text=STATION_REASONS[reason as keyof typeof STATION_REASONS];if(text)setReason(text)}if(event.key==='Enter'||event.key==='Tab'){const sop=isNhvcSopSource(patient.chart)?nhvcSopCase(patient.chart):null;if(sop&&reason===sop.snippet){if(event.key==='Enter')event.preventDefault();setReason(sop.reason)}const source=nhvcAssessmentCase(patient.chart);if(source&&reason===source.snippet){if(event.key==='Enter')event.preventDefault();setReason(source.reason)}}}} />
                </div>
              </PBGroup>

              {/* the History list: two lines per encounter, as the capture shows */}
              <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }} data-tutorial-id="host.mois.field.appt-history">
                <div className="pb-dw" style={{ height: 150 }}>
                  <div className="pb-dw__scroll">
                    <table className="pb-dw__table">
                      <thead>
                        <tr>
                          <th style={{ width: 150 }}>History</th>
                          <th>Provider / Reason</th>
                          <th style={{ width: 40 }}>Code</th>
                        </tr>
                      </thead>
                      <tbody>
                        {history.map((h, i) => (
                          <tr key={i}>
                            <td>{h.date}</td>
                            <td>{h.who}<br /><span style={{ paddingLeft: 12, color: '#404040' }}>{h.reason}</span></td>
                            <td>{h.code}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div style={{ padding: '2px 3px', color: '#404040' }}>Total Records: {history.length}</div>
              </div>

              <div className="pb-row" style={{ gap: 6 }}>
                <span className="pb-form__label">Service Group:</span>
                <PBSelect w={200} options={['', 'PRIMARY CARE', 'MATERNITY']} />
              </div>
            </div>
          </div>

          {/* ---- right: Availability ---- */}
          <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minWidth: 0 }} data-tutorial-id="host.mois.field.appt-availability">
            <div className="pb-band">Availability</div>
            <div className="pb-row" style={{ gap: 4, padding: '3px 4px', flex: 'none' }}>
              <span className="pb-form__label">Select:</span>
              <PBSelect w={190} options={[...daybookProviders.map((p) => p.provider),...(isIce2026(patient.chart)?[ICE2026_PROVIDER]:[])]} data-tutorial-id={isNhvcSopSource(patient.chart)?'host.mois.field.nhvc-sop-availability-provider':isPhaseIIGroupProfile(patient.chart)?'host.mois.field.phaseii-availability-provider':isCihFallsSource(patient.chart)?'host.mois.field.cih-falls-availability-provider':patient.chart==='900129'?'host.mois.field.cih-workflow-availability-provider':patient.chart==='900174'?'host.mois.field.cih-oat-availability-provider':['900211','900212'].includes(patient.chart)?'host.mois.field.nhvc-assessment-availability-provider':'host.mois.field.appt-availability-provider'} value={provider} onChange={(e) => setProvider(e.target.value)} />
              <PBButton size="sm" onClick={() => setDate(stampOf(offset - 7))}>&lt;&lt;</PBButton>
              <PBButton size="sm" onClick={() => setDate(stampOf(offset - 1))}>&lt;</PBButton>
              <PBInput w={90} align="center" value={date} onChange={(e) => setDate(e.target.value)} />
              <PBButton size="sm" onClick={() => setDate(stampOf(offset + 1))}>&gt;</PBButton>
              <PBButton size="sm" onClick={() => setDate(stampOf(offset + 7))}>&gt;&gt;</PBButton>
              <PBButton size="sm" onClick={() => setDate(stampOf(0))}>Today</PBButton>
              <PBButton size="sm">Refresh</PBButton>
            </div>
            <div className="pb-band" style={{ justifyContent: 'center' }}>{longDate(date)}</div>
            {/* the day on a quarter-hour axis; double-clicking an empty
                quarter writes its time into Detail */}
            <div style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto', background: '#fff', border: '1px solid #9a9a9a' }}>
              <div style={{ position: 'relative' }}>
                {HOURS.flatMap((h) => QUARTERS.map((q) => (
                  <div
                    key={`${h}${q}`}
                    onDoubleClick={() => { setHr(pad2(h)); setMn(q) }}
                    style={{
                      display: 'flex', height: ROW_H,
                      borderBottom: q === '45' ? '1px solid #9a9a9a' : '1px dashed #dcdcdc',
                    }}
                  >
                    <div style={{ width: 44, flex: 'none', textAlign: 'right', padding: '0 4px', fontWeight: q === '00' ? 700 : 400, color: q === '00' ? '#000' : '#606060' }}>
                      {q === '00' ? `${h}:00` : `:${q}`}
                    </div>
                  </div>
                )))}
                {booked.map((r) => {
                  const top = ((Number(r.hr) - HOURS[0]!) * 4 + Number(r.mn) / 15) * ROW_H
                  const height = Math.max(ROW_H, (Number(r.n) || 3) / 3 * ROW_H) - 1
                  if (top < 0) return null
                  return (
                    <div
                      key={r.key}
                      style={{
                        position: 'absolute', left: 48, width: 200, top, height,
                        border: '1px solid #404040', borderLeft: `4px solid ${VISIT_CODE_FILL[r.code] ?? '#808080'}`,
                        background: '#fff', padding: '0 3px', overflow: 'hidden', lineHeight: '13px', fontSize: 11,
                      }}
                    >
                      {r.last ? `${r.last}, ${r.first}` : <i>Empty</i>}<br />{r.reason.toUpperCase()}<br />{r.code}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {waitingKey && <div role={bookingIssue ? 'alert' : 'status'} style={{ padding: '4px 10px', background: '#fff4cc' }}>
          {bookingIssue || 'Waiting list training entry. Confirm the provider, date, time and reason before saving.'}
        </div>}
        <div className="pb-row" style={{ justifyContent: 'center', gap: 10, padding: '4px 0 8px', flex: 'none' }}>
          <PBButton command="save-appointment" onClick={save} disabled={!waitingKey && (!canCreateIce2026Appointment(patient.chart,{provider,date,hr,mn,slots,chart,first,last,code,mode,location,resource,reason})||!sourceCallValid()||!harbourValid()||!validPostpartumBooking(patient.chart,{provider,date,hr,mn,slots,chart,first,last,code,mode,location,resource,reason})||!validSus251Appointment(patient.chart,{provider,date,hr,mn,slots,chart,code,mode,location,resource,reason})||!validBpmhAppointment(patient.chart,{provider,date,hr,mn,slots,chart,first,last,code,mode,location,resource,reason})|| (isMaternity257(patient.chart)?(!timeReady||!validMaternity257Appointment(patient.chart,{provider,date,hr,mn,slots,chart,first,last,code,mode,location,resource,reason})||!programmeBlock&&!patientChosen):phaseII?!phaseIIReservationValid:programme?(!programmeValid||!timeReady||(!programmeBlock&&!(patientChosen&&chart===patient.chart&&location))):harbour?!harbourValid():sourceProfile&&!(timeReady&&patientChosen&&chart===patient.chart&&reason.trim()&&location)))}>
            Save Appointment
          </PBButton>
          <PBButton command="cancel-appointment" onClick={close}>
            Cancel Appointment
          </PBButton>
        </div>
    </ModalWindow>{sourceDoubleWarning&&<PBMessageBox title="Multiple Appointments" icon="warn" tutorialId="host.mois.dialog.call290-double-book" buttons={[{label:'Continue',value:'continue',command:'call290-double-continue'},{label:'Cancel',value:'cancel',command:'call290-double-cancel'}]} onClose={answer=>{setSourceDoubleWarning(false);if(answer==='continue'){confirmCall290Double();save()}}}>Another actual chart is booked at this date and time. The supplied clinic explicitly permits two appointments at09:00. Continue only with the provided second appointment; retain the original peer. Source body supplies the warning/override behavior; exact original wording is unavailable.</PBMessageBox>}{sourceChartLookup&&<AdvancedLookupDialog chart={chart} roster={patientRoster} zIndex={110} onPick={selected=>{rememberCall290Lookup(selected);pickChart(selected);setSourceChartLookup(false)}} onClose={()=>setSourceChartLookup(false)}/>}
  </>)
}

function longDate(stamp: string): string {
  const [y, m, d] = stamp.split('.').map(Number) as [number, number, number]
  const date = new Date(Date.UTC(y, (m || 1) - 1, d || 1))
  if (Number.isNaN(date.getTime())) return stamp
  return new Intl.DateTimeFormat('en-CA', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
    .format(date).replace(', ', ' ')
}

registerAreaWindow('new-appointment', NewAppointmentDialog)
