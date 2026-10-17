import type { MoisRecord } from './charts'
import { createStore } from './sessionStore'

export type DocumentAttachmentBinding = {
  file: string | null
  additionalFiles?: string[]
  otherAttachments: number
  unlinks: number
  replacements: number
  mode: '' | 'move' | 'copy'
}
export const documentAttachmentKey = (chart: string, record: MoisRecord, node = 'documents') => `${chart}:${node}:${record.id_document ?? record.id_order ?? record.id_measure}`
export const cihDocumentAttachments = createStore<{ bindings: Record<string, DocumentAttachmentBinding> }>(() => ({ bindings: {} }))
export const useCihDocumentAttachments = () => cihDocumentAttachments.use()
export function documentAttachmentBinding(chart: string, record: MoisRecord, state = cihDocumentAttachments.get(), node = 'documents'): DocumentAttachmentBinding {
  const file = record.str_link || null
  return state.bindings[documentAttachmentKey(chart, record, node)] ?? { file, otherAttachments: Math.max(0, (Number(record.num_attachments) || 0) - (file ? 1 : 0)), unlinks: 0, replacements: 0, mode: '' }
}
export function unlinkDocumentAttachment(chart: string, record: MoisRecord, node = 'documents') {
  const key = documentAttachmentKey(chart, record, node)
  cihDocumentAttachments.set(state => { const previous = documentAttachmentBinding(chart, record, state, node); return { bindings: { ...state.bindings, [key]: { ...previous, file: null, unlinks: previous.unlinks + 1 } } } })
}
export function replaceDocumentAttachment(chart: string, record: MoisRecord, file: string, move: boolean, node = 'documents') {
  if (!file.trim()) return
  const key = documentAttachmentKey(chart, record, node)
  cihDocumentAttachments.set(state => { const previous = documentAttachmentBinding(chart, record, state, node); return { bindings: { ...state.bindings, [key]: { ...previous, file, replacements: previous.replacements + 1, mode: move ? 'move' : 'copy' } } } })
}
