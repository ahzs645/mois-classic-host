import { useState, type ReactNode } from 'react'
import { useScreenReport } from '../host/screen-state'
import { useSessionState } from '../host/screen-windows'
import { PBBand, PBButton, PBCheckbox, PBDataWindow, PBInput } from '../pb'
import { StageWindow } from './StageWindow'
import {
  SAMPLE_PRODUCT, applyShipment, blankLot, initialLots, restoreLots, saveLots, trainingShipment,
  type InventoryCopy, type InventoryLot, type ShipmentRow,
} from '../data/immunizationInventory'

export type InventoryPanel = {
  commands: Record<string, () => void>
  lots: ReactNode
  notice: ReactNode
  dirty: boolean
}

type SavedInventory = { lots: InventoryLot[]; next: number; copy?: InventoryCopy }
type Transfer = 'shipment' | 'export' | 'import'
const intendedLot = (lot: InventoryLot) => lot.lot === 'LAB-026' && lot.expiry === '2027.06.30'
const intendedRecall = (lot: InventoryLot) => lot.recalled && lot.recallDate === '2026.09.18' && lot.reason === 'Practice recall'

// The existing Administration grid owns the product and tab. Lot edits are
// local until Save. The saved list and its backup belong to this frame only.
export function ImmunizationInventory({ product, brand, children }: {
  product: string
  brand: string
  children: (panel: InventoryPanel) => ReactNode
}) {
  const [saved, commit] = useSessionState<SavedInventory>('admin:inventory:' + product, { lots: initialLots(product), next: 1 })
  const [draft, setDraft] = useState<InventoryLot[] | null>(null)
  const [selected, select] = useState(0)
  const [notice, setNotice] = useState('')
  const [transfer, setTransfer] = useState<Transfer | null>(null)
  const [shipment, setShipment] = useState<ShipmentRow[]>([])
  const [restored, setRestored] = useState(false)
  const rows = draft ?? saved.lots
  const current = rows[selected]
  const newKey = 'LOCAL-' + saved.next
  const pending = shipment.filter(row => row.status === 'pending')
  const rejected = shipment.filter(row => row.status === 'rejected')
  const accepted = shipment.filter(row => row.status === 'accepted')
  const duplicates = shipment.filter(row => row.status === 'duplicate')
  const added = saved.lots.filter(row => row.key === 'DEMO-401' || row.key === 'DEMO-402')
  const onSample = product === SAMPLE_PRODUCT
  const target = saved.lots.find(row => row.key === 'LOCAL-1' && intendedLot(row))
  const hasCopy = saved.copy?.product === product
  const edit = (change: Partial<InventoryLot>) => {
    setDraft(rows.map((lot, index) => selected === index ? { ...lot, ...change } : lot))
    setNotice('')
  }
  const start = () => {
    if (!product) return setNotice('Select a product with a code.')
    const index = rows.findIndex(row => row.key === newKey)
    if (index >= 0) { select(index); setNotice('Save or undo the new lot first.'); return }
    setDraft([...rows, blankLot(newKey)])
    select(rows.length)
    setNotice('Enter a lot number and an expiry in YYYY.MM.DD format.')
  }
  const remove = () => {
    if (!current) return
    setDraft(rows.filter(row => row.key !== current.key))
    select(Math.max(0, selected - 1))
    setNotice('Lot removed from the draft. Save or Undo to finish.')
  }
  const save = () => {
    if (!draft) return setNotice('No lot edits to save.')
    const result = saveLots(draft)
    if ('error' in result) { setNotice(result.error); return }
    commit({ ...saved, lots: result.lots, next: saved.next + Number(result.lots.some(row => row.key === newKey)) })
    setDraft(null)
    setRestored(false)
    setNotice('Lot records saved in this practice session.')
  }
  const undo = () => {
    setDraft(null)
    select(Math.max(0, Math.min(selected, saved.lots.length - 1)))
    setNotice('Showing saved lots.')
  }
  const open = (kind: Transfer) => {
    if (draft) return setNotice('Save or undo your lot edits before exchanging records.')
    if (!product) return setNotice('Select a product with a code.')
    if (kind === 'shipment') {
      if (!onSample) return setNotice('This training shipment belongs to the first product in the list.')
      setShipment(trainingShipment())
    }
    setNotice('')
    setTransfer(kind)
  }
  const close = () => setTransfer(null)
  const apply = (retry: boolean) => {
    const { lots, results } = applyShipment(saved.lots, shipment, retry)
    setShipment(results)
    commit({ ...saved, lots })
    setRestored(false)
    setNotice('Accepted lots are saved. Rejected rows have not been added.')
  }
  const backup = () => {
    commit({ ...saved, copy: { product, lots: saved.lots.map(lot => ({ ...lot })) } })
    setRestored(false)
    setNotice('Saved a copy of ' + saved.lots.length + ' lots in memory.')
    close()
  }
  const replace = () => {
    if (!saved.copy) return
    const result = restoreLots(product, saved.copy)
    if ('error' in result) { setNotice(result.error); close(); return }
    commit({ ...saved, lots: result.lots })
    select(0)
    setRestored(true)
    setShipment([])
    setNotice('Restored ' + result.lots.length + ' lots for the selected product.')
    close()
  }

  // Only structural outcomes cross the host boundary. A successful click
  // alone cannot certify the draft, persisted lot or corrected shipment.
  useScreenReport({
    inventoryNew: onSample && !!draft && current?.key === newKey,
    inventoryNumber: onSample && current?.key === newKey && current.lot === 'LAB-026',
    inventoryExpiry: onSample && current?.key === newKey && intendedLot(current),
    inventorySaved: onSample && !draft && !!target && saved.lots.length === 3,
    inventoryRecallMarked: !!draft && current?.key === target?.key && !!current?.recalled,
    inventoryRecallDated: !!draft && current?.key === target?.key && current?.recallDate === '2026.09.18',
    inventoryReason: !!draft && !!current && current.key === target?.key && intendedRecall(current),
    inventoryRecalled: onSample && !draft && !!target && intendedRecall(target) && saved.lots.length === 3,
    inventoryExported: onSample && hasCopy && saved.copy?.lots.length === 2,
    inventoryPending: pending.length,
    inventoryApplied: added.length === 1 && added[0].key === 'DEMO-401' && rejected.length === 1 && duplicates.length === 1,
    inventoryCorrection: rejected.length === 1 && rejected[0].lot.expiry === '2027.07.31',
    inventoryRecovered: accepted.length === 2 && duplicates.length === 1 && added.length === 2
      && added.some(row => row.key === 'DEMO-401' && row.expiry === '2027.06.30')
      && added.some(row => row.key === 'DEMO-402' && row.expiry === '2027.07.31'),
    inventoryPreview: transfer === 'import' && saved.lots.length === 4 && saved.copy?.lots.length === 2,
    inventoryRestored: restored && hasCopy && !draft && saved.lots.length === 2 && !added.length
      && saved.lots.every((row, index) => row.key === saved.copy?.lots[index]?.key),
  })

  const lots = <>
    <PBBand right={<>
      <PBButton size="sm" command="lot-numbers-new" onClick={start}>New</PBButton>
      <PBButton size="sm" command="lot-numbers-delete" disabled={!current} onClick={remove}>Delete</PBButton>
    </>}>Lot Numbers · {brand} · {rows.length} {draft ? '(draft)' : 'saved'}</PBBand>
    <div style={{ display: 'flex', minHeight: 48, flex: 1, padding: 3 }}>
      <PBDataWindow rows={rows} current={selected} onCurrentChange={select} empty="No saved lots for this product."
        columns={[
          { key: 'key', header: 'Lot Key', width: 94 }, { key: 'lot', header: 'Lot Number', width: 122 },
          { key: 'expiry', header: 'Expiry', width: 95 },
          { key: 'recalled', header: 'Recalled', width: 72, render: row => row.recalled ? 'Yes' : '' },
          { key: 'recallDate', header: 'Recall Date', width: 95 },
          { key: 'reason', header: 'Recall Reason / General Comments', width: 280 },
        ]} />
    </div>
    {current && <div style={{ padding: '2px 8px 6px' }}>
      <div className="pb-row" style={{ gap: 10, flexWrap: 'wrap' }}>
        <label>Lot Number <PBInput data-tutorial-id="host.mois.field.inventory-number" w={120} maxLength={40} value={current.lot} onChange={e => edit({ lot: e.target.value })} /></label>
        <label>Expiry <PBInput data-tutorial-id="host.mois.field.inventory-expiry" w={100} maxLength={10} value={current.expiry} onChange={e => edit({ expiry: e.target.value })} /></label>
        <PBCheckbox label="Recalled" tutorialId="host.mois.field.inventory-recalled" checked={current.recalled}
          onChange={value => edit({ recalled: value, recallDate: value ? current.recallDate : '' })} />
        <label>Recall Date <PBInput data-tutorial-id="host.mois.field.inventory-recall-date" w={100} maxLength={10} disabled={!current.recalled} value={current.recallDate} onChange={e => edit({ recallDate: e.target.value })} /></label>
      </div>
      <label>Recall Reason / General Comments <PBInput data-tutorial-id="host.mois.field.inventory-reason" w={290} maxLength={128} value={current.reason} onChange={e => edit({ reason: e.target.value })} /></label>
    </div>}
  </>

  return <>
    {children({
      commands: {
        Save: save, Undo: undo, Refresh: () => draft ? setNotice('Save or undo your lot edits first.') : undo(),
        'Import Shipment': () => open('shipment'),
        'Export Immunization List': () => open('export'),
        'Import Immunization List': () => open('import'),
      },
      lots, dirty: !!draft,
      notice: <div role="status" style={{ padding: '3px 8px', background: '#fff', flex: 'none' }}>{notice || 'Training inventory · Local copies and lot edits last for this session only.'}</div>,
    })}
    {transfer === 'shipment' && <StageWindow id="inventory-shipment" title="Import Shipment — Practice" width={700} onClose={close}
      bodyStyle={{ padding: 10, gap: 8 }} footer={<>
        {pending.length > 0 && <PBButton command="inventory-apply" onClick={() => apply(false)}>Import Shipment</PBButton>}
        {!!rejected.length && <PBButton command="inventory-retry" onClick={() => apply(true)}>Retry Rejected</PBButton>}
        <PBButton command="inventory-close" onClick={close}>Close</PBButton>
      </>}>
      <PBBand>{brand} · Synthetic shipment</PBBand>
      <div>Each key can be accepted once. Two different keys can have the same printed lot number.</div>
      <div style={{ height: 104, display: 'flex' }}>
        <PBDataWindow rows={shipment} columns={[
          { key: 'key', header: 'Lot Key', width: 106, render: row => row.lot.key },
          { key: 'label', header: 'Lot Number', width: 125, render: row => row.lot.lot },
          { key: 'expiry', header: 'Expiry', width: 110, render: row => row.lot.expiry },
          { key: 'status', header: 'Result', width: 135 },
        ]} />
      </div>
      <div role="status">{accepted.length} accepted · {rejected.length} rejected · {duplicates.length} duplicate {duplicates.length === 1 ? 'row' : 'rows'} skipped</div>
      {shipment.map((row, i) => row.status === 'rejected' && <label key={i}>
        {row.lot.key} · {row.error} <PBInput w={100} maxLength={10} data-tutorial-id="host.mois.field.inventory-correction" value={row.lot.expiry}
          onChange={e => setShipment(shipment.map((item, j) => i === j ? { ...item, lot: { ...item.lot, expiry: e.target.value } } : item))} />
      </label>)}
      <div>Accepted lots stay in the training inventory when you close this window. No data leaves the simulator.</div>
    </StageWindow>}
    {(transfer === 'export' || transfer === 'import') && <StageWindow id={'inventory-' + transfer}
      title={(transfer === 'export' ? 'Export' : 'Import') + ' Immunization List — Practice'} width={620} onClose={close}
      bodyStyle={{ padding: 10, gap: 8 }}
      footer={<>
        {transfer === 'export'
          ? <PBButton command="inventory-export-copy" onClick={backup}>Save Copy</PBButton>
          : <PBButton command="inventory-import-replace" disabled={!hasCopy} onClick={replace}>Replace Lots</PBButton>}
        <PBButton command="inventory-cancel" onClick={close}>Cancel</PBButton>
      </>}>
      <PBBand>{brand} · Selected product only</PBBand>
      {transfer === 'export'
        ? <div>Copy the {saved.lots.length} saved lots for this product to memory. This replaces any previous practice copy for this product.</div>
        : !hasCopy ? <div>No saved copy for this product. Use Export Immunization List first.</div>
          : <div>Replace all {saved.lots.length} current lots with these {saved.copy!.lots.length} copied lots? Later edits and shipments for this product will be lost.</div>}
      <div style={{ display: 'flex', height: 125 }}>
        <PBDataWindow rows={transfer === 'export' ? saved.lots : saved.copy?.lots ?? []} columns={[
          { key: 'key', header: 'Lot Key', width: 100 }, { key: 'lot', header: 'Lot Number', width: 137 },
          { key: 'expiry', header: 'Expiry', width: 105 }, { key: 'recallDate', header: 'Recall Date', width: 105 },
        ]} />
      </div>
      <div>This exercise exchanges lot records in memory. It does not write a file or change a patient chart.</div>
    </StageWindow>}
  </>
}
