import { useState } from 'react'
import { PBBand, PBButton, PBDataWindow, PBInput, PBSelect } from '../pb'
import { ModalWindow } from './dialogKit'
import { useScreenReport } from '../host/screen-state'

export const CIH_CONNECTION_DIRECTORY = [
  { code: 'PCIPT 1 PRG', description: 'Training interprofessional team — Prince George' },
  { code: 'PCIPT 2 PRG', description: 'Training interprofessional team — Prince George' },
  { code: 'PCIPT 1 QUE', description: 'Training interprofessional team — Quesnel' },
  { code: 'TRAINING FAMILY PROVIDER', description: 'Fictional external primary care provider' },
  { code: 'TRAINING DENTIST', description: 'Fictional external dentist' },
  { code: 'TRAINING PSYCHIATRIST', description: 'Fictional external psychiatrist' },
  { code: 'NO PRIMARY CARE PROVIDER', description: 'Source-defined external provider entry' },
  { code: 'SELF', description: 'Source-defined generic external provider entry' },
  { code: 'OUT OF JURISDICTION', description: 'Source-defined generic external provider entry' },
  { code: 'TRAINING SCHOOL', description: 'Fictional school organization' },
  { code: 'TRAINING AUDIOLOGY', description: 'Fictional clinic program' },
  { code: 'TRAINING EXTERNAL ORGANIZATION', description: 'Fictional external organization' },
  { code: 'TRAINING TEAM MEMBER', description: 'Fictional internal organizational role' },
  { code: 'TOPS PRG', description: 'Fictional TOPS program team' },
  { code: 'TRAINING CCH TEAM', description: 'Fictional Complex Care Housing team' },
]
export const CIH_SERVICE_DIRECTORY = [
  { code: 'HCC', description: 'HOME CARE NURSING' },
  { code: 'HCC', description: 'HOME SUPPORT' },
  { code: 'MHSU', description: 'CASE MANAGEMENT (MENTAL HEALTH AND SUBSTANCE USE)' },
  { code: 'PH', description: 'COMMUNICABLE DISEASE CASE MANAGEMENT' },
]
export const CIH_EVENT_DIRECTORY = [
  { code: 'ACT', description: 'CLIENT ASSESSMENT' },
  { code: 'ACT', description: 'CLIENT EDUCATION' },
  { code: 'ACT', description: 'CARE COORDINATION' },
]
export const CIH_STOP_REASONS = ['', 'COMPLETED TREATMENT', 'DECEASED', 'CLIENT DECLINED', 'UNABLE TO CONTACT', 'TRANSFERRED']
/** A bounded directory with synthetic provider names. Selecting a row records
 * lookup provenance, so free text with identical spelling never passes. */
export function CihDemographicLookup({ kind, onSelect, onClose, directory,band }: {
  band?:string;directory?:{code:string;description:string}[];kind: 'connection' | 'episode' | 'event' | 'stop'; onSelect: (value: string) => void; onClose: () => void
}) {
  const [query, setQuery] = useState('')
  const [cur, setCur] = useState(0)
  const rows = directory ?? (kind === 'connection' ? CIH_CONNECTION_DIRECTORY : kind === 'episode' ? CIH_SERVICE_DIRECTORY : kind === 'event' ? CIH_EVENT_DIRECTORY : CIH_STOP_REASONS.filter(Boolean).map(description => ({ code: '', description })))
  const filtered = rows.filter(r => `${r.code} ${r.description}`.toUpperCase().includes(query.toUpperCase()))
  const selected = filtered[cur]
  useScreenReport({ dialog: `cih-${kind}-lookup` })
  return <ModalWindow id={`cih-${kind}-lookup`} title={kind === 'connection' ? 'Advanced Lookup Service' : 'Service Code Selection'} onClose={onClose} windowStyle={{ width: 650, height: 390 }}>
    <PBBand>{band??(kind === 'connection' ? 'Organizations' : 'Service List')}</PBBand>
    <div className="pb-row" style={{ padding: 6, gap: 8 }}>
      <span>Search:</span><PBInput w={270} value={query} data-tutorial-id="host.mois.field.cih-lookup-search" onChange={e => { setQuery(e.target.value); setCur(0) }} />
      {kind !== 'connection' && <><span>Source:</span><PBSelect w={150} options={['NH.Service List']} value="NH.Service List" /></>}
    </div>
    <div style={{ display: 'flex', flex: 1, minHeight: 0, padding: '0 6px' }}>
      <PBDataWindow rows={filtered} current={cur} onCurrentChange={setCur} onActivate={() => { if (selected) { onSelect(kind === 'connection' ? selected.code : selected.description); onClose() } }} rowTutorialId={(_r, i) => `host.mois.row.cih-lookup-${i + 1}`} columns={[{ key: 'code', header: 'Code', width: 160 }, { key: 'description', header: 'Description' }]} />
    </div>
    <div className="pb-row" style={{ justifyContent: 'center', padding: 8, gap: 8 }}>
      <PBButton command="cih-lookup-ok" disabled={!selected} onClick={() => { if (selected) { onSelect(kind === 'connection' ? selected.code : selected.description); onClose() } }}>Ok</PBButton>
      <PBButton command="cih-lookup-cancel" onClick={onClose}>Cancel</PBButton>
    </div>
  </ModalWindow>
}
