import { useState } from 'react'
import { PBCheckbox, PBDataWindow, PBInput, PBPatientBand, PBRadio, PBSelect } from '../../pb'
import { RESOURCES, VISIT_CODE_FILL } from '../../data/daybook'
import { daybookProviders } from '../../data/mois'
import { usePatientRoster } from '../../data/patient-context'
import { schedulerExtras, useSchedulerExtras, groupKeyOf, type Series } from '../../data/schedulerExtras'
import { schedulerStore, useSchedulerStore, stampOf, offsetOfStamp } from '../../data/schedulerStore'
import { useScreenReport } from '../../host/screen-state'
import { AdvancedLookupDialog } from '../AdvancedLookupDialog'
import { WorkspaceDialogFrame, DialogButton } from '../WorkspaceDialogFrame'
import { type AreaWindowProps, registerAreaWindow } from '../areaWindowRegistry'
import { seriesConflicts, seriesDates } from './AppointmentSeriesWindows'

/** CIH 84884916 / 90739674, 90739676, 90739678, 90739679.
 * Native signed/billed record lifecycle is not inferred: editing is bounded to
 * this simulator's synthetic series records, preserving their keys and links. */
export function seriesRecords(series: Series) {
  const state = schedulerStore.get()
  return state.added.filter(item => series.keys.includes(item.key) && !state.removed.includes(item.key)).map(item => ({
    ...item.row, key: item.key, provider: item.provider, offset: item.offset, date: stampOf(item.offset), as: state.statuses[item.key] ?? item.row.as,
  })).sort((a, b) => a.offset - b.offset)
}
export function selectedGroupSeries(): string | null {
  const extras = schedulerExtras.get(), visit = extras.currentVisit
  if (!visit?.series) return null
  return extras.series.find(series => series.kind === 'group' && series.provider === visit.provider && series.hr === visit.hr && series.mn === visit.min && Object.values(series.offsets).includes(offsetOfStamp(visit.date)))?.id ?? null
}
const columns = [
  { key: 'date', header: 'Date', width: 84 }, { key: 'hr', header: 'HR', width: 28 }, { key: 'mn', header: 'MN', width: 28 },
  { key: 'code', header: 'Code', width: 42 }, { key: 'n', header: '#', width: 28 }, { key: 'provider', header: 'Provider', width: 170 },
  { key: 'reason', header: 'Visit Reason', width: 180 }, { key: 'loc', header: 'Service Location', width: 145 }, { key: 'resource', header: 'Resource', width: 75 }, { key: 'room', header: 'Room', width: 50 }, { key: 'as', header: 'AS', width: 35 },
]
export function ExistingSeriesMenu({ id, close, create }: { id: string; close: () => void; create: () => void }) {
  const extras = useSchedulerExtras(), state = useSchedulerStore(), roster = usePatientRoster()
  const series = extras.series.find(series => series.id === id)!
  const records = seriesRecords(series)
  const [mode, setMode] = useState<'new' | 'provider' | 'details' | 'add-series' | 'add-today'>('details')
  const [stage, setStage] = useState<'choice' | 'editor' | 'lookup' | 'conflicts'>('choice')
  const [picked, setPicked] = useState<string[]>(() => records.map(row => row.key))
  const [provider, setProvider] = useState('')
  const [hour, setHour] = useState(series.hr), [minute, setMinute] = useState(series.mn), [slots, setSlots] = useState(series.slots)
  const [visitMode, setVisitMode] = useState(records[0]?.mode ?? 'DE'), [resource, setResource] = useState(records[0]?.resource ?? ''), [room, setRoom] = useState(records[0]?.room ?? '')
  const [code, setCode] = useState(series.code), [reason, setReason] = useState(series.reason), [location, setLocation] = useState(series.loc)
  const [pattern, setPattern] = useState(false), [start, setStart] = useState(records[0]?.date ?? stampOf(0)), [count, setCount] = useState(String(new Set(records.map(row => row.date)).size))
  const [endByMode, setEndByMode] = useState(false), [endBy, setEndBy] = useState(records[records.length - 1]?.date ?? start)
  const [newPattern, setNewPattern] = useState<'Daily' | 'Weekly' | 'Monthly' | 'Yearly'>('Weekly'), [every, setEvery] = useState('1')
  const [weekdays, setWeekdays] = useState([new Date(start.replace(/\./g, '-') + 'T00:00:00Z').getUTCDay()]), [monthDay, setMonthDay] = useState(start.slice(8))
  const [patient, setPatient] = useState('')
  const [conflicts, setConflicts] = useState<ReturnType<typeof seriesConflicts>>([])
  useScreenReport({ window: stage === 'choice' ? 'appointment-series-choice' : stage === 'lookup' ? 'advanced-lookup-service' : stage === 'conflicts' ? 'appointment-conflicts' : mode === 'provider' ? 'series-change-provider' : mode.startsWith('add') ? 'series-add-patient' : 'series-change-detail', selectedSeriesAppointments: picked.length })
  const selected = records.filter(row => picked.includes(row.key))
  const first = records[0]
  const chart = roster.find(client => client.chart === first?.chart)
  const activate = () => {
    if (mode === 'new') { create(); return }
    setStage(mode.startsWith('add') ? 'lookup' : 'editor')
  }
  const syncVisits = (rows: ReturnType<typeof seriesRecords>, newProvider?: string, change?: { hr?: string; min?: string; n?: string; code?: string; desc?: string; loc?: string }) => {
    if (series.kind !== 'group') return
    const visitKeys = new Set(rows.map(row => `${row.date}|${row.hr}|${row.mn}|${row.provider}`))
    for (const visit of extras.addedVisits.filter(visit => visitKeys.has(groupKeyOf(visit)))) {
      const oldKey = groupKeyOf(visit)
      const updated = { ...visit, ...change, ...(newProvider ? { provider: newProvider } : {}) }
      schedulerExtras.updateVisit(oldKey, updated)
    }
  }
  const replacementDates = () => seriesDates({ pattern: newPattern, every: Number(every) || 1, weekdays, dailyWeekdays: false, monthMode: 'day', monthDay: Number(monthDay) || 1, ordinal: 'first', ordinalDay: 1, yearMonth: Number(start.slice(5, 7)) - 1, yearDay: Number(start.slice(8)), start, endMode: endByMode ? 'by' : 'after', endBy, endAfter: Number(count) })
  const apply = () => {
    if (mode === 'provider') {
      selected.forEach(row => schedulerStore.updateAppointment(row.key, { provider }))
      syncVisits(selected, provider)
      if (selected.length === records.length) schedulerExtras.updateSeries(id, { provider })
      schedulerExtras.done('series-provider-changed')
    } else if (mode.startsWith('add')) {
      const client = roster.find(client => client.chart === patient)
      if (!client) return
      const candidates = mode === 'add-today' ? selected.filter(row => row.offset === offsetOfStamp(extras.currentVisit?.date ?? stampOf(state.current?.offset ?? 0))) : selected
      const dates = [...new Set(candidates.map(row => row.offset))]
      const booked = dates.flatMap(offset => {
        const row = candidates.find(row => row.offset === offset)!
        if (records.some(record => record.offset === offset && record.chart === patient)) return []
        return [{ provider: row.provider, offset, draft: { hr: row.hr, mn: row.mn, slots: row.n, chart: patient, first: client.first.toUpperCase(), last: client.last.toUpperCase(), reason: row.reason, code: row.code }, extra: { mode: row.mode, loc: row.loc, resource: row.resource, room: row.room } }]
      })
      const keys = schedulerStore.bookMany(booked)
      schedulerExtras.updateSeries(id, { keys: [...series.keys, ...keys], offsets: { ...series.offsets, ...Object.fromEntries(keys.map((key, index) => [key, booked[index]!.offset])) }, charts: [...new Set([...series.charts, patient])] })
      for (const visit of extras.addedVisits.filter(visit => dates.includes(offsetOfStamp(visit.date)) && visit.provider === series.provider && visit.hr === series.hr && visit.min === series.mn)) {
        const key = groupKeyOf(visit), group = extras.groups[key]
        if (group && !group.patients.some(row => row.chart === patient)) schedulerExtras.setGroup(key, { patients: [...group.patients, { chart: patient, first: client.first.toUpperCase(), last: client.last.toUpperCase(), code, mode: 'DE', reason, issue: '', services: '', as: '', ds: 'I', bs: 'I', t: '-' }] }, group)
      }
      schedulerExtras.done(mode === 'add-today' ? 'series-client-added-today' : 'series-client-added')
    } else if (pattern) {
      // Source: recurrence replacement deletes the current series. Preserve the
      // relative occurrence's synthetic linked statuses/notes in replacement keys.
      const dates = replacementDates()
      const sourceDates = [...new Set(records.map(row => row.date))]
      const attendees = (date: string, index: number) => {
        if (series.kind === 'patient') return records.filter(row => row.date === sourceDates[0])
        const oldDate = sourceDates.includes(date) ? date : sourceDates[index]
        const oldRows = records.filter(row => row.date === oldDate)
        return oldRows.length ? oldRows : [{ ...records[0]!, chart: '', first: 'GROUP_VISIT', last: 'SERIES' }]
      }
      const originals = dates.flatMap((date, index) => attendees(date, index))
      const items = dates.flatMap((date, index) => attendees(date, index).map(row => ({ provider: row.provider, offset: offsetOfStamp(date), draft: { hr: hour, mn: minute, slots, chart: row.chart, first: row.first, last: row.last, reason, code }, extra: { ...row, hr: hour, mn: minute, n: slots, reason, code, loc: location, mode: visitMode, resource, room } })))
      const keys = schedulerStore.bookMany(items)
      keys.forEach((key, index) => { const original = originals[index]; if (original) schedulerStore.pasteEncounter(key, original.key) })
      schedulerStore.deleteAppointments(series.keys)
      schedulerExtras.updateSeries(id, { keys, offsets: Object.fromEntries(keys.map((key, index) => [key, items[index]!.offset])), hr: hour, mn: minute, slots, code, reason, loc: location })
      if (series.kind === 'group') {
        const oldVisits = extras.addedVisits.filter(visit => visit.provider === series.provider && visit.hr === series.hr && visit.min === series.mn && records.some(row => row.date === visit.date));
        const base = oldVisits[0], group = base ? extras.groups[groupKeyOf(base)] : undefined;
        oldVisits.forEach(visit => schedulerExtras.removeVisit(groupKeyOf(visit)));
        dates.forEach((date, index) => { if (base) { const original = oldVisits.find(visit => visit.date === date) ?? oldVisits[index]; const originalGroup = original ? extras.groups[groupKeyOf(original)] : group ? { ...group, patients: [] } : undefined; schedulerExtras.addVisit({ ...base, date, hr: hour, min: minute, n: slots, code, desc: reason, loc: location }, originalGroup, originalGroup) } });
      }
      schedulerExtras.done('series-pattern-changed')
    } else {
      selected.forEach(row => schedulerStore.updateAppointment(row.key, { row: { hr: hour, mn: minute, n: slots, code, reason, loc: location, mode: visitMode, resource, room } }))
      syncVisits(selected, undefined, { hr: hour, min: minute, n: slots, code, desc: reason, loc: location })
      if (selected.length === records.length) schedulerExtras.updateSeries(id, { hr: hour, mn: minute, slots, code, reason, loc: location })
      schedulerExtras.done('series-details-changed')
    }
    close()
  }
  const proceed = () => {
    if (!selected.length || (mode === 'provider' && !provider)) return
    if (mode === 'details' && (!hour || !slots || !code || (pattern && (!/^\d{4}\.\d{2}\.\d{2}$/.test(start) || Number(count) < 1)))) return
    const dates = mode === 'details' && pattern ? replacementDates() : [...new Set(selected.map(row => row.date))]
    if (!dates.length) return
    const conflictState = { ...state, removed: [...state.removed, ...selected.map(row => row.key)] }
    const found = mode.startsWith('add') ? [] : dates.flatMap(date => seriesConflicts(conflictState, mode === 'provider' ? [provider] : [...new Set(selected.map(row => row.provider))], selected.filter(row => row.date === date && row.chart).map(row => row.chart), [date], hour, minute, slots))
    if (found.length) { setConflicts(found); setStage('conflicts') } else apply()
  }
  const toggle = (key: string, on: boolean) => setPicked(list => on ? [...new Set([...list, key])] : list.filter(item => item !== key))
  const grid = <><div className="pb-row" style={{ padding: '5px 8px', justifyContent: 'space-between', background: '#e0e0e0' }}><b>{mode === 'provider' ? 'Select Remaining Appointment(s) to Change the Provider' : mode.startsWith('add') ? 'Select Appointment(s) to Add Patient' : 'Select Remaining Appointment(s) to Change the Appointment Detail'}</b><span><DialogButton id="series-select-all" onClick={() => setPicked(records.map(row => row.key))}>Select All</DialogButton><DialogButton id="series-clear-selection" onClick={() => setPicked([])}>Clear Selections</DialogButton></span></div><div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', margin: '0 8px 8px' }}><PBDataWindow current={-1} rows={records} rowFill={row => picked.includes(row.key) ? '#00ff00' : undefined} columns={[{ key: 'select', header: 'Select', width: 46, render: row => <PBCheckbox checked={picked.includes(row.key)} onChange={on => toggle(row.key, on)} tutorialId={`host.mois.field.series-select-${row.date.replace(/\./g, '')}`} /> }, ...columns]} /></div></>
  if (stage === 'choice') return <WorkspaceDialogFrame id="appointment-series-choice" title={series.kind === 'group' ? 'Group Visit Appointment Series' : 'Patient Appointment Series'} width={360} height={series.kind === 'group' ? 385 : 300} onClose={close} controls={false} zIndex={92}><div style={{ padding: '16px 24px', display: 'grid', gap: 10 }}><div className="pb-row" style={{ gap: 14 }}><svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M16 3 L30 28 H2 Z" fill="#f4c400" stroke="#8a6d00" /><rect x="14.6" y="11" width="2.8" height="10" fill="#000" /><rect x="14.6" y="23" width="2.8" height="2.8" fill="#000" /></svg><span>This is one appointment in {series.kind === 'group' ? 'a group visit ' : 'a '}series.</span></div><div>What would you want to do?</div><div>Create Series</div><PBRadio name="series-choice" label={series.kind === 'group' ? 'New group visit appointment series' : 'New appointment series'} checked={mode === 'new'} onChange={() => setMode('new')} tutorialId="host.mois.field.series-choice-new" /><div>Modify Existing Series</div><PBRadio name="series-choice" label="Change the series provider" checked={mode === 'provider'} onChange={() => setMode('provider')} tutorialId="host.mois.field.series-choice-provider" /><PBRadio name="series-choice" label="Change the series detail and/or pattern" checked={mode === 'details'} onChange={() => setMode('details')} tutorialId="host.mois.field.series-choice-details" />{series.kind === 'group' && <><div>Add Patient to</div><PBRadio name="series-choice" label="The series" checked={mode === 'add-series'} onChange={() => setMode('add-series')} tutorialId="host.mois.field.series-choice-add-series" /><PBRadio name="series-choice" label="Today only" checked={mode === 'add-today'} onChange={() => setMode('add-today')} tutorialId="host.mois.field.series-choice-add-today" /></>}</div><div className="pb-row" style={{ justifyContent: 'center', gap: 8 }}><DialogButton id="series-choice-ok" onClick={activate}>Ok</DialogButton><DialogButton id="series-choice-cancel" onClick={close}>Cancel</DialogButton></div></WorkspaceDialogFrame>
  if (stage === 'lookup') return <AdvancedLookupDialog chart={patient} roster={roster} onPick={chart => { setPatient(chart); setStage('editor') }} onClose={close} zIndex={92} />
  if (stage === 'conflicts') return <WorkspaceDialogFrame id="series-edit-conflicts" title="Appointment Conflicts" width={940} height={500} onClose={() => setStage('editor')} controls={false} zIndex={96}><div style={{ padding: 12 }}>The appointment series conflicts with the following appointments or slots:</div><PBDataWindow current={-1} rows={conflicts} columns={[{ key: 'kind', header: 'Conflicts with', width: 88 }, { key: 'provider', header: 'Provider', width: 160 }, { key: 'patient', header: 'Patient', width: 160 }, { key: 'date', header: 'Date', width: 90 }, { key: 'time', header: 'Time', width: 60 }, { key: 'reason', header: 'Visit Reason', width: 180 }]} /><div className="pb-row" style={{ justifyContent: 'center', gap: 8, padding: 12 }}><DialogButton id="series-edit-ignore-conflicts" onClick={apply}>Ignore Conflicts, Continue</DialogButton><DialogButton id="series-edit-try-again" onClick={() => setStage('editor')}>Cancel, Try Again</DialogButton></div></WorkspaceDialogFrame>
  return <WorkspaceDialogFrame id="series-editor" title={mode === 'provider' ? `${series.kind === 'group' ? 'Group Visit' : 'Patient'} Appointment Series - Change Provider` : mode.startsWith('add') ? 'Appointment Series - Add Patient' : `${series.kind === 'group' ? 'Group Visit' : 'Patient'} Appointment Series - Change Detail / Pattern`} width={960} height={610} onClose={close} controls={false} zIndex={92}>{first && (series.kind === 'group' ? <div style={{ padding: '8px 12px', borderBottom: '1px solid #ccc' }}>Group Visit with: {series.provider} &nbsp; Topic: {series.reason}</div> : <PBPatientBand layout="grid" labelStyle={{ color: '#fff', fontSize: 10 }} style={{ background: 'linear-gradient(#2f6fb4, #1c4f8c)', color: '#fff', padding: '4px 8px', display: 'grid', gridTemplateColumns: '90px 210px 150px 70px 140px 1fr' }} cells={[{ label: 'CHART NO.', value: first.chart }, { label: 'PATIENT (F/M/L)', value: `${first.first} ${first.last}` }, { label: 'DATE OF BIRTH', value: chart?.dob ?? '' }, { label: 'GENDER', value: chart?.gender ?? '' }, { label: 'BC HEALTH NO.', value: chart?.bchn ?? '' }, { label: 'PREFERRED PHONE NUMBER', value: chart?.home ?? '' }]} />)}{mode === 'provider' ? <div style={{ padding: 12 }}><b>Select New Provider</b><div className="pb-row" style={{ marginTop: 8, gap: 8 }}>Name:<PBSelect value={provider} onChange={event => setProvider(event.target.value)} options={['', ...daybookProviders.map(provider => provider.provider)]} w={340} style={{ background: '#ffff99' }} data-tutorial-id="host.mois.field.series-change-provider" /></div></div> : mode === 'details' ? <div style={{ padding: 12, display: 'flex', gap: 30 }}><div style={{ display: 'grid', gridTemplateColumns: '112px 250px', gap: 5 }}><b style={{ gridColumn: 'span 2' }}>Appointment Detail</b><span>Time of Day:</span><span><PBInput w={34} value={hour} onChange={event => setHour(event.target.value)} data-tutorial-id="host.mois.field.series-change-hour" /><PBInput w={34} value={minute} onChange={event => setMinute(event.target.value)} data-tutorial-id="host.mois.field.series-change-minute" /></span><span># of Slots:</span><PBInput w={45} value={slots} onChange={event => setSlots(event.target.value)} data-tutorial-id="host.mois.field.series-change-slots" /><span>Visit Code:</span><PBSelect options={[code, ...Object.keys(VISIT_CODE_FILL).filter(value => value !== code)]} value={code} onChange={event => setCode(event.target.value)} data-tutorial-id="host.mois.field.series-change-code" /><span>Visit Mode:</span><PBSelect options={['DE', 'TL', 'VC', 'IN']} value={visitMode} onChange={event => setVisitMode(event.target.value)} data-tutorial-id="host.mois.field.series-change-mode" /><span>Visit Reason:</span><PBInput value={reason} onChange={event => setReason(event.target.value)} data-tutorial-id="host.mois.field.series-change-reason" /><span>Service Location:</span><PBSelect options={[location, ...new Set(['PRINCE GEORGE CLINIC', ...daybookProviders.map(provider => provider.loc)])].filter((value, index, values) => values.indexOf(value) === index)} value={location} onChange={event => setLocation(event.target.value)} data-tutorial-id="host.mois.field.series-change-location" /><span>Resource:</span><PBSelect options={['', ...RESOURCES]} value={resource} onChange={event => setResource(event.target.value)} data-tutorial-id="host.mois.field.series-change-resource" /><span>Room:</span><PBInput value={room} onChange={event => setRoom(event.target.value)} data-tutorial-id="host.mois.field.series-change-room" /></div><div style={{ display: 'grid', alignContent: 'start', gap: 10 }}><PBCheckbox label="Change Appointment Series Recurrence Pattern" checked={pattern} onChange={setPattern} tutorialId="host.mois.field.series-change-pattern" /><b>Recurrence Pattern</b><div className="pb-row" style={{ gap: 12 }}>{(['Daily', 'Weekly', 'Monthly', 'Yearly'] as const).map(value => <PBRadio key={value} name="series-edit-pattern" label={value} disabled={!pattern} checked={newPattern === value} onChange={() => setNewPattern(value)} tutorialId={`host.mois.field.series-edit-${value.toLowerCase()}`} />)}</div><span>Recur every <PBInput disabled={!pattern} w={40} value={every} onChange={event => setEvery(event.target.value)} data-tutorial-id="host.mois.field.series-edit-every" /> {newPattern === 'Monthly' ? 'month(s)' : newPattern === 'Daily' ? 'day(s)' : newPattern === 'Yearly' ? 'year(s)' : 'week(s)'} on:</span>{newPattern === 'Weekly' && <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, auto)', gap: 4 }}>{['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day, index) => <PBCheckbox key={day} label={day} disabled={!pattern} checked={weekdays.includes(index)} onChange={on => setWeekdays(days => on ? [...days, index] : days.filter(day => day !== index))} tutorialId={`host.mois.field.series-edit-${day.toLowerCase()}`} />)}</div>}{newPattern === 'Monthly' && <span>Day <PBInput w={40} disabled={!pattern} value={monthDay} onChange={event => setMonthDay(event.target.value)} data-tutorial-id="host.mois.field.series-edit-month-day" /> of every month</span>}<span>Duration of Series</span><label>Start: <PBInput disabled={!pattern} value={start} onChange={event => setStart(event.target.value)} data-tutorial-id="host.mois.field.series-change-start" /></label><span className="pb-row"><PBRadio name="series-edit-end" label="End By" disabled={!pattern} checked={endByMode} onChange={() => setEndByMode(true)} tutorialId="host.mois.field.series-edit-end-by-mode" /><PBInput disabled={!pattern || !endByMode} value={endBy} onChange={event => setEndBy(event.target.value)} data-tutorial-id="host.mois.field.series-edit-end-by" /></span><span className="pb-row"><PBRadio name="series-edit-end" label="End after" disabled={!pattern} checked={!endByMode} onChange={() => setEndByMode(false)} tutorialId="host.mois.field.series-edit-end-after-mode" /><PBInput w={50} disabled={!pattern || endByMode} value={count} onChange={event => setCount(event.target.value)} data-tutorial-id="host.mois.field.series-change-count" /> occurrences</span></div></div> : <div style={{ padding: 12 }}>Add selected fictional patient to {mode === 'add-today' ? 'today only' : 'selected series appointments'}. No chart is created.</div>}{grid}<div className="pb-row" style={{ justifyContent: 'center', gap: 8, padding: 8 }}><DialogButton id="series-edit-ok" onClick={proceed} disabled={!picked.length || mode === 'provider' && !provider}>{mode === 'provider' ? 'Continue' : 'Ok'}</DialogButton><DialogButton id="series-edit-cancel" onClick={close}>Cancel</DialogButton></div></WorkspaceDialogFrame>
}

function CancelRecurring({ args, close }: AreaWindowProps) {
  const extras = useSchedulerExtras(), state = useSchedulerStore(), roster = usePatientRoster()
  const key = String(args.key ?? state.current?.key ?? '')
  const series = extras.series.find(series => series.keys.includes(key))
  const rows = series ? seriesRecords(series) : []
  const chart = roster.find(patient => patient.chart === rows[0]?.chart)
  const [many, setMany] = useState(false), [selecting, setSelecting] = useState(false), [picked, setPicked] = useState<string[]>(() => rows.map(row => row.key))
  useScreenReport({ window: selecting ? 'series-cancel-selection' : 'cancel-recurring-appointment', selectedSeriesAppointments: selecting ? picked.length : 1 })
  const cancel = (keys: string[]) => { keys.forEach(key => schedulerStore.setStatusByKey(key, 'C')); schedulerExtras.done('series-appointments-cancelled'); close() }
  return <WorkspaceDialogFrame id={selecting ? 'series-cancel-selection' : 'cancel-recurring-appointment'} title={selecting ? 'Appointment Series' : 'Cancel Recurring Appointment'} width={selecting ? 960 : 350} height={selecting ? 540 : 230} onClose={close} controls={false} zIndex={92}>{selecting ? <><PBPatientBand layout="grid" labelStyle={{ color: '#fff', fontSize: 10 }} style={{ background: 'linear-gradient(#2f6fb4, #1c4f8c)', color: '#fff', padding: '4px 8px', display: 'grid', gridTemplateColumns: '90px 210px 150px 70px 140px 1fr' }} cells={[{ label: 'CHART NO.', value: chart?.chart ?? '' }, { label: 'PATIENT (F/M/L)', value: chart ? `${chart.first} ${chart.last}` : '' }, { label: 'DATE OF BIRTH', value: chart?.dob ?? '' }, { label: 'GENDER', value: chart?.gender ?? '' }, { label: 'BC HEALTH NO.', value: chart?.bchn ?? '' }, { label: 'PREFERRED PHONE NUMBER', value: chart?.home ?? '' }]} /><div style={{ padding: 12 }}>Select Remaining Appointment(s) to Cancel</div><div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex' }}><PBDataWindow current={-1} rows={rows} rowFill={row => picked.includes(row.key) ? '#00ff00' : undefined} columns={[{ key: 'select', header: 'Select', width: 46, render: row => <PBCheckbox checked={picked.includes(row.key)} onChange={on => setPicked(list => on ? [...list, row.key] : list.filter(key => key !== row.key))} tutorialId={`host.mois.field.series-cancel-${row.date.replace(/\./g, '')}`} /> }, ...columns]} /></div><div className="pb-row" style={{ justifyContent: 'center', gap: 8, padding: 8 }}><DialogButton id="series-cancel-selected-ok" onClick={() => cancel(picked)}>Ok</DialogButton><DialogButton id="series-cancel-selected-back" onClick={close}>Cancel</DialogButton></div></> : <><div style={{ padding: 20, display: 'grid', gap: 12 }}><span>This is one appointment in a series.</span><span>What would you want to cancel?</span><PBRadio name="series-cancel-choice" label="Just this one" checked={!many} onChange={() => setMany(false)} tutorialId="host.mois.field.series-cancel-one" /><PBRadio name="series-cancel-choice" label="Select from series" checked={many} onChange={() => setMany(true)} tutorialId="host.mois.field.series-cancel-many" /></div><div className="pb-row" style={{ justifyContent: 'center', gap: 8 }}><DialogButton id="series-cancel-choice-ok" onClick={() => many ? setSelecting(true) : cancel([key])}>Ok</DialogButton><DialogButton id="series-cancel-choice-back" onClick={close}>Cancel</DialogButton></div></>}</WorkspaceDialogFrame>
}
registerAreaWindow('cancel-recurring-appointment', CancelRecurring)
