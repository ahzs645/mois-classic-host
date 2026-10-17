import { useState } from 'react'
import { LAYER } from './dialogKit'
import type { CodedTerm } from '../data/allergySession'
import { PBButton, PBCheckbox, PBDataWindow, PBInput, PBSelect, type PBColumn } from '../pb'
import { useScreenReport } from '../host/screen-state'
import { DialogButton, FormBand, WorkspaceDialogFrame } from './WorkspaceDialogFrame'
import { DialogFooter } from './formKit'
import { registerAreaWindow, type AreaWindowProps } from './areaWindowRegistry'
/** Local coded-training lookup for the source's Agent / Reaction ellipses. */
function ClinicalLookup({ args, close }: AreaWindowProps) {
  const terms = Array.isArray(args.terms) ? args.terms as CodedTerm[] : []
  const drug = String(args.title ?? '').includes('Drug (Specific)')
  const reaction = args.title === 'Reactions'
  const columns: PBColumn<CodedTerm>[] = drug ? [{key:'f',header:'F',width:20},{key:'term',header:'Generic Name',width:300},{key:'brand',header:'Brand Name',width:200},{key:'atc',header:'ATC Code',width:80},{key:'atcName',header:'ATC Name'},{key:'cost',header:'Cost',width:44},{key:'lca',header:'LCA',width:44}] : [{key:'code',header:'Code',width:140},{key:'term',header:'Description'},...(reaction?[{key:'category',header:'Category',width:110}]:[])]
  const [search, setSearch] = useState('')
  const [current, setCurrent] = useState(0)
  const rows = terms.filter(term => `${term.code} ${term.term}`.toUpperCase().includes(search.toUpperCase()))
  useScreenReport({ cihClinicalLookupRows: rows.length })
  const pick = () => { const term = rows[current]; if (term && typeof args.onPick === 'function') args.onPick(term); close() }
  return <WorkspaceDialogFrame id="cih-clinical-lookup" title="Advanced Lookup Service" width={drug ? 1000 : 620} height={540} zIndex={LAYER.raised} controls={false} onClose={close}>
    <FormBand>{drug ? 'Medications / Drug List' : reaction ? 'Master Reaction List' : String(args.title ?? 'Agent List')}</FormBand><PBInput value={search} data-tutorial-id="host.mois.field.cih-clinical-search" onChange={event => { setSearch(event.target.value); setCurrent(0) }} />
    
    <PBDataWindow rows={rows} current={current} onCurrentChange={setCurrent} onActivate={pick} rowTutorialId={row => `host.mois.row.cih-clinical-${row.code.toLowerCase()}`} columns={columns} />
    <div style={{padding:6,minHeight:46,background:'#fff',border:'1px solid #999'}}>{drug ? 'Generic Name: ' : 'Description: '}<b>{rows[current]?.term ?? ''}</b><div>{drug ? 'Medication & Natural Product Selection List' : 'This is the bounded training selection list'}</div></div><DialogFooter><PBButton onClick={()=>setCurrent(0)}>Home</PBButton><PBButton onClick={()=>setCurrent(Math.max(0,current-20))}>PgUp</PBButton><DialogButton id="cih-clinical-select" disabled={!rows.length} onClick={pick}>Ok</DialogButton><DialogButton id="cih-clinical-cancel" onClick={close}>Cancel</DialogButton><PBButton onClick={()=>setCurrent(Math.min(rows.length-1,current+20))}>PgDwn</PBButton><PBButton onClick={()=>setCurrent(Math.max(0,rows.length-1))}>End</PBButton></DialogFooter><div className="pb-row" style={{padding:6,gap:8}}>Source:<PBSelect options={['ALL']} value="ALL" w={150}/><PBCheckbox label="Save on Close"/></div>
  </WorkspaceDialogFrame>
}
registerAreaWindow('cih-clinical-lookup', ClinicalLookup)
