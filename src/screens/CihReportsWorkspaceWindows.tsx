import {mhaLeaveRecallReport} from '../data/cih-mha-leave-source'
import {cihMhsu2018RecallReport} from '../data/cih-mhsu-2018-followups'
import {cihCoreRecallReport} from '../data/cih-core-recall-report'
import {usePatient} from '../data/patient-context'
import {cihFallsRecallReport} from '../data/cih-falls-recall-report'
import { cihRecallReport } from '../data/cihRecallReport'
import { ReportSpecParams } from './ReportSpecWindow'
import { useState } from 'react'
import { PBDataWindow, PBInput, PBSelect, PBTabs } from '../pb'
import { cihReportsWorkspace } from '../data/cihReportsWorkspace'

export function AppliedWorkspaceSharing() {
  const saved = cihReportsWorkspace.use()
  useScreenReport({ cihShareSaved: saved.sharing.some(row => row.owner === 'TRAINING, DEPARTED' && row.user === 'TRAINING, COVERING' && row.start === '2026.08.11') })
  return null
}
import { useScreenReport } from '../host/screen-state'
import { DialogButton, FormBand, WorkspaceDialogFrame } from './WorkspaceDialogFrame'
import { DialogFooter } from './formKit'
import { registerAreaWindow, type AreaWindowProps } from './areaWindowRegistry'

/** CIH 66034654, 2020-01-27 screenshots; fictional account and delegate directory. */
function ShareSearch({ close, open }: AreaWindowProps) {
  const [search, setSearch] = useState('')
  const rows = search.toUpperCase().includes('TRAINING') ? [{ name: 'TRAINING, DEPARTED', role: 'TRAINING GROUP', type: 'USER', members: '', status: 'A' }] : []
  useScreenReport({ cihShareFound: rows.length === 1 })
  return <WorkspaceDialogFrame id="cih-share-on-behalf" title="MOIS - Search Window" width={960} height={660} onClose={close}>
    <FormBand>Search for: <span style={{ marginLeft: 370 }}>Include:</span><span style={{ marginLeft: 80 }}>Membership</span><span style={{ marginLeft: 60 }}>Record Status:</span></FormBand>
    <div style={{ padding: 12, display: 'grid', gridTemplateColumns: '70px 270px 1fr', gap: 6 }}>
      <span>Name:</span><PBInput value={search} data-tutorial-id="host.mois.field.cih-share-name" onChange={event => setSearch(event.target.value)} /><span>☑ Users　☑ Providers　☑ Org. Roles　☑ Organizations</span>
      <span>Group:</span><PBInput readOnly /><span>☐ Limit to My Active Memberships</span>
      <span>Provider:</span><PBInput readOnly /><span>☑ Active　☐ Inactive</span>
      <span>Members of:</span><PBSelect options={['']} /><span />
    </div>
    <PBDataWindow style={{ flex: '1 1 auto', background: '#fff' }} rows={rows} current={0} columns={[{ key: 'name', header: 'Name', width: 260 }, { key: 'role', header: 'Role / Group', width: 160 }, { key: 'type', header: 'Type', width: 140 }, { key: 'members', header: 'Associated Provider(s) / Members', width: 220 }, { key: 'status', header: 'Status', width: 55 }]} rowTutorialId={() => 'host.mois.row.cih-share-owner'} />
    <DialogFooter><DialogButton id="cih-share-search-ok" disabled={!rows.length} onClick={() => { close(); open('cih-share-account') }}>Ok</DialogButton><DialogButton id="cih-share-cancel" onClick={close}>Cancel</DialogButton></DialogFooter>
  </WorkspaceDialogFrame>
}
function ShareAccount({ close }: AreaWindowProps) {
  const saved = cihReportsWorkspace.use()
  const [rows, setRows] = useState(() => saved.sharing.map(row => ({ ...row })))
  const [current, setCurrent] = useState(0)
  const [tab, setTab] = useState('Workspace Management')
  useScreenReport({ cihShareRows: rows.length })
  const edit = (field: 'start' | 'stop' | 'user', value: string) => setRows(old => old.map((row, i) => i === current ? { ...row, [field]: value } : row))
  return <WorkspaceDialogFrame id="cih-share-account" title="User Account" width={960} height={660} onClose={close}>
    <div style={{ padding: '8px 10px', borderBottom: '1px solid #888' }}>User Name:　<b>TRAINING.DEPARTED</b>　　　　 Display Name:　<b>TRAINING, DEPARTED</b></div>
    <PBTabs tabs={['Workspace Management', 'Members']} active={tab} onChange={setTab} tabWidth={150} face>
    {tab === 'Workspace Management' ? <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <FormBand>Inbox Forwarding <span style={{ float: 'right' }}>New　 Delete</span></FormBand>
      <div style={{ flex: 1, minHeight: 170, display: 'flex', background: '#fff' }}><PBDataWindow style={{ flex: '1 1 auto', background: '#fff' }} rows={[]} empty=" " columns={[{ key: 'start', header: 'Start', width: 90 }, { key: 'stop', header: 'Stop', width: 90 }, { key: 'forward', header: 'Forward to User', width: 190 }, { key: 'rule', header: 'Rule', width: 120 }, { key: 'note', header: 'Note' }]} /></div>
      <div style={{ height: 226, display: 'flex', gap: 6 }}>
        <div style={{ flex: 3, display: 'flex', flexDirection: 'column' }}>
          <FormBand>Sharing Workspace With <span style={{ float: 'right' }}><DialogButton id="cih-share-new" width={55} onClick={() => { setCurrent(rows.length); setRows(old => [...old, { owner: 'TRAINING, DEPARTED', start: '2026.08.11', stop: '', user: '' }]) }}>New</DialogButton><DialogButton id="cih-share-delete" width={55} onClick={() => setRows(old => old.filter((_, i) => i !== current))}>Delete</DialogButton></span></FormBand>
          <PBDataWindow style={{ flex: '1 1 auto', background: '#fff' }} rows={rows} current={current} onCurrentChange={setCurrent} rowTutorialId={(_, i) => `host.mois.row.cih-share-rule-${i + 1}`} columns={[
            { key: 'start', header: 'Start', width: 90, render: (row, i) => i === current ? <PBInput value={row.start} data-tutorial-id="host.mois.field.cih-share-start" onChange={event => edit('start', event.target.value)} /> : row.start },
            { key: 'stop', header: 'Stop', width: 90, render: (row, i) => i === current ? <PBInput value={row.stop} data-tutorial-id="host.mois.field.cih-share-stop" onChange={event => edit('stop', event.target.value)} /> : row.stop },
            { key: 'user', header: 'User Account', width: 230, render: (row, i) => i === current ? <PBSelect value={row.user} options={['', 'TRAINING, COVERING', 'TRAINING, TEAM LEAD']} data-tutorial-id="host.mois.field.cih-share-user" onChange={event => edit('user', event.target.value)} /> : row.user },
            { key: 'note', header: 'Note' },
          ]} />
        </div>
        <div style={{ flex: 2, display: 'flex', flexDirection: 'column', background: '#fff' }}><FormBand>Workspaces Shared With Me</FormBand><PBDataWindow style={{ flex: '1 1 auto', background: '#fff' }} rows={[]} empty=" " columns={[{ key: 'start', header: 'Start', width: 70 }, { key: 'stop', header: 'Stop', width: 70 }, { key: 'user', header: 'User Account' }]} /></div>
      </div>
    </div> : <div style={{ flex: 1 }}>No synthetic memberships.</div>}
    </PBTabs>
    <DialogFooter><DialogButton id="cih-share-apply" width={100} onClick={() => { cihReportsWorkspace.set(previous => ({ ...previous, sharing: rows.filter(row => row.start && row.user) })); close() }}>Apply Changes</DialogButton><DialogButton id="cih-share-account-cancel" onClick={close}>Cancel</DialogButton></DialogFooter>
  </WorkspaceDialogFrame>
}
registerAreaWindow('cih-share-on-behalf', ShareSearch)
registerAreaWindow('cih-share-account', ShareAccount)

function CihRecallParams(props:AreaWindowProps){const patient=usePatient();return <ReportSpecParams {...props} spec={mhaLeaveRecallReport(cihMhsu2018RecallReport(cihCoreRecallReport(cihFallsRecallReport(cihRecallReport,patient),patient),patient),patient)}/> }
registerAreaWindow('cih-recall-params', CihRecallParams)
