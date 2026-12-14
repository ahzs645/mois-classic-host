import { useState } from 'react'
import { compareTrainingProducts, trainingProductRows } from '../data/medication-code-training'
import { useScreenReport } from '../host/screen-state'
import { PBBand, PBButton, PBDataWindow, PBSelect } from '../pb'

const options = trainingProductRows.map(row => ({ value: row.code, label: row.code + '  ' + row.label }))

/** A lookup exercise only. It deliberately has no callback to pick a drug. */
export function TrainingMedicationReview({ back, close }: { back: () => void; close: () => void }) {
  const [first, setFirst] = useState('SIM-0004')
  const [second, setSecond] = useState('SIM-0003')
  const [compared, setCompared] = useState(false)
  const review = compared ? compareTrainingProducts(first, second) : null
  useScreenReport({
    trainingProductReview: review?.status ?? 'ready',
    trainingSharedIngredients: review?.status === 'compared' ? review.shared.length : 0,
    trainingSamplePairs: review?.status === 'compared' ? review.matches.length : 0,
  })

  return (
    <div style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto' }}>
      <PBBand>Medication identity · Training codes</PBBand>
      <div style={{ padding: 8, background: '#fff6d8', color: '#382b0b' }}>
        <b>Fictional examples only.</b> The codes stay in this exercise. They cannot be prescribed or used for clinical checks.
      </div>
      <PBDataWindow
        rows={trainingProductRows}
        columns={[
          { key: 'code', header: 'Product code', width: 120 },
          { key: 'label', header: 'Product label', width: 215 },
          { key: 'status', header: 'Status', width: 100 },
          { key: 'drug', header: 'Drug ID', width: 100, render: row => row.drug || 'Unknown' },
          { key: 'ingredients', header: 'Ingredient IDs', render: row => row.ingredients.join(' + ') || 'Unknown' },
        ]}
        rowFill={row => row.code === first || row.code === second ? '#fff5b7' : undefined}
        current={-1} gutter={false} style={{ height: 208, flex: 'none' }}
      />
      <PBBand>Compare two records</PBBand>
      <div className="pb-row" style={{ flexWrap: 'wrap', gap: 8, padding: 8 }}>
        <span>First</span>
        <PBSelect w={235} aria-label="First training product" data-tutorial-id="host.mois.field.training-product-first"
          value={first} options={options} onChange={e => { setFirst(e.target.value); setCompared(false) }} />
        <span>Second</span>
        <PBSelect w={235} aria-label="Second training product" data-tutorial-id="host.mois.field.training-product-second"
          value={second} options={options} onChange={e => { setSecond(e.target.value); setCompared(false) }} />
        <PBButton command="training-product-compare" onClick={() => setCompared(true)}>Compare</PBButton>
      </div>
      <div role="status" style={{ padding: 10, lineHeight: 1.5, background: '#fff', border: '1px solid var(--pb-border)' }}>
        {!review && 'Choose Compare to check all members of both products. The yellow rows show your selections.'}
        {review?.status === 'same-product' && 'Both selections refer to the same product. Choose another code.'}
        {review?.status === 'unavailable' && 'Comparison unavailable. Retired products are shown for history only. Unknown codes have no verified ingredients.'}
        {review?.status === 'compared' && <>
          <div><b>Shared ingredients</b> — {review.shared.join(', ') || 'None'}</div>
          <div><b>Example pair coverage</b> — {review.candidates
            ? `${review.matches.length} of ${review.candidates} distinct ingredient ${review.candidates === 1 ? 'pair' : 'pairs'}.`
            : 'Both products contain the same single ingredient. There are no distinct pairs.'}</div>
          {review.matches.map(([x, y]) => <div key={x + y}>The sample includes {x} with {y} in either order.</div>)}
          {review.matches.length < review.candidates && <div>Pairs without example records remain unassessed.</div>}
        </>}
      </div>
      <p>Try SIM-0004 with SIM-0005 to find their shared ingredient. Then compare SIM-0001 and SIM-0002, which have the same label.</p>
      <div className="pb-row" style={{ gap: 8 }}>
        <PBButton wide onClick={back}>Return to drug list</PBButton>
        <PBButton onClick={close}>Close</PBButton>
      </div>
    </div>
  )
}
