import {isRxLtm263} from '../data/cih-rx-ltm263-source'
import {rxLtm263PrintIdentity} from '../data/cih-rx-ltm263-lifecycle'
import { useMemo, useState, type ReactNode } from 'react'
import {
  dispenseUnits, doseFrequencies, doseRoutes, doseUnits, drugList, favouriteSources,
  type DrugRow, type FavouriteRow,
} from '../data/medications'
import { usePatient } from '../data/patient-context'
import { MEDICATION_TRAINING_SOURCE } from '../data/medication-code-training'
import { TrainingMedicationReview } from './TrainingMedicationReview'
import { stageStamp } from '../data/clock'
import { MOIS_TODAY } from '../data/patients'
import { registerScreenWindows } from '../host/screen-windows'
import { useScreenReport } from '../host/screen-state'
import {
  PBBand, PBButton, PBCheckbox, PBDataWindow, PBInput, PBSelect, PBTextArea, pbSlug, type PBColumn,
} from '../pb'
import { STAGE_USER, useMedRows, useMedSession, type Med, type PrintLogEntry } from './medication-model'
import { useColumnFilters, useTickSet } from './listKit'
import { LookupPager, usePagedCursor } from './lookupKit'
import { PatientFieldRow } from './patientKit'
import { FooterButton, StageMessageBox, StageWindow } from './StageWindow'
import { PleaseSignWindow } from './PrescriptionPrintWindows'

/* ============================================================================
   The windows the Rx - Prescription and Long Term Medication folders raise.

   Each is transcribed from the manual capture named on it. They are opened by
   name through the frame (`host.mois.openUtility {window}`, a menu's
   `go.open`, or the folder's own command buttons — see
   host/screen-windows.tsx) and drawn by MedicationView, which owns the rows
   they act on.
   ========================================================================= */

export const MED_WINDOWS = {
  drugLookup: 'drug-lookup',
  doseWizard: 'dose-wizard',
  favourites: 'favourite-medication-list',
  addFavourite: 'add-to-favourites',
  interaction: 'drug-interaction',
  allergyWarning: 'pharmacokinetics-allergies',
  selectToPrint: 'select-medications-to-print',
  history: 'prescription-history',
  renew: 'renew-long-term-medication',
  ltmDose: 'ltm-dose-frequency',
  voidAsk: 'void-prescription',
  voidReason: 'void-reason',
  unvoid: 'unvoid-prescription',
  deleteAsk: 'delete-prescription',
  /* not windows: the Action menu's row commands, which go through the same
     by-name switch so a menu item and a button do the same thing */
  duplicate: 'rx-duplicate',
  addToLtm: 'rx-add-to-long-term',
  printRx: 'print-rx',
  /* the last window of a signed print (user capture 2026-09-25 #44, #46) */
  pleaseSign: 'please-sign',
} as const

registerScreenWindows(Object.values(MED_WINDOWS))

const today = MOIS_TODAY

/* --- Advanced Lookup Service — Medications / Drug List --------------------
   303229 `f23fd642…png` (v02.1x, "CDIC Medications / Drug List") and 303236
   `4a1aafbc…png` (current, "Medications / Drug List" with "Medication &
   Natural Product Selection List" in the description pane). Columns F /
   Generic Name / Brand Name / ATC Code / ATC Name / Cost / LCA, a filter box
   over each, a yellow Row Count, the drug's detail under the list, Home /
   PgUp · Ok / Cancel · PgDwn / End, and Source ▾ + Save on Close. */
export function DrugLookupWindow({ initial = '', onPick, onClose,sourceRows }: {
  sourceRows?:DrugRow[]
  initial?: string
  onPick: (drug: DrugRow) => void
  onClose: () => void
}) {
  const [source, setSource] = useState('ALL')
  const [comparing, setComparing] = useState(false)
  const sources = ['ALL', 'CDIC', 'NATUROPATHIC DRUG LIST']
  // Restricted lessons supply their own lookup and never see fixture IDs.
  if (!sourceRows) sources.push(MEDICATION_TRAINING_SOURCE)
  const training = !sourceRows && comparing
  function chooseSource(next: string) {
    setComparing(next === MEDICATION_TRAINING_SOURCE)
    if (next !== MEDICATION_TRAINING_SOURCE) setSource(next)
  }
  const box = (key: keyof DrugRow) => ({ key, anchor: `drug-${key}` })
  const { shown: rows, filterRow } = useColumnFilters(
    sourceRows??drugList,
    [box('f'), box('generic'), box('brand'), box('atc'), box('atcName'), null, null],
    { match: 'upper', initial: { generic: initial }, onChange: () => cursor.setCurrent(0) },
  )
  const cursor = usePagedCursor(rows.length)
  const row = rows[cursor.at]
  const columns: PBColumn<DrugRow>[] = [
    { key: 'f', header: 'F', width: 18, align: 'center' },
    { key: 'generic', header: 'Generic Name', width: 300 },
    { key: 'brand', header: 'Brand Name' },
    { key: 'atc', header: 'ATC Code', width: 66 },
    { key: 'atcName', header: 'ATC Name', width: 156 },
    { key: 'cost', header: 'Cost', width: 52, align: 'right' },
    { key: 'lca', header: 'LCA', width: 52, align: 'right' },
  ]
  return (
    <StageWindow id={MED_WINDOWS.drugLookup} title="Advanced Lookup Service" width={1000} height={690} onClose={onClose}
      bodyStyle={{ padding: 8, gap: 6 }}>
      {training ? <TrainingMedicationReview back={() => setComparing(false)} close={onClose} /> : <>
      <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0, border: '1px solid var(--pb-border)' }}>
        <div className="pb-band--ruled">
          <PBBand right={<span style={{ background: 'var(--pb-yellow)', padding: '0 30px 0 6px', alignSelf: 'stretch', display: 'flex', alignItems: 'center' }}>Row Count = {rows.length}</span>}>
            Medications / Drug List
          </PBBand>
        </div>
        <PBDataWindow
          flush rules="white"
          style={{ flex: '1 1 auto', minHeight: 0 }}
          columns={columns}
          rows={rows}
          filters={filterRow}
          current={cursor.at}
          onCurrentChange={cursor.setCurrent}
          onActivate={(r) => onPick(r)}
          rowTutorialId={(r) => `host.mois.row.drug-${r.cdic}`}
          empty="No medication matches those filters."
        />
      </div>
      <div className="pb-form" style={{ flex: 'none', gridTemplateColumns: '84px 1fr 84px 180px', background: '#fffdf7', border: '1px solid var(--pb-border)', padding: '4px 8px', gap: '1px 6px' }}>
        <span className="pb-form__label pb-form__label--right">Generic Name:</span><b>{row?.generic}</b>
        <span className="pb-form__label pb-form__label--right">ATC Code:</span><b>{row?.atc}</b>
        <span className="pb-form__label pb-form__label--right">Manufacturer:</span><span>{row?.manufacturer}</span>
        <span className="pb-form__label pb-form__label--right">ATC Name:</span><span>{row?.atcName}</span>
        <span className="pb-form__label pb-form__label--right">Brand Name:</span><b>{row?.brand}</b>
        <span className="pb-form__label pb-form__label--right">CDIC:</span><span>{row?.cdic}</span>
        <span className="pb-form__label pb-form__label--right">Agent Name:</span><span />
        <span className="pb-form__label pb-form__label--right">Tag:</span><span />
      </div>
      <div className="pb-field" style={{ height: 38, flex: 'none', padding: '3px 5px', background: '#fff' }}>
        Medication &amp; Natural Product Selection List
      </div>
      <LookupPager
        cursor={cursor}
        ok={{ command: 'drug-lookup-ok', tutorialId: 'host.mois.command.drug-lookup-ok', isDefault: true, disabled: !row, onClick: () => row && onPick(row) }}
        cancel={{ onClick: onClose }}
      />
      </>}
      <div className="pb-row" style={{ flex: 'none', gap: 8 }} data-tutorial-id="host.mois.field.drug-source">
        <span>Source:</span>
        <PBSelect w={190} aria-label="Drug source" value={training ? MEDICATION_TRAINING_SOURCE : source} onChange={e => chooseSource(e.target.value)} options={sources} />
        {!training && <PBCheckbox label="Save on Close" />}
        {!sourceRows && !training && <PBButton command="training-product-open" onClick={() => setComparing(true)}>Compare training codes</PBButton>}
      </div>
    </StageWindow>
  )
}

/* --- Extended: Medication Dose Wizard -------------------------------------
   303236 `4a1aafbc…png` (single dose) and `c351f94c…png` / `c82d7ead…png` /
   `9eb0e82e…png` (Multi-step Dose). The patient line, the drug block, Multi-
   step Dose + Reset Dose, the instruction flags and Note; then either one
   Dose(s) row with New / Delete and a Dispense amount, or a Multi-Step Dose
   Section of FOR / THEN FOR groups, each with Edit / New / Delete. Save (F2)
   · Save / Close · Cancel along the bottom. */
type DoseLine = { dose: string; units: string; route: string; freq: string }
type DoseGroup = { duration: string; doses: DoseLine[] }

export function DoseWizardWindow({ med, multi: startMulti = false, onSave, onClose,sourceProfile=false,sourceNoteOnly=false,sourceLtmDoseOnly=false }: {
  med?: Med
  sourceProfile?:boolean
  sourceLtmDoseOnly?:boolean
  sourceNoteOnly?:boolean
  multi?: boolean
  onSave: (built: { dose: string; amount: string; dispense: string; doses: string[];doseKind?:Med['doseKind'];ordinaryInstructions?:Med['ordinaryInstructions'];ordinaryDoseState?:Med['ordinaryDoseState'];comment?:string }, close: boolean) => void
  onClose: () => void
}) {
  const p = usePatient()
  const [multi, setMulti] = useState(med?.ordinaryDoseState?.multi??startMulti)
  const [editGroup,setEditGroup]=useState<number|null>(null),[groupAmount,setGroupAmount]=useState(''),[groupUnit,setGroupUnit]=useState('DAY'),[doseRequired,setDoseRequired]=useState(false)

  const line = (): DoseLine => sourceProfile?({dose:'',units:'',route:'',freq:''}):({ dose: '1', units: 'TAB', route: 'ORAL', freq: 'DAILY' })
  const [single, setSingle] = useState<DoseLine[]>(()=>med?.ordinaryDoseState?.single??[line()])
  const [amount, setAmount] = useState(med?.ordinaryDoseState?.amount??(sourceProfile?'':'30'))
  const [instructions,setInstructions]=useState<NonNullable<Med['ordinaryInstructions']>>(()=>med?.ordinaryInstructions??{noSubstitute:med?.record?.str_no_substitute==='Y',noAdapt:med?.record?.str_do_not_adapt==='Y',prn:med?.record?.str_prn==='Y',repeat:med?.record?.str_refill==='Y',repeatCount:med?.record?.num_repeat??'',note:med?.comment??''})
  const instruction=<K extends keyof NonNullable<Med['ordinaryInstructions']>>(key:K,value:NonNullable<Med['ordinaryInstructions']>[K])=>setInstructions(s=>({...s,[key]:value}))
  const [amountUnits, setAmountUnits] = useState(med?.ordinaryDoseState?.amountUnits??(sourceLtmDoseOnly?'':'DAY'))
  /* the capture's own titration: 1.0 AM for a week, then 1.5, then 1.5 AM +
     0.5 PM — which is the manual's worked example */
  const [groups, setGroups] = useState<DoseGroup[]>(()=>med?.ordinaryDoseState?.groups??(sourceProfile?[{duration:'',doses:[line()]},{duration:'',doses:[line()]}]:[
    { duration: '1 WEEK', doses: [{ dose: '1.0', units: 'Tablet', route: 'ORAL', freq: 'AM' }] },
    { duration: '1 WEEK', doses: [{ dose: '1.5', units: 'Tablet', route: 'ORAL', freq: 'AM' }] },
    { duration: '1 WEEK', doses: [{ dose: '1.5', units: 'Tablet', route: 'ORAL', freq: 'AM' }, { dose: '0.5', units: 'Tablet', route: 'ORAL', freq: 'PM' }] },
  ]))
  useScreenReport({
    doseWizardMulti: multi,
    doseWizardFirstDuration: multi ? groups[0]?.duration ?? '' : '',
    doseWizardSecondDuration: multi ? groups[1]?.duration ?? '' : '',
  })
  const [initialDosing]=useState(()=>JSON.stringify({single,groups,amount,amountUnits,multi}))
  const text = (d: DoseLine) => `${d.dose} ${d.units} ${d.route} ${d.freq}`
  const save = (close: boolean) => {const noteOnly=sourceNoteOnly&&!!med&&JSON.stringify({single,groups,amount,amountUnits,multi})===initialDosing;if(sourceProfile&&!noteOnly&&(multi?groups.some(g=>!/^\d+(?:\.\d+)? (?:DAY|WEEK|MONTH)$/.test(g.duration)||g.doses.some(d=>!d.dose||!Number.isFinite(Number(d.dose))||Number(d.dose)<=0||!d.units||!d.route||!d.freq)):(!sourceLtmDoseOnly&&(!amount||!Number.isFinite(Number(amount))||Number(amount)<=0))||single.some(d=>!d.dose||!Number.isFinite(Number(d.dose))||Number(d.dose)<=0||!d.units||!d.route||!d.freq))){setDoseRequired(true);return}onSave({... (noteOnly&&med?{dose:med.dose,amount:med.amount,dispense:med.dispense,doses:[...med.doses]}:multi
    ? { dose: 'MULTI-STEP DOSE', amount: 'SEE DETAIL', dispense: groups.map((g, i) => `${i ? 'THEN FOR' : 'FOR'}: ${g.duration}`).join(' / '), doses: groups.flatMap((g) => g.doses.map(text)) }
    : { dose: single.map(text).join(' + '), amount: sourceLtmDoseOnly?'':`${amount} ${amountUnits}`, dispense: sourceLtmDoseOnly?'':`${Number(amount).toFixed(1)} ${amountUnits}`, doses: single.map(text) }),doseKind:noteOnly&&med?med.doseKind:'S',ordinaryInstructions:{...instructions},ordinaryDoseState:{multi,single:structuredClone(single),groups:structuredClone(groups),amount,amountUnits},comment:instructions.note},
  close)}

  const doseRow = (d: DoseLine, set: (next: DoseLine) => void, buttons: ReactNode, key: string) => (
    <div key={key} className="pb-row" style={{ gap: 4, padding: '1px 0' }}>
      <PBInput data-tutorial-id={sourceProfile&&key==='d0'?'host.mois.field.cih-sti-dose-amount':'host.mois.field.'+key+'-dose'} w={58} align="center" value={d.dose} onChange={(e) => set({ ...d, dose: e.target.value })} />
      <PBSelect data-tutorial-id={sourceProfile&&key==='d0'?'host.mois.field.cih-sti-dose-units':'host.mois.field.'+key+'-units'} w={112} value={d.units} options={[...new Set([d.units,...(sourceLtmDoseOnly?['MG']:[]), ...doseUnits])]} onChange={(e) => set({ ...d, units: e.target.value })} />
      <PBSelect data-tutorial-id={sourceProfile&&key==='d0'?'host.mois.field.cih-sti-dose-route':'host.mois.field.'+key+'-route'} w={112} value={d.route} options={[...new Set([d.route, ...doseRoutes])]} onChange={(e) => set({ ...d, route: e.target.value })} />
      <PBSelect data-tutorial-id={sourceProfile&&key==='d0'?'host.mois.field.cih-sti-dose-frequency':'host.mois.field.'+key+'-frequency'} w={112} value={d.freq} options={[...new Set([d.freq, ...doseFrequencies])]} onChange={(e) => set({ ...d, freq: e.target.value })} />
      <span style={{ flex: '1 1 auto' }} />
      {buttons}
    </div>
  )
  const heads = (
    <div className="pb-row" style={{ gap: 4, color: '#000' }}>
      <span style={{ width: 58, textAlign: 'center' }}>Dose</span>
      <span style={{ width: 112, textAlign: 'center' }}>Dose Units</span>
      <span style={{ width: 112, textAlign: 'center' }}>Route</span>
      <span style={{ width: 112, textAlign: 'center' }}>Frequency</span>
    </div>
  )

  return (
    <StageWindow id={MED_WINDOWS.doseWizard} title="Extended: Medication Dose Wizard" width={700} height={640} onClose={onClose}
      footer={<>
        <FooterButton onClick={() => save(false)}>Save (F2)</FooterButton>
        <span className="pb-footer__spacer" />
        <FooterButton primary onClick={() => save(true)} tutorialId="host.mois.command.save-close">Save / Close</FooterButton>
        <FooterButton onClick={onClose} tutorialId="host.mois.command.ordinary-dose-cancel">Cancel</FooterButton>
        <span className="pb-footer__spacer" />
      </>}>
      <div style={{ background: '#fff', borderBottom: '1px solid var(--pb-border)', padding: '4px 8px', flex: 'none' }}>
        <PatientFieldRow layout="inline" sep={'\u00a0 '} fields={[
          { label: 'FIRST:', value: p.first, w: 180 }, { label: 'MIDDLE:', value: p.middle, w: 150 },
          { label: 'LAST:', value: p.last, w: 160 }, { label: 'DoB:', value: p.dob, w: 120 }, { label: 'SEX:', value: p.sex },
        ]} />
        <div className="pb-form" style={{ gridTemplateColumns: '84px 1fr auto', gap: '0 6px', padding: '4px 0 0', minHeight: 44 }}>
          <span>CDIC (DIN):</span><b>{med?.cdic}</b><span>Order Date: <b>{med?.order ?? today}</b></span>
          <span>Brand Name:</span><b>{med?.med}</b><span />
          <span>Generic Name:</span><b>{med?.generic}</b><span />
        </div>
      </div>
      <div className="pb-row" style={{ alignItems: 'flex-start', padding: '6px 8px', gap: 12, flex: 'none', borderBottom: '1px solid var(--pb-border)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, width: 160 }}>
          <span data-tutorial-id="host.mois.field.multi-step-dose" style={{ alignSelf: 'flex-start' }}>
            <PBCheckbox label="Multi-step Dose" disabled={sourceLtmDoseOnly} checked={multi} onChange={setMulti} />
          </span>
          <PBButton style={{ width: 84 }} onClick={() => { setSingle([line()]); setMulti(false) }}>Reset Dose</PBButton>
        </div>
        <div className="pb-form" style={{ gridTemplateColumns: '70px auto', gap: '1px 6px', padding: 0 }}>
          <span className="pb-form__label pb-form__label--right">Instructions:</span><PBCheckbox label="Do Not Substitute" checked={instructions.noSubstitute} tutorialId="host.mois.field.ordinary-no-substitute" onChange={on=>instruction('noSubstitute',on)}/>
          <span /><PBCheckbox label="Do Not Adapt" checked={instructions.noAdapt} tutorialId="host.mois.field.ordinary-no-adapt" onChange={on=>instruction('noAdapt',on)}/>
          <span className="pb-form__label pb-form__label--right">PRN:</span><PBCheckbox label="(when necessary)" checked={instructions.prn} tutorialId="host.mois.field.ordinary-prn" onChange={on=>instruction('prn',on)}/>
          <span className="pb-form__label pb-form__label--right">Repeat:</span>
          <div className="pb-row"><PBCheckbox checked={instructions.repeat} tutorialId="host.mois.field.ordinary-repeat" onChange={on=>instruction('repeat',on)}/><PBInput w={42} value={instructions.repeatCount} data-tutorial-id="host.mois.field.ordinary-repeat-count" onChange={e=>instruction('repeatCount',e.target.value)}/><b>&#10007;</b></div>
        </div>
        <span>Note:</span>
        <PBTextArea rows={4} w="100%" value={instructions.note} data-tutorial-id="host.mois.field.ordinary-dose-note" onChange={e=>instruction('note',e.target.value)} style={{ flex: '1 1 auto' }} />
      </div>

      {!multi ? (
        <div data-tutorial-id="host.mois.group.doses" style={{ flex: '1 1 auto', minHeight: 0, background: 'var(--pb-face)' }}>
          <div style={{ padding: '4px 8px', borderBottom: '1px solid var(--pb-border)' }}>
            <b>Dose(s)</b>
            <div style={{ paddingLeft: 22 }}>
              {heads}
              {single.map((d, i) => doseRow(d, (next) => setSingle((s) => s.map((x, j) => (j === i ? next : x))), <>
                <PBButton style={{ width: 54 }} onClick={() => setSingle((s) => [...s, line()])}>New</PBButton>
                <PBButton style={{ width: 54 }} onClick={() => setSingle((s) => (s.length > 1 ? s.filter((_, j) => j !== i) : s))}>Delete</PBButton>
              </>, `d${i}`))}
            </div>
          </div>
          <div style={{ padding: '4px 8px' }} data-tutorial-id="host.mois.group.dispense">
            <b>Dispense:</b>
            <div className="pb-row" style={{ paddingLeft: 40, gap: 4 }}>
              <span>Amount:</span>
              <PBInput data-tutorial-id={sourceProfile?'host.mois.field.cih-sti-dose-duration':'host.mois.field.ordinary-dispense-amount'} w={46} align="center" disabled={sourceLtmDoseOnly} value={amount} onChange={(e) => setAmount(e.target.value)} />
              <PBSelect data-tutorial-id={sourceProfile?'host.mois.field.cih-sti-dose-duration-unit':'host.mois.field.ordinary-dispense-units'} w={150} disabled={sourceLtmDoseOnly} value={amountUnits} options={sourceLtmDoseOnly?['']:dispenseUnits} onChange={(e) => setAmountUnits(e.target.value)} />
            </div>
          </div>
        </div>
      ) : (
        <div data-tutorial-id="host.mois.group.multi-step-dose-section" style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto', background: 'var(--pb-face)' }}>
          <div style={{ padding: '3px 8px', fontWeight: 700, borderBottom: '1px solid var(--pb-border)' }}>Multi-Step Dose Section</div>
          {groups.map((g, gi) => (
            <div key={gi} style={{ borderBottom: '1px solid #9a9a9a', padding: '3px 8px 4px' }}>
              <div className="pb-row" style={{ gap: 4 }}>
                <b style={{ flex: '1 1 auto' }}>{gi ? 'THEN FOR' : 'FOR'}: {g.duration}</b>
                <PBButton command={'ordinary-group-edit-'+gi} style={{ width: 54 }} onClick={()=>{const found=g.duration.match(/^(\S+)\s+(\S+)$/);setGroupAmount(found?.[1]??'');setGroupUnit(found?.[2]??'DAY');setEditGroup(gi)}}>Edit</PBButton>
                <PBButton style={{ width: 54 }} onClick={() => setGroups((all) => [...all.slice(0, gi + 1), { duration: sourceProfile?'':'1 WEEK', doses: [line()] }, ...all.slice(gi + 1)])}>New</PBButton>
                <PBButton style={{ width: 54 }} onClick={() => setGroups((all) => (all.length > 1 ? all.filter((_, j) => j !== gi) : all))}>Delete</PBButton>
                <b style={{ width: 40 }}>Group</b>
              </div>
              <div style={{ paddingLeft: 22 }}>
                {heads}
                {g.doses.map((d, di) => doseRow(d, (next) => setGroups((all) => all.map((x, j) => (j === gi ? { ...x, doses: x.doses.map((y, k) => (k === di ? next : y)) } : x))), <>
                  <PBButton style={{ width: 54 }} onClick={() => setGroups((all) => all.map((x, j) => (j === gi ? { ...x, doses: [...x.doses, line()] } : x)))}>New</PBButton>
                  <PBButton style={{ width: 54 }} onClick={() => setGroups((all) => all.map((x, j) => (j === gi && x.doses.length > 1 ? { ...x, doses: x.doses.filter((_, k) => k !== di) } : x)))}>Delete</PBButton>
                  <b style={{ width: 40 }}>Dose</b>
                </>, `g${gi}d${di}`))}
              </div>
            </div>
          ))}
        </div>
      )}
      {doseRequired&&<div role="alert">Enter every supplied dose, unit, route, frequency and positive duration before saving this source dose. Unknown dosing stays blank.</div>}
      {editGroup!==null&&<StageWindow id="ordinary-dose-group" title={editGroup?'THEN FOR':'FOR'} width={420} onClose={()=>setEditGroup(null)} footer={<><PBButton command="ordinary-group-save" disabled={!groupAmount||!Number.isFinite(Number(groupAmount))||Number(groupAmount)<=0} onClick={()=>{setGroups(all=>all.map((g,i)=>i===editGroup?{...g,duration:groupAmount+' '+groupUnit}:g));setEditGroup(null)}}>Save</PBButton><PBButton command="ordinary-group-cancel" onClick={()=>setEditGroup(null)}>Cancel</PBButton></>}><div className="pb-row" style={{padding:16,gap:8}}><span>Duration:</span><PBInput w={80} value={groupAmount} data-tutorial-id="host.mois.field.ordinary-group-duration" onChange={e=>setGroupAmount(e.target.value)}/><PBSelect w={140} options={['DAY','WEEK','MONTH']} value={groupUnit} data-tutorial-id="host.mois.field.ordinary-group-unit" onChange={e=>setGroupUnit(e.target.value)}/></div></StageWindow>}
    </StageWindow>
  )
}

/* --- Favourite Medication List --------------------------------------------
   303235 `fb8dab6b…png`: Medication List band, filter boxes over Type /
   Identifier / Medication Name, the grid, a Medication Detail band, Source ▾ +
   Save on Close, and Delete Favourite · Continue (F2) · Cancel. */
export function FavouriteListWindow({ onPick, onClose }: { onPick: (f: FavouriteRow) => void; onClose: () => void }) {
  const [session, update] = useMedSession()
  const [source, setSource] = useState('ALL')
  const { shown: rows, filterRow } = useColumnFilters(
    session.favourites.filter((f) => source === 'ALL' || (source === 'My Favourites') === (f.type === 'USER')),
    [{ key: 'type' }, { key: 'identifier' }, { key: 'med' }, null, null],
    { match: 'upper' },
  )
  const [cur, setCur] = useState(0)
  const row = rows[Math.min(cur, rows.length - 1)]
  return (
    <StageWindow id={MED_WINDOWS.favourites} title="Favourite Medication List" width={866} height={674} onClose={onClose}
      bodyStyle={{ padding: 8, gap: 6 }}>
      <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0, border: '1px solid var(--pb-border)' }}>
        <PBBand>Medication List</PBBand>
        <PBDataWindow
          flush style={{ flex: '1 1 auto', minHeight: 0 }}
          rows={rows}
          current={Math.min(cur, Math.max(0, rows.length - 1))}
          onCurrentChange={setCur}
          onActivate={(r) => onPick(r)}
          filters={filterRow}
          rowTutorialId={(r) => `host.mois.row.favourite-${pbSlug(r.identifier)}`}
          columns={[
            { key: 'type', header: 'Type', width: 58 },
            { key: 'identifier', header: 'Identifier', width: 160 },
            { key: 'med', header: 'Medication Name' },
            { key: 'dose', header: 'Dose / Freq', width: 136 },
            { key: 'amount', header: 'Amount', width: 84 },
          ]}
          empty="No favourite medications."
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', height: 150, flex: 'none', border: '1px solid var(--pb-border)' }}>
        <PBBand>Medication Detail</PBBand>
        <div style={{ display: 'flex', flex: '1 1 auto' }}>
          <div style={{ flex: '1 1 auto', background: '#fff', padding: '4px 8px', whiteSpace: 'pre-wrap' }}>{row ? `${row.generic}\n${row.dose}  ${row.amount}` : ''}</div>
          <div style={{ width: 230, borderLeft: '1px solid var(--pb-border)' }} />
        </div>
      </div>
      <div className="pb-row" style={{ flex: 'none', gap: 8 }}>
        <span>Source:</span>
        <PBSelect w={130} value={source} options={favouriteSources} onChange={(e) => setSource(e.target.value)} />
        <PBCheckbox label="Save on Close" />
      </div>
      <div className="pb-row" style={{ flex: 'none' }}>
        <FooterButton onClick={() => row && update((s) => ({ ...s, favourites: s.favourites.filter((f) => f !== row) }))}>Delete Favourite</FooterButton>
        <span style={{ flex: '1 1 auto' }} />
        <FooterButton primary disabled={!row} onClick={() => row && onPick(row)} tutorialId="host.mois.command.favourite-continue">Continue (F2)</FooterButton>
        <FooterButton onClick={onClose}>Cancel</FooterButton>
        <span style={{ flex: '1 1 auto' }} />
      </div>
    </StageWindow>
  )
}

/* --- Confirmation: Add to Favourite Medication List -----------------------
   303234 `139782a5…png`: an Enter Medication Identifier band, Identifier
   prefilled with the medication name, Continue / Cancel. */
export function AddFavouriteWindow({ med, onDone, onClose }: { med?: Med; onDone: () => void; onClose: () => void }) {
  const [, update] = useMedSession()
  const [identifier, setIdentifier] = useState(med?.med ?? '')
  const add = () => {
    if (med) {
      update((s) => ({
        ...s,
        favourites: [...s.favourites, { type: 'USER' as const, identifier, med: med.med, dose: med.dose, amount: med.amount, cdic: med.cdic, generic: med.generic, ...(med.cppDetails?{cppDetails:structuredClone(med.cppDetails)}:{}), ...(med.sourceStiCode?{sourceStiPrescription:structuredClone({sourceStiCode:med.sourceStiCode,sourceStiProvenance:med.sourceStiProvenance,ordinaryInstructions:med.ordinaryInstructions,ordinaryDoseState:med.ordinaryDoseState,doseKind:med.doseKind,doses:med.doses,dispense:med.dispense,comment:med.comment})}:{}) }]
          .sort((a, b) => a.type.localeCompare(b.type) || a.identifier.localeCompare(b.identifier)),
      }))
    }
    onDone()
  }
  return (
    <StageWindow id={MED_WINDOWS.addFavourite} title="Confirmation: Add to Favourite Medication List" width={380} onClose={onClose}
      bodyStyle={{ padding: '10px 18px 4px' }}
      footer={<>
        <span className="pb-footer__spacer" />
        <FooterButton primary onClick={add} tutorialId="host.mois.command.favourite-add-continue">Continue</FooterButton>
        <FooterButton onClick={onClose}>Cancel</FooterButton>
        <span className="pb-footer__spacer" />
      </>}>
      <div className="pb-groupbox">
        <PBBand>Enter Medication Identifier</PBBand>
        <div className="pb-row" style={{ padding: '6px 8px', background: 'var(--pb-face)' }}>
          <span>Identifier:</span>
          <PBInput w="100%" value={identifier} onChange={(e) => setIdentifier(e.target.value)} data-tutorial-id="host.mois.field.favourite-identifier" />
        </div>
      </div>
    </StageWindow>
  )
}

/* Pharmacokinetics and Allergies, Drug Interaction Results, Select
   Medications to Print, Select Printer and Please Sign — the print chain —
   are in PrescriptionPrintWindows.tsx, redrawn off the current build's
   captures (user capture 2026-09-25 #37–#47 (v02.31.23)). */

/* --- Prescription History ---------------------------------------------------
   303229 `46f7e419…png`: Printing History (Date Printed / Printed By) on the
   left — every time this patient's prescriptions went to the printer; on the
   right the selected print's Date Printed / Printed By / Work Station over
   CDIC · MEDICATION · DOSE/FREQ · AMOUNT, "all the prescriptions that were
   printed on that selected date"; one Reprint Prescription button, which
   prints the sheet again with today's date. The export records each
   prescription's last print (`dtm_last_printed`), so those prints are listed
   under the user who last touched the record; prints made on this stage are
   listed as made. */
export function PrescriptionHistoryWindow({ onReprint, onClose }: { onReprint: (items: readonly Med[], trustedClick: boolean) => void; onClose: () => void }) {
  const sourceChart=usePatient().chart
  const [session, update] = useMedSession()
  const rx = useMedRows('rx')
  const entries = useMemo(() => {
    const exported = new Map<string, PrintLogEntry>()
    for (const m of rx) {
      const r = m.record
      if (!r?.dtm_last_printed) continue
      const date = r.dtm_last_printed.replace(/\//g, '.').replace(/:\d\d$/, '')
      const at = exported.get(date) ?? { date, by: r.stp_user_modify ?? r.stp_user_create ?? '', station: r.stp_create_machine ?? '', items: [], version: 'Original' as const }
      at.items = [...at.items, m]
      exported.set(date, at)
    }
    return [...session.printLog, ...[...exported.values()].sort((a, b) => b.date.localeCompare(a.date))]
  }, [rx, session.printLog])
  const [cur, setCur] = useState(0)
  const entry = entries[Math.min(cur, entries.length - 1)]
  const [signing,setSigning]=useState(false)
  useScreenReport({rxSignedPrints:session.printLog.filter(item=>item.signed).length,rxCopyPrints:session.printLog.filter(item=>item.version==='Copy').length})
  const reprint = () => { if(entry)setSigning(true) }
  const acceptReprint = (_ink: { present: boolean; count: number }, trustedClick: boolean) => {
    if (!entry) return
    update((s) => ({ ...s, printLog: [{ ...entry, ...(isRxLtm263(sourceChart)?{id:rxLtm263PrintIdentity(s),signedBy:STAGE_USER,signedAt:stageStamp('  '),completedBy:STAGE_USER,completedAt:stageStamp('  '),deliveryMode:'sign-print' as const}:{}), date: stageStamp('  '), by: STAGE_USER, station: 'MOIS-STAGE', version: 'Copy', signed:true, method:'PRINT' }, ...s.printLog] }))
    setSigning(false)
    setCur(0)
    onReprint(entry.items, trustedClick)
  }
  if(signing&&entry)return <PleaseSignWindow job={{mode:'sign-print',include:entry.items.map(item=>item.id),pharmacy:false,printer:'Default',fax:'DEFAULT'}} requireInk onAccept={acceptReprint} onClose={()=>setSigning(false)}/>
  return (
    <StageWindow id={MED_WINDOWS.history} title="Prescription History" width={995} height={706} onClose={onClose}
      footer={<><FooterButton onClick={reprint} tutorialId="host.mois.command.reprint-prescription" wide={false}>Reprint Prescription</FooterButton><span className="pb-footer__spacer" /></>}>
      <div style={{ display: 'flex', flex: '1 1 auto', minHeight: 0, margin: '6px 6px 0', border: '1px solid var(--pb-border)' }}>
        <div style={{ width: 282, display: 'flex', flexDirection: 'column', borderRight: '1px solid var(--pb-border)' }}>
          <PBBand>Printing History</PBBand>
          <PBDataWindow
            flush style={{ flex: '1 1 auto', minHeight: 0 }}
            rows={entries.map((e) => ({ date: e.date, by: e.by }))}
            current={cur}
            onCurrentChange={setCur}
            columns={[{ key: 'date', header: 'Date Printed', width: 108, align: 'center' }, { key: 'by', header: 'Printed By' }]}
            empty="Not printed yet."
          />
        </div>
        <div style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column', background: '#fff' }}>
          <div className="pb-band">
            <span>Date Printed:&nbsp; <b>{entry?.date}</b>&nbsp;&nbsp; Printed By:&nbsp; <b>{entry?.by}</b></span>
            <span className="pb-band__spacer" />
            <span style={{ fontWeight: 400 }}>Work Station:&nbsp; {entry?.station}</span>
          </div>
          <div style={{ padding: '4px 0' }}>
            <div className="pb-row" style={{ fontWeight: 700, gap: 0, borderBottom: '1px solid #000', margin: '0 18px 0 0', padding: '0 0 2px 2px' }}>
              <span style={{ width: 68 }}>CDIC</span><span style={{ flex: '1 1 auto' }}>MEDICATION</span><span style={{ width: 116 }}>DOSE/FREQ</span><span style={{ width: 104 }}>AMOUNT</span>
            </div>
            {entry?.items.map((m) => (
              <div key={m.id} className="pb-row" style={{ gap: 0, borderBottom: '1px solid #000', margin: '0 18px 0 0', padding: '3px 0 3px 2px' }}>
                <span style={{ width: 68 }}>{m.cdic}</span><span style={{ flex: '1 1 auto' }}>{m.med}</span><span style={{ width: 116 }}>{m.dose}</span><span style={{ width: 104 }}>{m.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </StageWindow>
  )
}

/* --- Renew Long Term Medication --------------------------------------------
   303217 `afb058fa…png`: Patient Information, then the Long Term Medication
   List — Renew tick, Start, Current Medication, * (F free text / S
   structured), Dose / Frequency, Amount, Dispense, Units, Refills — a pink
   rule, and the stopped medications under N/A / End / Stopped Medication. The
   current row's ATC Code, CDIC, Generic Name, Instructions and flags below,
   and Dose Detail "DISPENSE: 0.0 ENTER ON RENEW". Renew / Print Direct ·
   Renew / Print (F2) · Cancel. */
export function RenewLtmWindow({ preselect, onRenewed, onClose,sourceProfile=false }: {
  sourceProfile?:boolean
  /** the row that was current when Renew was pressed */
  preselect?: string
  onRenewed: (made: Med[], print: boolean) => void
  onClose: () => void
}) {
  const p = usePatient()
  const all = useMedRows('ltm')
  const running = all.filter((m) => !m.end)
  const stopped = all.filter((m) => m.end)
  const tick = useTickSet<string>(() => (preselect ? [preselect] : []))
  const [amounts, setAmounts] = useState<Record<string, string>>({})
  const [dispensing,setDispensing]=useState<Record<string,string>>({}),[units,setUnits]=useState<Record<string,string>>({})
  const ready=!sourceProfile||running.filter(m=>tick.has(m.id)).every(m=>m.doseKind==='F'?!!amounts[m.id]?.trim():Number(dispensing[m.id])>0&&!!units[m.id])
  const [cur, setCur] = useState(Math.max(0, running.findIndex((m) => m.id === preselect)))
  const row = running[cur]
  const renew = (print: boolean) => {
    if(!ready)return
    const made = running.filter((m) => tick.has(m.id)).map((m) => {
      const amount = amounts[m.id]?.trim()
      return { ...m, ...(sourceProfile&&m.doseKind==='S'&&m.ordinaryDoseState?{ordinaryDoseState:{...m.ordinaryDoseState,amount:dispensing[m.id]!,amountUnits:units[m.id]!}}:{}), amount:sourceProfile&&m.doseKind==='S'?`${dispensing[m.id]} ${units[m.id]}`:amount || '0 ENTER ON RENEW' }
    })
    onRenewed(made, print)
  }
  const grid = (rows: Med[], stoppedList: boolean) => (
    <PBDataWindow
      flush style={{ flex: stoppedList ? 'none' : '1 1 auto', minHeight: 0, ...(stoppedList ? { height: 96 } : {}) }}
      rows={rows}
      current={stoppedList ? -1 : cur}
      onCurrentChange={stoppedList ? undefined : setCur}
      rowClassName={() => (stoppedList ? 'pb-dw--checked' : undefined)}
      rowTutorialId={(m) => sourceProfile?`host.mois.row.rx263-renew-${m.id}`:`host.mois.row.renew-${pbSlug(m.med).slice(0, 24)}`}
      columns={[
        stoppedList
          ? { key: 'na', header: 'N/A', width: 40, align: 'center' as const }
          : {
              key: 'renew', header: 'Renew', width: 40, align: 'center' as const,
              render: (m: Med) => <PBCheckbox checked={tick.has(m.id)} tutorialId={sourceProfile?`host.mois.field.rx263-renew-${m.id}`:`host.mois.check.renew-${pbSlug(m.med).slice(0, 24)}`}
                onChange={(on) => tick.set(m.id, on)} />,
            },
        { key: stoppedList ? 'end' : 'order', header: stoppedList ? 'End' : 'Start', width: 70, align: 'center' as const },
        { key: 'med', header: stoppedList ? 'Stopped Medication' : 'Current Medication' },
        { key: 'doseKind', header: '*', width: 16, align: 'center' as const },
        { key: 'dose', header: 'Dose / Frequency', width: 146 },
        {
          key: 'amount', header: 'Amount', width: 128,
          render: (m: Med) => (stoppedList ? '' : sourceProfile&&m.doseKind==='S'?<span>&lt;not required&gt;</span>: (
            <input className="pb-field" style={{ width: '100%', height: 16, border: 0, background: tick.has(m.id) ? '#fff' : '#c8c8c8' }}
              data-tutorial-id={sourceProfile?'host.mois.field.rx263-renew-amount-'+m.id:undefined} disabled={!tick.has(m.id)} value={amounts[m.id] ?? ''}
              /* 303229: the first amount entered is prefilled for the other
                 ticked medications, each still editable on its own row */
              onChange={(e) => {
                const v = e.target.value
                setAmounts((a) => ({ ...a, ...Object.fromEntries([...tick.ticked].filter((id) => id !== m.id && !a[id]).map((id) => [id, v])), [m.id]: v }))
              }} />
          )),
        },
        { key: 'dispense', header: 'Dispense', width: 60, align: 'center' as const, render: (m:Med) => sourceProfile&&!stoppedList&&m.doseKind==='S'?<PBInput w="100%" data-tutorial-id={'host.mois.field.rx263-renew-dispense-'+m.id} disabled={!tick.has(m.id)} value={dispensing[m.id]??''} onChange={e=>setDispensing(s=>({...s,[m.id]:e.target.value}))}/>: '0' },
        { key: 'units', header: 'Units', width: 90,render:(m:Med)=>sourceProfile&&!stoppedList&&m.doseKind==='S'?<PBSelect w="100%" data-tutorial-id={'host.mois.field.rx263-renew-units-'+m.id} disabled={!tick.has(m.id)} value={units[m.id]??''} onChange={e=>setUnits(s=>({...s,[m.id]:e.target.value}))} options={['',...dispenseUnits]}/>:'' },
        { key: 'refills', header: 'Refills', width: 44, align: 'center' as const, render: () => '0' },
      ]}
      empty={stoppedList ? '' : 'No long term medications.'}
    />
  )
  return (
    <StageWindow id={MED_WINDOWS.renew} title="Renew Long Term Medication" width={1010} height={680} onClose={onClose}
      footer={<>
        <span>* F = Freetext / S = Structured Entry</span>
        <span className="pb-footer__spacer" />
        <FooterButton disabled={!ready} onClick={() => renew(false)} tutorialId="host.mois.command.renew-print-direct" wide={false}>Renew / Print Direct</FooterButton>
        <FooterButton disabled={!ready} primary onClick={() => renew(true)} tutorialId="host.mois.command.renew-print-f2" wide={false}>Renew / Print (F2)</FooterButton>
        <FooterButton onClick={onClose}>Cancel</FooterButton>
        <span className="pb-footer__spacer" />
      </>}>
      <div className="pb-groupbox" style={{ margin: '6px 6px 0', flex: 'none' }}>
        <PBBand>Patient Information</PBBand>
        <div className="pb-form" style={{ gridTemplateColumns: '150px 1fr 150px 1fr', background: '#fff', padding: '3px 8px', gap: '0 6px' }}>
          <span>Chart:&nbsp; <b>{p.chart}</b></span><span>Patient:&nbsp; <b>{`${p.first} ${p.last}`.toUpperCase()}</b></span>
          <span>DoB:&nbsp; <b>{p.dob}</b></span><span>Insurance by:&nbsp; <b>{p.insuranceBy ?? 'BC'}</b></span>
          <span /><span>Alias:&nbsp; {p.alias}</span>
          <span>Gender:&nbsp; <b>{p.sex}</b></span><span>Insurance No.:&nbsp; <b>{p.bchn ?? p.insurance ?? ''}</b></span>
        </div>
      </div>
      <div data-tutorial-id="host.mois.group.long-term-medication-list" style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0, margin: '0 6px' }}>
        <PBBand>Long Term Medication List</PBBand>
        {grid(running, false)}
        <div style={{ height: 14, background: '#f7a8a8', flex: 'none' }} />
        {grid(stopped, true)}
      </div>
      <div style={{ display: 'flex', margin: '4px 6px', gap: 8, flex: 'none' }}>
        <div className="pb-form" style={{ gridTemplateColumns: '78px 1fr', flex: '1 1 auto', padding: 0, alignItems: 'start' }}>
          <span className="pb-form__label">ATC Code:</span><div className="pb-row"><PBInput w={90} readOnly value={row?.atc ?? ''} /><span style={{ marginLeft: 'auto' }}>CDIC:</span><PBInput w={90} readOnly value={row?.cdic ?? ''} /></div>
          <span className="pb-form__label">Generic Name:</span><PBTextArea rows={2} w="100%" readOnly value={row?.generic ?? ''} />
          <span className="pb-form__label">Instructions:</span><PBTextArea rows={2} w="100%" readOnly value={row?.comment ?? ''} />
        </div>
        <div className="pb-form" style={{ gridTemplateColumns: '70px auto', width: 200, padding: 0, gap: '1px 6px', alignContent: 'start' }}>
          <span className="pb-form__label pb-form__label--right">Instructions:</span><PBCheckbox label="Do Not Substitute" />
          <span className="pb-form__label pb-form__label--right">PRN:</span><PBCheckbox label="(when necessary)" />
          <span /><PBCheckbox label="Do Not Adapt" />
        </div>
        <div style={{ width: 290, fontFamily: 'var(--pb-font-mono)', whiteSpace: 'pre', padding: '2px 8px' }}>
          <b>&#8863; DISPENSE: {amounts[row?.id ?? ''] ? amounts[row!.id] : '0.0 ENTER ON RENEW'}</b>
          {row?.doses.length ? `\n   ${row.doses.join('\n   ')}` : row?.dose ? `\n   ${row.dose}` : ''}
        </div>
      </div>
    </StageWindow>
  )
}

/* --- Long Term Medication Dose / Frequency ---------------------------------
   303215 `0baf096f…png`: one "Enter Dose/Frequency:" box, Ok (F2) · Cancel. */
export function LtmDoseWindow({ onOk, onClose }: { onOk: (dose: string) => void; onClose: () => void }) {
  const [dose, setDose] = useState('')
  return (
    <StageWindow id={MED_WINDOWS.ltmDose} title="Long Term Medication Dose / Frequency" width={428} onClose={onClose}
      bodyStyle={{ padding: '12px 16px 4px' }}
      footer={<>
        <span className="pb-footer__spacer" />
        <FooterButton primary onClick={() => onOk(dose)} tutorialId="host.mois.command.ltm-dose-ok">Ok (F2)</FooterButton>
        <FooterButton onClick={onClose}>Cancel</FooterButton>
        <span className="pb-footer__spacer" />
      </>}>
      <div className="pb-row" style={{ gap: 12, padding: '4px 8px 10px', border: '1px solid var(--pb-border)' }}>
        <span>Enter Dose/Frequency:</span>
        <PBInput w={240} value={dose} onChange={(e) => setDose(e.target.value)} data-tutorial-id="host.mois.field.ltm-dose" />
      </div>
    </StageWindow>
  )
}

/* --- Void / UnVoid ----------------------------------------------------------
   303232: "MOIS will ask you if you want to void this prescription. Click
   Yes. In the confirmation window, type the reason … Click 'Void Record'."
   Neither window is captured; the question is a Win32 Yes/No box and the
   reason window follows the "Confirmation: …" naming of the one captured
   confirmation window in this family (303234 `139782a5…png`). */
export function VoidAskBox({ med, onYes, onClose }: { med?: Med; onYes: () => void; onClose: () => void }) {
  return (
    <StageMessageBox id={MED_WINDOWS.voidAsk} title="Void Prescription" icon="question"
      buttons={[{ label: 'Yes', value: 'yes', default: true }, { label: 'No', value: 'no' }]}
      onClose={(v) => (v === 'yes' ? onYes() : onClose())}>
      Do you want to void this prescription?{med ? <><br /><br />{med.med}</> : null}
    </StageMessageBox>
  )
}

export function VoidReasonWindow({ onVoid, onClose }: { onVoid: (reason: string) => void; onClose: () => void }) {
  const [reason, setReason] = useState('')
  return (
    <StageWindow id={MED_WINDOWS.voidReason} title="Confirmation: Void Prescription" width={420} onClose={onClose}
      bodyStyle={{ padding: '10px 14px 4px' }}
      footer={<>
        <span className="pb-footer__spacer" />
        <FooterButton primary onClick={() => onVoid(reason)} tutorialId="host.mois.command.void-record">Void Record</FooterButton>
        <FooterButton onClick={onClose}>Cancel</FooterButton>
        <span className="pb-footer__spacer" />
      </>}>
      <div className="pb-groupbox">
        <PBBand>Reason</PBBand>
        <div style={{ padding: 6, background: 'var(--pb-face)' }}>
          <PBTextArea rows={4} w="100%" value={reason} onChange={(e) => setReason(e.target.value)} data-tutorial-id="host.mois.field.void-reason" />
        </div>
      </div>
    </StageWindow>
  )
}

export function UnvoidAskBox({ onYes, onClose }: { onYes: () => void; onClose: () => void }) {
  return (
    <StageMessageBox id={MED_WINDOWS.unvoid} title="UnVoid Prescription" icon="question"
      buttons={[{ label: 'Yes', value: 'yes', default: true }, { label: 'No', value: 'no' }]}
      onClose={(v) => (v === 'yes' ? onYes() : onClose())}>
      Do you want to unvoid this prescription?
    </StageMessageBox>
  )
}

export function DeleteAskBox({ onYes, onClose }: { onYes: () => void; onClose: () => void }) {
  return (
    <StageMessageBox id={MED_WINDOWS.deleteAsk} title="Delete Record" icon="question"
      buttons={[{ label: 'Yes', value: 'yes' }, { label: 'No', value: 'no', default: true }]}
      onClose={(v) => (v === 'yes' ? onYes() : onClose())}>
      Do you want to delete the current record?
    </StageMessageBox>
  )
}
