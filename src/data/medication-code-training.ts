/**
 * These are fictional training identifiers in their own namespace. The 2022
 * archive establishes the shape (product → drug → members and unordered
 * pairs), not these relationships. Nothing here supplies CDIC or DIN codes,
 * dose/interaction advice, chart records, or a current vendor catalogue.
 */
export const MEDICATION_TRAINING_SOURCE = 'TRAINING CODES'

const members = {
  'DR-01': ['IN-A'],
  'DR-02': ['IN-B'],
  'DR-03': ['IN-C'],
  'DR-04': ['IN-A', 'IN-B'],
  'DR-05': ['IN-A', 'IN-C'],
} as const

type Drug = keyof typeof members
type Ingredient = typeof members[Drug][number]
type Product = { code: string; label: string; drug: Drug; retired?: boolean }

// Products can share a label, a drug or one component of a combination.
// Product code equality is exact and keeps leading zeros.
const products: Product[] = [
  { code: 'SIM-0001', label: 'Example One', drug: 'DR-01' },
  { code: 'SIM-0002', label: 'Example One', drug: 'DR-02' },
  { code: 'SIM-0003', label: 'Example Three', drug: 'DR-03' },
  { code: 'SIM-0004', label: 'Example Duo', drug: 'DR-04' },
  { code: 'SIM-0005', label: 'Example Duo Plus', drug: 'DR-05' },
  { code: 'SIM-0006', label: 'Example Alternate', drug: 'DR-01' },
  { code: 'SIM-0007', label: 'Old Example', drug: 'DR-03', retired: true },
]

export function trainingProduct(code: string) {
  const product = products.find(p => p.code === code)
  if (!product) return { code, label: 'Unknown product', status: 'Unknown', drug: '', ingredients: [] } as const
  return {
    code, label: product.label, drug: product.drug, ingredients: members[product.drug],
    status: product.retired ? 'Retired' : 'Active',
  } as const
}

export const trainingProductRows = [...products.map(p => p.code), 'SIM-0999'].map(trainingProduct)

// Only this fictional pair has a sample record. There is no significance
// assigned to an absent pair, a shared ingredient, or the order of selection.
const samplePairs: readonly [Ingredient, Ingredient][] = [['IN-B', 'IN-C']]

export function compareTrainingProducts(left: string, right: string) {
  const first = trainingProduct(left)
  const second = trainingProduct(right)
  if (first.status !== 'Active' || second.status !== 'Active') return { status: 'unavailable' } as const
  if (left === right) return { status: 'same-product' } as const

  const a = new Set<Ingredient>(first.ingredients)
  const b = new Set<Ingredient>(second.ingredients)
  const shared = [...a].filter(member => b.has(member))
  const matches = samplePairs.filter(([x, y]) => (a.has(x) && b.has(y)) || (a.has(y) && b.has(x)))
  const pairs = new Set<string>()
  for (const x of a) for (const y of b) {
    if (x !== y) pairs.add([x, y].sort().join('/'))
  }
  return { status: 'compared', shared, matches, candidates: pairs.size } as const
}
