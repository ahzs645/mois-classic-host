import type { CSSProperties } from 'react'
import { useUnsentClaims } from '../data/billingStore'
import { practiceDate, practiceLines, sampleDay, type PracticeDay } from '../data/lfpPractice'
import { useScreenReport } from '../host/screen-state'
import { useSessionState } from '../host/screen-windows'
import { PBCheckbox } from '../pb'
import type { AreaWindowProps } from './areaWindowRegistry'
import { BlueHead, RadioSet } from './billingProgramsKit'
import { DialogButton, FormBand, WorkspaceDialogFrame } from './WorkspaceDialogFrame'

const block: CSSProperties = { padding: '6px 10px', display: 'grid', gap: 6, lineHeight: '16px' }
const line: CSSProperties = { display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }
const columns: CSSProperties = { display: 'grid', gridTemplateColumns: '105px 152px 72px 88px 60px 60px 72px 84px', padding: '4px 8px' }
const activities = [
  ['clinic', '09:00 · Visit A', 5],
  ['phone', 'Next · Phone B', 5],
  ['results', '13:00 · Results', 0],
  ['review', '15:00 · Panel review', 0],
] as const

// A teaching aid integrated with the normal Unsent store. Distinct from the
// historical MOIS screens reconstructed from manual 3166420.
export function LfpPracticeWindow({ close }: AreaWindowProps) {
  const [day, setDay] = useSessionState<PracticeDay>('lfp:practice-day', sampleDay)
  const [batch, setBatch] = useSessionState<string[]>('lfp:practice-drafts', [])
  const [panel, setPanel] = useSessionState('lfp:practice-panel', false)
  const [annual, setAnnual] = useSessionState('lfp:practice-annual', false)
  const unsent = useUnsentClaims()
  const saved = batch.length > 0
  const remaining = unsent.rows.filter(r => batch.includes(r.id ?? '')).length
  const { rows, time, visits, doctor, host, units, total } = practiceLines(day)
  const patch = (change: Partial<PracticeDay>) => setDay({ ...day, ...change })
  useScreenReport({
    lfpPracticeRole: day.locum ? 'locum' : 'regular', lfpPracticeUnits: units,
    lfpPracticeVisits: visits.length, lfpPracticeDrafts: remaining,
    lfpPracticePanel: day.locum ? 'host' : panel && annual ? 'review' : 'check',
  })

  return (
    <WorkspaceDialogFrame id="lfp-practice-day" title="LFP Practice Day — Training exercise" width={805} height={642} onClose={close}>
      <div style={{ background: 'white', flex: 1, minHeight: 0, overflow: 'auto' }}>
        <BlueHead>
          <div style={line}>
            <b>{practiceDate} · Clinic 00001 · L</b>
            <RadioSet group="lfp-practice" options={['Regular FP', 'Locum'] as const} value={day.locum ? 'Locum' : 'Regular FP'}
              disabled={saved} onChange={role => patch({ locum: role === 'Locum' })} />
            <b>{doctor.name} · Payee {doctor.payee}</b>
          </div>
        </BlueHead>
        <div style={block}>
          <div>Fictional case. Assume active {day.locum ? '98005 locum' : '98000 regular'} enrolment and 98002 clinic registration for this example only.
            {day.locum && <> Time claims use host {host.pract} in Referred by.</>}</div>
        </div>
        <FormBand>1. Record the work in minutes</FormBand>
        <div style={block}>
          <div style={line}>
            {activities.map(([key, label, min]) => (
              <label key={key} style={{ display: 'grid', gap: 4 }}>
                <b>{day.report && key === 'phone' ? 'Next · ICBC report' : day.supplies && key === 'review' ? '15:00 · Supplies' : label} · {day[key]}</b>
                <input type="range" min={min} max={60} step={5} value={day[key]} disabled={saved}
                  data-tutorial-id={'host.mois.field.lfp-practice-' + key}
                  onChange={e => patch({ [key]: e.currentTarget.valueAsNumber })} />
              </label>
            ))}
          </div>
          <div style={line}>
            <PBCheckbox label="Replace phone visit with an ICBC report" checked={day.report} disabled={saved} onChange={report => patch({ report })} />
            <PBCheckbox label="Replace clinical review with ordering supplies" checked={day.supplies} disabled={saved} onChange={supplies => patch({ supplies })} />
          </div>
          <div>{day.report ? 'Exclude the report. Check the separate ICBC request and invoice route.' : 'Both visits qualify. Count their direct minutes together.'}
            {' '}{day.supplies ? 'Ordering supplies is excluded.' : 'Preventive panel review requires physician expertise here.'}</div>
        </div>
        <FormBand>2. Check time on TIME, LFP and interactions on patient charts</FormBand>
        <div style={{ minWidth: 710 }} data-tutorial-id="host.mois.field.lfp-practice-lines">
          <b style={{ ...columns, background: '#c9dcf6' }}>
            {['Entry', 'Chart identity', 'Fee', 'Start – End', 'Services', 'ICD-9', 'Rate', 'Example'].map(t => <span key={t}>{t}</span>)}
          </b>
          {rows.map((r, i) => (
            <div key={r.fee} style={{ ...columns, background: i % 2 ? '#eee' : 'white' }}>
              <span>{time.find(t => t.fee === r.fee)?.name ?? (r.chart === '10012' ? 'Clinic visit' : 'Phone visit')}</span>
              <span>{r.last}, {r.first}</span><b>{r.fee}</b><span>{r.form?.start}–{r.form?.finish}</span>
              <b>{Number(r.form?.noService)}</b><span>{r.diag}</span><span>${r.billed}</span>
              <b>${(Number(r.form?.noService) * Number(r.billed)).toFixed(2)}</b>
            </div>
          ))}
        </div>
        <div style={block} aria-live="polite">
          <div>{time.map(t => `${t.name} ${t.minutes} min → ${t.units} unit${t.units === 1 ? '' : 's'} (${t.minutes % 15} min left)`).join('   ·   ')}</div>
          <b>{units} time unit{units === 1 ? '' : 's'} + {visits.length} interaction{visits.length === 1 ? '' : 's'} = ${total.toFixed(2)} before limits and adjustments. Count full units per code.</b>
          <span>BC LFP schedule, 1 Sep 2026, §§30–33 and 54. Rates are illustrative. Verify service dates, eligibility, caps and exclusions.</span>
        </div>
        <FormBand>3. Follow the panel separately · No daily claim line</FormBand>
        <div style={block}>
          {day.locum ? <span>The locum-only physician does not receive the panel payment directly. The eligible host reviews the panel.</span> :
            <>
              <div style={line}>
                <PBCheckbox label="Panel checked in PAS" checked={panel} onChange={setPanel} />
                <PBCheckbox label="Annual panel form and payee checked" checked={annual} onChange={setAnnual} />
              </div>
              <div>{panel && annual ? 'Next, compare the quarterly summary with the payee record.' : 'Review the Provincial Attachment System roster and annual form.'} Panel size and complexity follow §§45–47.</div>
            </>}
        </div>
        <BlueHead style={{ background: '#fff4ce' }}>
          {saved ? <span role="status">{batch.length} practice drafts added. {remaining} still in Unsent Claims. Close this window and choose Unsent Claims → Prompt - Patient. Find TIME, LFP or the visit chart on {practiceDate}. Restart the simulator for a new batch.</span> :
            'Review the example, then save one set of held practice drafts in this session. No MSP connection or payment.'}
        </BlueHead>
      </div>
      <div className="pb-row" style={{ padding: 8, gap: 10, justifyContent: 'flex-end' }}>
        <DialogButton id="lfp-practice-reset" width={112} disabled={saved} onClick={() => { setDay(sampleDay); setAnnual(false); setPanel(false) }}>Reset example</DialogButton>
        <DialogButton id="lfp-practice-save" width={152} disabled={saved} onClick={() => setBatch(unsent.add(rows))}>Save held drafts ({rows.length})</DialogButton>
        <DialogButton id="lfp-practice-close" onClick={close}>Close</DialogButton>
      </div>
    </WorkspaceDialogFrame>
  )
}
