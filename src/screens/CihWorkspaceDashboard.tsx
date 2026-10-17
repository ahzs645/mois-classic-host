import { useState } from 'react'
import { PBCheckbox, PBInput } from '../pb'
import { useScreenReport } from '../host/screen-state'
import { DialogButton, WorkspaceDialogFrame } from './WorkspaceDialogFrame'
import { registerAreaWindow, type AreaWindowProps } from './areaWindowRegistry'

const tabs = ['Workspace Basket Items', 'Tasks', 'Messages', 'Items Tasks Messages Per Year...']
const keys = ['MOIS Instance', 'Team', 'Member', 'Username', 'Folder', 'User Account Status', 'Year Item Created']
const options: Record<string, string[]> = {
  'MOIS Instance': ['Community MOIS', 'Primary Care MOIS'], Team: ['TRAINING COMMUNITY TEAM', 'TRAINING PRIMARY TEAM'], Member: ['TRAINING, COVERING', 'TRAINING, TEAM LEAD'], Username: ['TRAINING, COVERING', 'TRAINING, TEAM LEAD', 'TRAINING RN ROLE'], Folder: ['Progress Note', 'Orders', 'Chart Preference'], 'User Account Status': ['Active Users', 'Inactive Users'], 'Year Item Created': ['2024', '2025', '2026'],
}
type Filters = Record<string, string[]>
const fresh = (): Filters => Object.fromEntries(keys.map(key => [key, [...options[key]!]]))
const folderColors: Record<string, string> = { 'Progress Note': '#b8a42b', Orders: '#86b9b8', 'Chart Preference': '#f68c24' }
const seed = [
  { user: 'TRAINING COMMUNITY TEAM', team: 'TRAINING COMMUNITY TEAM', instance: 'Community MOIS', role: true, count: 90 },
  { user: 'TRAINING, COVERING', team: 'TRAINING COMMUNITY TEAM', instance: 'Community MOIS', role: false, count: 12 },
  { user: 'TRAINING RN ROLE', team: 'TRAINING COMMUNITY TEAM', instance: 'Community MOIS', role: true, count: 9 },
  { user: 'TRAINING, TEAM LEAD', team: 'TRAINING PRIMARY TEAM', instance: 'Primary Care MOIS', role: false, count: 10 },
]
/** CIH 207355999: external Tableau reproduction. This is a fixed nightly training snapshot. */
function CihWorkspaceDashboard({ close }: AreaWindowProps) {
  const [tab, setTab] = useState(tabs[0]!)
  const [filters, setFilters] = useState<Filters>(fresh)
  const [history, setHistory] = useState<Filters[]>([])
  const [popup, setPopup] = useState('')
  const [search, setSearch] = useState('')
  const update = (key: string, values: string[]) => { setHistory(previous => [...previous, filters]); setFilters(previous => ({ ...previous, [key]: values })) }
  const rows = seed.filter(row => filters['MOIS Instance']!.includes(row.instance) && filters.Team!.includes(row.team) && (filters.Username!.length === options.Username!.length || filters.Username!.includes(row.user)))
    .filter(row => filters.Member!.length === options.Member!.length || filters.Member!.includes(row.user))
    .filter(() => filters['User Account Status']!.includes('Active Users'))
    .map(row => {
      // Fixed synthetic item-level snapshot keeps all three views mutually consistent.
      const items = Array.from({ length: row.count }, (_, i) => ({ folder: row.role && row.count === 90 ? 'Chart Preference' : i % 4 === 0 ? 'Progress Note' : 'Orders', year: i % 10 < 3 ? '2024' : i % 10 < 8 ? '2025' : '2026' }))
        .filter(item => filters.Folder!.includes(item.folder) && filters['Year Item Created']!.includes(item.year));
      return { ...row, count: items.length, items };
    }).filter(row => row.count > 0);
  const factor = tab === 'Tasks' ? 2 : tab === 'Messages' ? 3 : 1
  const filtered = keys.some(key => filters[key]!.length !== options[key]!.length)
  useScreenReport({ cihDashboardTab: tab, cihDashboardFiltered: filtered, cihDashboardEmpty: rows.length === 0, cihDashboardRows: rows.length, cihDashboardUserSelected: filters.Username!.length === 1 && filters.Username![0] === 'TRAINING, COVERING', cihDashboardTeamSelected: filters.Team!.length === 1 && filters.Team![0] === 'TRAINING COMMUNITY TEAM', cihDashboardNightly: true })
  return <WorkspaceDialogFrame id="cih-workspace-dashboard" title="MOIS Unacknowledged Workspace Items - Tasks - Messages · training snapshot" width={1200} height={720} onClose={close} style={{ fontFamily: 'Arial, sans-serif', fontSize: 12, background: '#fff' }}>
    <style>{`[data-tutorial-id="host.mois.dialog.cih-workspace-dashboard"] .pb-btn, [data-tutorial-id="host.mois.dialog.cih-workspace-dashboard"] .pb-field { font-family: Arial, sans-serif !important; }`}</style>
    <div style={{ background: '#2c566f', color: '#fff', padding: '5px 12px', display: 'flex', gap: 12 }}>
      <DialogButton id="cih-dashboard-undo" width={150} disabled={!history.length} onClick={() => { const prior = history[history.length - 1]; if (prior) { setFilters(prior); setHistory(old => old.slice(0, -1)) } }}>Undo my last action</DialogButton>
      <DialogButton id="cih-dashboard-reset" width={90} onClick={() => { setFilters(fresh()); setHistory([]) }}>Reset View</DialogButton>
      <span>Data Details　　View: Original</span><span style={{ marginLeft: 'auto' }}>Nightly snapshot: 2026.08.11 — synthetic records</span>
    </div>
    <div style={{ display: 'flex', background: '#f5f5f5', borderBottom: '1px solid #ccc' }}>{tabs.map(value => <DialogButton key={value} id={`cih-dashboard-tab-${tabs.indexOf(value)}`} width={value.length > 30 ? 230 : 180} onClick={() => setTab(value)}>{value}</DialogButton>)}</div>
    <div style={{ height: 82, background: '#086196', color: '#fff', padding: '12px 24px', fontSize: 26, fontWeight: 700, borderBottomRightRadius: '70% 50%' }}>northern health <span style={{ fontSize: 12 }}>training reproduction</span></div>
    <h3 style={{ textAlign: 'center', margin: '10px 0', fontSize: 18, fontWeight: 400 }}>MOIS Unacknowledged {tab === tabs[0] ? 'Workspace Basket Items' : tab}</h3>
    <div style={{ display: 'flex', padding: 8, gap: 7 }}>{keys.map(key => <div key={key} style={{ flex: 1, minWidth: 0, position: 'relative' }}><div style={{ fontSize: 11 }}>{key}</div><DialogButton id={`cih-dashboard-filter-${key.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} width={155} onClick={() => { setPopup(popup === key ? '' : key); setSearch('') }}>{filters[key]!.length === options[key]!.length ? '(All)' : filters[key]!.join(', ') || '(None)'}　▾</DialogButton>
      {popup === key && <div style={{ position: 'absolute', top: 35, right: 0, zIndex: 90, width: 220, background: '#fff', padding: 8, border: '1px solid #888', boxShadow: '2px 2px 5px #999' }}>
        <PBCheckbox label="(All)" checked={filters[key]!.length === options[key]!.length} tutorialId="host.mois.field.cih-dashboard-all" onChange={checked => update(key, checked ? [...options[key]!] : [])} />
        <PBInput value={search} data-tutorial-id="host.mois.field.cih-dashboard-search" onChange={event => setSearch(event.target.value)} />
        {options[key]!.filter(value => value.toLowerCase().includes(search.toLowerCase())).map((value, i) => <div key={value}><PBCheckbox label={value} tutorialId={`host.mois.field.cih-dashboard-option-${i}`} checked={filters[key]!.includes(value)} onChange={checked => update(key, checked ? [...filters[key]!, value] : filters[key]!.filter(item => item !== value))} /></div>)}
        <DialogButton id="cih-dashboard-filter-close" width={75} onClick={() => setPopup('')}>Close</DialogButton>
      </div>}
    </div>)}</div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 20, padding: '12px 16px', flex: 1, minHeight: 0, background: '#fff', color: '#527898' }}>
      <div><h3 style={{ textAlign: 'center', fontWeight: 400 }}>Unacknowledged Items Details</h3>{rows.map(row => <div key={row.user} style={{ display: 'flex', gap: 6, height: 28, fontSize: 11, alignItems: 'center' }}><span style={{ width: 160 }}>{row.user}</span><span style={{ width: 95 }}>{row.instance}</span><span style={{ background: '#507ca8', width: row.count / factor * 2, height: 17, color: '#fff' }}>{Math.ceil(row.count / factor)}</span></div>)}</div>
      <div style={{ gridRow: 'span 2' }}><h3 style={{ textAlign: 'center', fontWeight: 400 }}>Unacknowledged Items per Year</h3><div style={{ height: 290, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', borderLeft: '1px solid #eee', borderBottom: '1px solid #ddd' }}>{['2024', '2025', '2026'].map(year => { const count = rows.reduce((total, row) => total + row.items.filter(item => item.year === year).length, 0) / factor; return <div key={year} style={{ textAlign: 'center', width: '25%' }}><span>{Math.ceil(count)}</span><div style={{ height: count * 3, background: '#f68c24' }} /><div>{year}</div></div> })}</div><p style={{ color: '#555' }}>* Please note this Bar Chart is not cumulative</p></div>
      <div><h3 style={{ textAlign: 'center', fontWeight: 400 }}>Unacknowledged Items by Workspace Folder</h3>{rows.map(row => <div key={row.user} style={{ display: 'flex', fontSize: 11, alignItems: 'center', height: 28 }}><span style={{ width: 160 }}>{row.user}</span>{options.Folder!.map(folder => { const count = row.items.filter(item => item.folder === folder).length; return count ? <span key={folder} title={folder} style={{ background: folderColors[folder], height: 17, width: count / factor * 2, color: '#333' }}>{Math.ceil(count / factor)}</span> : null })}</div>)}<p>Folder　{options.Folder!.map(folder => <span key={folder} style={{ marginRight: 10 }}><span style={{ color: folderColors[folder] }}>■</span> {folder}</span>)}</p></div>
    </div>
  </WorkspaceDialogFrame>
}
registerAreaWindow('cih-workspace-dashboard', CihWorkspaceDashboard)
