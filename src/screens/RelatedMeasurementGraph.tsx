import { useState } from 'react'
import type { MoisRecord } from '../data/charts/types'
import { conceptMatches, useConcepts, type ConceptEntry } from '../data/concepts'
import { PBButton } from '../pb'
import { graphForCode, MeasurementGraphWindow } from './MeasurementGraphWindow'

/* moisdb_train.bak, 2025-05-02, mois.tdt_concept_graph (TOC 15016).
   All six defaults were off. Only group membership comes from the backup.
   The switcher is a training aid. Never pool different codes or apply the
   source graph's units, reference lines or zoom to its neighbour. */
const groups = [
  { name: 'HDL / LDL', members: ['HDL', 'LDL'] },
  { name: 'AST / ALT', members: ['ASPARTATE AMINOTRANSFERASE', 'ALANINE AMINOTRANSFERASE'] },
  { name: 'GFR / CR', members: ['GFR', 'SERUM CREATININE'] },
]

type Plot = NonNullable<ReturnType<typeof graphForCode>>

export function relatedMeasurements(records: MoisRecord[], code: string, concepts: ConceptEntry[]) {
  // Respect the active concept list. Do not infer a link from a similar label.
  function memberFor(value: string) {
    const matches = concepts.filter(c => c.group === 'MEASURE' && groups.some(g => g.members.includes(c.concept))
      && conceptMatches(c, { code: value, codeSystem: 'MOIS' }))
    return matches.length === 1 ? matches[0].concept : undefined
  }
  const current = memberFor(code)
  const group = current && groups.find(g => g.members.includes(current))
  if (!group) return
  const others: { code: string; graph: Plot }[] = []
  for (const candidate of new Set(records.map(r => r.str_code))) {
    if (!candidate || candidate === code) continue
    const member = memberFor(candidate)
    if (!member || member === current || !group.members.includes(member)) continue
    const graph = graphForCode(records, candidate)
    if (graph) others.push({ code: candidate, graph })
  }
  return others.length ? { name: group.name, others } : undefined
}

export function RelatedMeasurementGraph({ records, code, graph, onClose }: {
  records: MoisRecord[]; code: string; graph: Plot; onClose: () => void
}) {
  const concepts = useConcepts()
  const [selected, select] = useState(code)
  const group = relatedMeasurements(records, code, concepts)
  const options = [{ code, graph }, ...(group?.others ?? [])]
  const active = options.find(o => o.code === selected) ?? options[0]
  return (
    <MeasurementGraphWindow key={active.code} {...active.graph} onClose={onClose}
      navigation={group && (
        <div className="pb-row" role="group" aria-label="Related measurements"
          style={{ gap: 6, padding: '3px 6px', overflowX: 'auto', flex: 'none', whiteSpace: 'nowrap' }}>
          <b>{group.name}</b>
          {options.map(o => (
            <PBButton key={o.code} aria-pressed={o === active} disabled={o === active} onClick={() => select(o.code)}>
              {o.graph.test === o.code ? o.code : `${o.graph.test} (${o.code})`}
            </PBButton>
          ))}
          {active.graph.units && <span>{active.graph.units}</span>}
        </div>
      )} />
  )
}
