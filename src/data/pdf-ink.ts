export type CihPdfMark={points:string;dx:number;dy:number;colour:string;width:number;author?:string;id?:string;copiedFrom?:string;pastedAt?:{dx:number;dy:number}}
export const PASTE_OFFSET = 20
/** A pasted duplicate starts offset from its source. That alone is not a drag. */
export function hasMovedCopy(marks: readonly CihPdfMark[]) {
 return marks.some(copy => {
  if (!copy.copiedFrom) return false
  const original = marks.find(m => m.id === copy.copiedFrom)
  if (!original || original === copy || original.points !== copy.points || original.author !== copy.author) return false
  const start = copy.pastedAt ?? { dx: original.dx + PASTE_OFFSET, dy: original.dy + PASTE_OFFSET }
  return copy.dx !== start.dx || copy.dy !== start.dy
 })
}
