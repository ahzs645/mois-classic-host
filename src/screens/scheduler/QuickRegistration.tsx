import {call290} from '../../data/cih-callcentre290-source'
import{call291QuickWaiting,registerCall291QuickWaiting}from '../../data/cih-callcentre291-source'
import {cdxQualitySource,cdxChoose} from '../../data/cih-cdx-quality-source'
import {CDX_SOURCE_CHART} from '../../data/cih-cdx-quality-contract'
import {cihArchivedLabs,archivedLabChooseCandidate} from '../../data/cih-archived-labs'
import { useState, type ReactNode } from 'react'
import type { Patient } from '../../data/patients'
import { usePatientRoster } from '../../data/patient-context'
import { registerCihPatient, registrationMinimumData } from '../../data/cih-registration-session'
import { practiceRegistration } from '../../data/scheduler-practice'
import { useScreenReport } from '../../host/screen-state'
import { DemographicLookupDialog, geographicTerms } from '../DemographicDialogs'
import { PBButton, PBCheckbox, PBInput, PBLookup, PBSelect } from '../../pb'
import { currentRow, schedulerStore, useSchedulerStore } from '../../data/schedulerStore'
import { insuranceCarriers } from '../../data/mois'
import { DESKTOP_PROVIDER_DEFAULT } from '../../data/session'
import { registerAreaWindow, type AreaWindowProps } from '../areaWindowRegistry'
import { LAYER, ModalWindow } from '../dialogKit'
import { CaptionGroup } from '../formKit'

/* ============================================================================
   Quick Patient Registration Form — the row menu's (or Utilities')
   Quick Registration, on an appointment saved with a name and no chart.

   Transcribed from art. 303855 `3b78bf9c…`: four groups — Patient
   Identification (Chart No. greyed, Name F/M/L, Alias F/L, Birth Date,
   Gender with its "…", Insurance by, Insurance No., Dependant No. 00, Status
   Code, Status Date), Contact Information (two Address lines, City,
   Province BC, Postal Code, Country CANADA, Home / Work with Leave Message,
   Ext., Cell, Pager, Preferred Phone, Fax, two eMails), Office Information
   (Facility, Location, Service, Service Provider) and Connections (Referring,
   Primary Care) — then Register (F2) and Cancel. The name arrives from the
   appointment. "Register (F2) to create a new chart for this patient. A
   chart number will now be shown on the Day Book."
   ========================================================================= */

const Group = ({ title, children }: { title: string; children: ReactNode }) => (
  <CaptionGroup frame="fieldset" title={title} style={{ margin: '0 0 6px' }}
    bodyStyle={{ display: 'grid', gridTemplateColumns: '92px 1fr', rowGap: 1, alignItems: 'center', padding: '2px 4px' }}>
    {children}
  </CaptionGroup>
)
const L = ({ children }: { children: ReactNode }) => <span>{children}</span>

function QuickRegistration({ close, args }: AreaWindowProps) {
  useSchedulerStore()
  const waitingId=typeof args.sourceCall291WaitId==='string'?args.sourceCall291WaitId:''
  const waiting=call291QuickWaiting(waitingId)
  const row = waiting??currentRow()
  const roster = usePatientRoster()
  const source2021 = call290.get().enabled
  const [draft, setDraft] = useState<Partial<Patient>>({ first: row?.first ?? '', last: row?.last ?? '', middle: '', status: 'A', dep: '00', province: 'BC', country: 'CANADA' })
  const [error, setError] = useState(false)
  const [cityOpen, setCityOpen] = useState(false)
  const edit = (key: keyof Patient, value: string) => setDraft(d => ({ ...d, [key]: value }))
  const input = (key: keyof Patient, w: number) => <PBInput w={w} data-tutorial-id={`host.mois.field.quick-registration-${key}`} aria-label={`Quick registration ${key}`} value={String(draft[key] ?? '')} onChange={e => edit(key, e.target.value)} />
  useScreenReport({
    cihQuickRegistrationMinimumData: registrationMinimumData(draft),
    cihQuickRegistrationMissingData: error,
    practiceRegistrationReady: practiceRegistration(draft),
  })
  const register = () => {
    const sourceLab=args.sourceArchivedLab===true&&cihArchivedLabs.get().enabled&&cihArchivedLabs.get().kind==='registration'
    const sourceCdx=args.sourceCdxRegistration===true&&cdxQualitySource.get().enabled&&cdxQualitySource.get().kind==='registration'
    if (!sourceLab&&!sourceCdx&&!waiting&&(!row||row.chart)) return
    const result = registerCihPatient(draft, roster, sourceLab?{chart:'900221',date:'2026.09.18'}:sourceCdx?{chart:CDX_SOURCE_CHART,date:'2026.09.18'}:undefined)
    if (!result.patient) { setError(true); return }
    if(sourceLab)archivedLabChooseCandidate(result.patient)
    else if(sourceCdx)cdxChoose(result.patient)
    else if(waiting){if(!registerCall291QuickWaiting(waitingId,result.patient)){setError(true);return}}
    else if(row&&'key'in row)schedulerStore.register(row.key, result.patient.chart)
    close()
  }
  return (
    <ModalWindow id="quick-registration" title="Quick Patient Registration Form" onClose={close} zIndex={args.sourceArchivedLab===true||args.sourceCdxRegistration===true?110:LAYER.stage}
      windowStyle={{ width: 430, height: source2021 ? 680 : 660, maxWidth: '100%', maxHeight: '100%' }}>
        <div style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto', padding: '8px 10px', background: 'var(--pb-face)' }}>
          {error && <p role="alert" style={{ color: '#b00000' }}>Check minimum registration data and ensure this client is not already registered.</p>}
          <Group title="Patient Identification">
            <L>Chart No.:</L><PBInput w={94} readOnly style={{ background: 'var(--pb-field-ro)' }} />
            <L>Name (F/M/L):</L>
            <span className="pb-row" style={{ gap: 3 }}>
              {input('first', 94)}
              {input('middle', 84)}
              {input('last', 94)}
            </span>
            <L>Alias (F/L):</L><span className="pb-row" style={{ gap: 90 }}>{input('alias',94)}{input('aliasLast',94)}</span>
            <L>Birth Date:</L><span className="pb-row" style={{ gap: 6 }}>{input('dob', 94)}<span style={{ marginLeft: 24 }}>Gender:</span><PBSelect w={60} data-tutorial-id="host.mois.field.quick-registration-gender" options={['', 'M', 'F', 'X', 'U']} value={draft.gender ?? ''} onChange={e => edit('gender', e.target.value)} /><PBButton size="sm">...</PBButton></span>
            <L>Insurance by:</L><PBSelect w={62} data-tutorial-id="host.mois.field.quick-registration-insuranceBy" options={insuranceCarriers} value={draft.insuranceBy ?? ''} onChange={e => edit('insuranceBy', e.target.value)} />
            <L>Insurance No.:</L><span className="pb-row" style={{ gap: 6 }}>{input('insurance', 94)}<span style={{ marginLeft: 8 }}>Dependant No.:</span>{input('dep',44)}</span>
            <L>Status Code:</L><span className="pb-row" style={{ gap: 6 }}><PBSelect w={62} data-tutorial-id="host.mois.field.quick-registration-status" options={['', 'A', 'I', 'D', 'M', 'LU']} value={draft.status ?? 'A'} onChange={e => edit('status',e.target.value)} /><span style={{ marginLeft: 38 }}>Status Date:</span><PBInput w={94} /></span>
          {!source2021&&<><L>BC Health No.:</L>{input('bchn',94)}</>}
          </Group>
          <Group title="Contact Information">
            <L>Address:</L>{input('address', 280)}
            <L>Address:</L>{input('address2', 280)}
            <L>City:</L><span className="pb-row" style={{ gap: 6 }}><PBLookup w={124} name="quick-registration-city" value={draft.city ?? ''} readOnly onDots={() => setCityOpen(true)} /><span>Province:</span>{input('province',94)}</span>
            <L>Postal Code:</L><span className="pb-row" style={{ gap: 6 }}>{input('postal',84)}<span style={{ marginLeft: 38 }}>Country:</span>{input('country',94)}</span>
            <L>Home:</L><span className="pb-row" style={{ gap: 6 }}>{input('home',84)}<span style={{ marginLeft: 94 }}><PBCheckbox label="Leave Message" /></span></span>
            <L>Work:</L><span className="pb-row" style={{ gap: 6 }}>{input('work',84)}<span>Ext.:</span>{input('workExt',56)}<PBCheckbox label="Leave Message" /></span>
            <L>Cell:</L><span className="pb-row" style={{ gap: 6 }}>{input('cell',84)}<span style={{ marginLeft: 38 }}>Pager:</span>{input('pager',94)}</span>
            <L>Preferred Phone:</L><span className="pb-row" style={{ gap: 6 }}><PBSelect w={84} options={['', 'Home', 'Work', 'Cell']} value={draft.preferredPhone ?? ''} onChange={e => edit('preferredPhone',e.target.value)} /><span style={{ marginLeft: 50 }}>Fax:</span>{input('fax',94)}</span>
            <L>eMail (Home):</L>{input('emailHome',280)}
            <L>eMail (Work):</L>{input('emailWork',280)}
          </Group>
          <Group title="Office Information">
            <L>Facility:</L><PBSelect w={180} options={['']} />
            <L>Location:</L><PBSelect w={180} options={['', 'PRINCE GEORGE CLINIC']} />
            <L>Service:</L><PBSelect w={180} options={['']} />
            <L>Service Provider:</L><PBSelect w={180} options={['', DESKTOP_PROVIDER_DEFAULT, 'BEARDWOOD, WALTER']} />
          </Group>
          <Group title="Connections">
            <L>Referring:</L><PBLookup w={240} />
            <L>Primary Care:</L><PBLookup w={240} />
          </Group>
        </div>
        <div className="pb-row" style={{ justifyContent: 'center', gap: 10, padding: '6px 0 8px', flex: 'none', background: 'var(--pb-face)' }}>
          <PBButton style={{ minWidth: 90 }} className="pb-btn--default" command="register" onClick={register}>Register (F2)</PBButton>
          <PBButton style={{ minWidth: 76 }} onClick={close}>Cancel</PBButton>
        </div>
      {cityOpen && <DemographicLookupDialog title="City" value={draft.city ?? ''} city rows={geographicTerms} onPick={r => { edit('city',r.term); setCityOpen(false) }} onClose={() => setCityOpen(false)} />}
    </ModalWindow>
  )
}

registerAreaWindow('quick-registration', QuickRegistration)
