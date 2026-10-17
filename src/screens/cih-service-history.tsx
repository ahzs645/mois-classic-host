import { useState, type ReactNode } from 'react'
import { useChartRecords } from '../data/chart-records'
import type { MoisRecord } from '../data/charts'
import { date } from '../data/charts/relations'
import { usePatient } from '../data/patient-context'
import { useScreenReport } from '../host/screen-state'
import { PBBand, PBButton, PBDataWindow, PBInput, PBLookup, PBMessageBox, PBPatientBannerBlue, PBSelect, PBTabs, PBTextArea } from '../pb'
import { ModalWindow } from './dialogKit'
import { CihDemographicLookup } from './cih-demographics-lookups'
import { saveCihDemographics, useCihRows, writeCihRows } from './cih-demographics-session'

export function CihServiceHistory({ episode, onClose }: { episode: MoisRecord; onClose: () => void }) {
  const patient = usePatient()
  const exported = useChartRecords('service_event')
  const all = useCihRows(patient.chart, 'service_event', exported)
  const events = all.filter(r => r.id_chart_service === episode.id_chart_service)
  const [selected, setSelected] = useState<MoisRecord | null>(null)
  const [encounterOpen, setEncounterOpen] = useState(false)
  const [eventOpen, setEventOpen] = useState(false)
  useScreenReport({ cihHistoryEvents: events.length, dialog: eventOpen ? 'cih-service-event' : encounterOpen ? 'cih-service-encounter' : 'cih-service-history' })
  return <>
    <ModalWindow id="cih-service-history" title="Summary" onClose={onClose} windowStyle={{ width: 820, height: 390 }}>
      <PBPatientBannerBlue bottom={[]} top={[{ label: 'CHART NO.', value: patient.chart, w: 90 }, { label: 'PATIENT (F/M/L)', value: patient.full, w: 280 }, { label: 'DATE OF BIRTH', value: patient.dob, w: 160 }, { label: 'GENDER', value: patient.gender }, { label: 'PERSONAL HEALTH NO.', value: patient.bchn }]} />
      <PBBand>SERVICE EVENTS [{events.length}]</PBBand>
      <PBDataWindow rows={events.map(r => ({ date: date(r.dtm_start), description: r.str_service_code_term ?? '', detail: r.str_phase ?? '', id: r.id_service_event ?? '' }))} columns={[{ key: 'date', header: 'Date', width: 90 }, { key: 'description', header: 'Description' }, { key: 'detail', header: 'Detail', width: 120 }, { key: 'link', header: 'Hyperlink', width: 80, render: r => <PBButton bare className="pb-link" command={`cih-event-link-${r.id}`} onClick={() => { setSelected(events.find(e => e.id_service_event === r.id) ?? null); setEncounterOpen(true) }}>↪</PBButton> }]} />
      <div className="pb-row" style={{ justifyContent: 'center', padding: 8 }}><PBButton command="cih-history-close" onClick={onClose}>Close</PBButton></div>
    </ModalWindow>
    {encounterOpen && selected && <ModalWindow id="cih-service-encounter" title="Encounter Detail Window" onClose={() => setEncounterOpen(false)} windowStyle={{ width: 820, height: 350 }}>
      <PBBand>Encounter — {date(selected.dtm_start)}</PBBand>
      <PBTabs tabs={['Encounter', 'Service(s)']} active="Service(s)" onChange={() => {}}>
        <PBBand>Services for Current Encounter</PBBand>
        <PBDataWindow rows={[{ event: selected.str_service_code_term ?? '', phase: selected.str_phase ?? '' }]} columns={[{ key: 'event', header: 'Service Event' }, { key: 'phase', header: 'Service Phase', width: 140 }]} onActivate={() => setEventOpen(true)} />
        <div className="pb-row" style={{ padding: 8, gap: 8 }}><PBButton command="cih-service-event-edit" onClick={() => setEventOpen(true)}>Edit</PBButton><PBButton command="cih-encounter-close" onClick={() => setEncounterOpen(false)}>Close</PBButton></div>
      </PBTabs>
    </ModalWindow>}
    {eventOpen && selected && <CihServiceEvent event={selected} onClose={() => { setEventOpen(false); setEncounterOpen(false) }} onUpdated={setSelected} />}
  </>
}

/** Editable event reached through Show History; local drafts are committed only
 * by Save. The source's phase and empty-episode confirmations stay separate. */
function CihServiceEvent({ event, onClose, onUpdated }: { event: MoisRecord; onClose: () => void; onUpdated: (row: MoisRecord) => void }) {
  const patient = usePatient()
  const exportedEpisodes = useChartRecords('chart_service')
  const episodes = useCihRows(patient.chart, 'chart_service', exportedEpisodes)
  const exportedEvents = useChartRecords('service_event')
  const events = useCihRows(patient.chart, 'service_event', exportedEvents)
  const [draft, setDraft] = useState(event)
  const [lookup, setLookup] = useState(false)
  const [relink, setRelink] = useState(false)
  const [cur, setCur] = useState(0)
  const [pending, setPending] = useState<MoisRecord | null>(null)
  const [confirm, setConfirm] = useState<'phase' | 'empty' | null>(null)
  const [deleteOriginal, setDeleteOriginal] = useState(false)
  const episode = episodes.find(r => r.id_chart_service === draft.id_chart_service)
  const [stopDate, setStopDate] = useState(episode?.dtm_end ?? '')
  const [stopReason, setStopReason] = useState(episode?.str_stop_code_term ?? '')
  const [stopNote, setStopNote] = useState(episode?.str_stop_note ?? '')
  const [generalNote, setGeneralNote] = useState(episode?.str_note ?? '')
  const [issues, setIssues] = useState<{issue: string; certainty: string}[]>(() => { try { return JSON.parse(event.cih_health_issues ?? '[]') } catch { return [] } })
  const [issueCur, setIssueCur] = useState(0)
  const [viewingHistory, setViewingHistory] = useState(false)
  const move = (target: MoisRecord) => {
    setDraft(d => ({ ...d, id_chart_service: target.id_chart_service, str_phase: d.str_phase === 'Initial' ? 'Follow Up' : d.str_phase }))
    setRelink(false)
    if (events.filter(r => r.id_chart_service === event.id_chart_service).length === 1) setConfirm('empty')
    else setConfirm(null)
  }
  const save = () => {
    writeCihRows(patient.chart, 'service_event', events.map(r => r.id_service_event === event.id_service_event ? { ...draft, cih_health_issues: JSON.stringify(issues) } : r), exportedEvents)
    let next = episodes.map(r => r.id_chart_service === draft.id_chart_service ? { ...r, dtm_end: stopDate, str_stop_code_term: stopReason, str_stop_note: stopNote, str_note: generalNote } : r)
    if (deleteOriginal && draft.id_chart_service !== event.id_chart_service) next = next.filter(r => r.id_chart_service !== event.id_chart_service)
    writeCihRows(patient.chart, 'chart_service', next, exportedEpisodes)
    saveCihDemographics(patient.chart)
    onUpdated(draft); onClose()
  }
  useScreenReport({ cihEventSourceValid: draft.cih_source === 'NH.Service List', cihEventCorrected: draft.cih_corrected === 'Y', cihEventRelinked: draft.id_chart_service !== event.id_chart_service })
  const field = (label: string, children: ReactNode) => <><span className="pb-form__label">{label}</span>{children}</>
  return <ModalWindow id="cih-service-event" title="Patient Service Event" onClose={onClose} windowStyle={{ width: 930, height: 654 }}>
    <div style={{ padding: '12px 12px 0', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <PBPatientBannerBlue top={[{ label: 'CHART NO.', value: patient.chart, w: 85 }, { label: 'PATIENT (F/M/L)', value: patient.full, w: 250 }, { label: 'DATE OF BIRTH', value: patient.dob, w: 185 }, { label: 'GENDER', value: patient.gender, w: 65 }, { label: 'PERSONAL HEALTH NO.', value: patient.bchn }]} bottom={[{ label: 'DATE', value: date(event.dtm_start), w: 100 }, { label: 'TIME', value: '09 : 00', w: 65 }, { label: 'VISIT', value: 'R', w: 40 }, { label: 'ATTENDING', value: 'TRAINING NURSE', w: 250 }, { label: 'SERVICE LOCATION', value: 'TRAINING CLINIC' }]} />
      <PBBand>Service Episode Detail</PBBand>
      <div className="pb-form" style={{ gridTemplateColumns: '90px 1fr 77px 1fr', gap: '3px 8px', padding: '8px 12px', border: '1px solid #aaa' }}>
        {field('Start Date:', <PBInput w={85} value={date(episode?.dtm_start)} readOnly />)}
        {field('Stop Date:', <PBInput w={85} value={stopDate} data-tutorial-id="host.mois.field.cih-event-stop-date" onChange={e => setStopDate(e.target.value)} />)}
        {field('Service Episode:', <PBInput w="100%" disabled value={episode?.str_service_code_term ?? ''} readOnly />)}
        {field('Stop Reason:', <PBLookup w="100%" value={stopReason} fieldId="host.mois.field.cih-event-stop-reason" onChange={setStopReason} />)}
        {field('Service MRP:', <PBLookup w="100%" value={episode?.str_service_mrp ?? ''} readOnly />)}
        {field('Stop Note:', <PBTextArea w="100%" rows={2} value={stopNote} onChange={e => setStopNote(e.target.value)} />)}
        {field('As a Member Of:', <PBLookup w="100%" value="PCIPT 1 PRG" readOnly />)}<span /><span />
        {field('General Note', <PBTextArea w="100%" rows={3} value={generalNote} onChange={e => setGeneralNote(e.target.value)} />)}<span /><span />
      </div>
      <PBBand>Current Service Event</PBBand>
      <div className="pb-form" style={{ gridTemplateColumns: '90px 370px', padding: '8px 12px', gap: '3px 8px' }}>
        {field('Service Phase:', <PBSelect w={120} options={['Initial', 'Follow Up', 'Discharge', 'One Time']} value={draft.str_phase ?? 'Initial'} data-tutorial-id="host.mois.field.cih-event-phase" onChange={e => setDraft(d => ({ ...d, str_phase: e.target.value }))} />)}
        {field('Service Event:', <PBLookup w="100%" value={draft.str_service_code_term ?? ''} readOnly name="cih-service-event" onDots={() => setLookup(true)} />)}
      </div>
      <PBBand>Health Issues for Service Event</PBBand>
      <div className="pb-cmdrow"><PBButton bare className="pb-cmdrow__btn" style={{ width: 100 }} command="cih-event-new-health-issue" onClick={() => { setIssues(v => [...v, { issue: '', certainty: '' }]); setIssueCur(issues.length) }}>New Health Issue</PBButton><PBButton bare className="pb-cmdrow__btn" style={{ width: 104 }} command="cih-event-delete-health-issue" disabled={!issues.length} onClick={() => { setIssues(v => v.filter((_, i) => i !== issueCur)); setIssueCur(0) }}>Delete Health Issue</PBButton></div>
      <div style={{ display: 'flex', flex: 1, minHeight: 100 }}><PBDataWindow style={{ flex: 1 }} rows={issues} current={issueCur} onCurrentChange={setIssueCur} columns={[{ key: 'issue', header: 'Health Issue', width: 520, render: (r, i) => <PBInput value={r.issue} w="100%" onChange={e => setIssues(v => v.map((r, n) => n === i ? { ...r, issue: e.target.value } : r))} /> }, { key: 'certainty', header: 'Certainty', width: 130, render: (r, i) => <PBInput value={r.certainty} w="100%" onChange={e => setIssues(v => v.map((r, n) => n === i ? { ...r, certainty: e.target.value } : r))} /> }]} empty={false} /></div>
      <div className="pb-row" style={{ padding: '14px 0', gap: 8 }}>
        <PBButton command="cih-change-linked-episode" onClick={() => setRelink(true)}>Change Linked Service Episode...</PBButton><span className="pb-row__spacer" />
        <PBButton command="cih-event-save" onClick={save}>Save</PBButton><PBButton command="cih-event-cancel" onClick={onClose}>Cancel</PBButton><span className="pb-row__spacer" /><PBButton command="cih-event-view-history" onClick={() => setViewingHistory(true)}>View History...</PBButton>
      </div>
    </div>
    {viewingHistory && episode && <CihServiceHistory episode={episode} onClose={() => setViewingHistory(false)} />}
    {lookup && <CihDemographicLookup kind="event" onClose={() => setLookup(false)} onSelect={v => setDraft(d => ({ ...d, str_service_code_term: v, cih_source: 'NH.Service List', cih_corrected: 'Y' }))} />}
    {relink && <ModalWindow id="cih-link-episode" title="Change Linked Service Episode" onClose={() => setRelink(false)} windowStyle={{ width: 740, height: 380 }}>
      <PBBand>Service Episodes</PBBand><PBDataWindow rows={episodes.map(r => ({ id: r.id_chart_service ?? '', start: date(r.dtm_start), episode: r.str_service_code_term ?? '' }))} current={cur} onCurrentChange={setCur} rowTutorialId={(_r, i) => `host.mois.row.cih-link-episode-${i + 1}`} columns={[{ key: 'start', header: 'Start', width: 100 }, { key: 'episode', header: 'Service Episode' }]} />
      <div className="pb-row" style={{ justifyContent: 'center', padding: 8 }}><PBButton command="cih-relink-continue" disabled={!episodes[cur] || episodes[cur]?.id_chart_service === draft.id_chart_service} onClick={() => { const target = episodes[cur]!; setPending(target); if (draft.str_phase === 'Initial') setConfirm('phase'); else move(target) }}>Continue</PBButton></div>
    </ModalWindow>}
    {confirm === 'phase' && <PBMessageBox title="Service Event Phase" icon="warn" buttons={[{ label: 'Yes', value: 'yes', command: 'cih-phase-yes' }, { label: 'No', value: 'no', command: 'cih-phase-no' }]} onClose={v => { if (v === 'yes' && pending) move(pending); else setConfirm(null) }}>If this initial Service Event is moved, it becomes a follow up Service Event. Continue?</PBMessageBox>}
    {confirm === 'empty' && <PBMessageBox title="No More Service Events" icon="warn" buttons={[{ label: 'Yes', value: 'yes', command: 'cih-empty-yes' }, { label: 'No', value: 'no', command: 'cih-empty-no' }, { label: 'Cancel', value: 'cancel', command: 'cih-empty-cancel' }]} onClose={v => { if (v === 'cancel') { setDraft(event); setDeleteOriginal(false) } else setDeleteOriginal(v === 'yes'); setConfirm(null) }}>By moving this service event to a different service episode, the current service episode will no longer have any associated service events. Would you like to delete the current service episode from the patient’s chart?</PBMessageBox>}
  </ModalWindow>
}
