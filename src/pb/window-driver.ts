import { createContext, useContext } from 'react'

/* ============================================================================
   pb/window-driver — what moves, sizes and stacks the windows.

   MOIS decides which windows exist and what their rules are: the frame and its
   minimum size, the sheets and where a new one cascades from, a dialog rising
   over the frame that owns it. How a pointer drag becomes a box, and which
   window is in front, is mechanics every desktop emulator needs alike — so the
   kit asks a driver for them instead of owning three copies.

   The built-in driver below is all the standalone host needs. A page that
   shows MOIS beside other emulators passes its own (PBWindowDriverProvider),
   so every emulator on it moves, sizes and stacks its windows the same way;
   Webforms passes the one its other hosts use. The shapes here are that
   layer's own, so its functions fit without an adapter.

   A gesture renders nothing: `place` writes the box to the window's element
   once per animation frame, and `commit` hands over the final box once, on
   release, for the state that owns it.
   ========================================================================= */

export interface PBBox { x: number; y: number; width: number; height: number }
export interface PBArea { left: number; top: number; right: number; bottom: number }
/** The eight places a window frame can be dragged from. */
export type PBResizeEdge = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'

interface PBGesture {
  /** the window's box at the press */
  rect: PBBox
  /** per animation frame: write the box to the element */
  place: (box: PBBox) => void
  /** once, on release, when the box changed */
  commit?: (box: PBBox) => void
}
export interface PBMoveGesture extends PBGesture {
  /** how much of the window stays inside `area`: `keepX` of its width
      sideways (all of it when omitted), its top `keepTop` at the bottom (all
      of it when omitted), and never above the area. `overhangLeft: false`
      keeps the left edge inside as well. */
  keep?: { area: PBArea; keepX?: number; keepTop?: number; overhangLeft?: boolean }
}
export interface PBResizeGesture extends PBGesture {
  limits?: { minWidth?: number; minHeight?: number; maxWidth?: number; maxHeight?: number }
  /** where the dragged edges stop */
  area?: Partial<PBArea>
}
/** One back-to-front order of window ids; the front one is last. */
export interface PBWindowOrder {
  raise: (id: string) => void
  forget: (id: string) => void
  /** the same array until the order changes */
  list: () => readonly string[]
  subscribe: (listener: () => void) => () => void
}
export interface PBWindowDriver {
  beginMove: (start: { clientX: number; clientY: number }, gesture: PBMoveGesture) => void
  beginResize: (start: { clientX: number; clientY: number }, edge: PBResizeEdge, gesture: PBResizeGesture) => void
  createOrder: () => PBWindowOrder
}

/* --- the built-in driver --------------------------------------------------- */

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), Math.max(lo, hi))

function moved(start: PBBox, dx: number, dy: number, keep: PBMoveGesture['keep']): PBBox {
  let x = start.x + dx
  let y = start.y + dy
  if (keep) {
    const across = keep.keepX === undefined ? start.width : Math.min(keep.keepX, start.width)
    const down = keep.keepTop === undefined ? start.height : Math.min(keep.keepTop, start.height)
    x = clamp(x, keep.overhangLeft === false ? keep.area.left : keep.area.left - start.width + across, keep.area.right - across)
    y = clamp(y, keep.area.top, keep.area.bottom - down)
  }
  return { ...start, x, y }
}

/* One axis of a resize. The edge that is not dragged stays where it was, so a
   window at its minimum size is not pushed along by its left or top edge. */
function sizedAxis(
  origin: number, extent: number, way: -1 | 0 | 1, travel: number,
  low: number, high: number, from: number | undefined, to: number | undefined,
) {
  if (!way) return { origin, extent }
  const room = way < 0 ? (from === undefined ? Infinity : origin + extent - from) : (to === undefined ? Infinity : to - origin)
  const size = clamp(extent + way * travel, low, Math.min(high, Math.max(low, room)))
  return { origin: way < 0 ? origin + extent - size : origin, extent: size }
}

function sized(start: PBBox, edge: PBResizeEdge, dx: number, dy: number, gesture: PBResizeGesture): PBBox {
  const { limits = {}, area } = gesture
  const wayX = edge.includes('w') ? -1 : edge.includes('e') ? 1 : 0
  const wayY = edge.includes('n') ? -1 : edge.includes('s') ? 1 : 0
  const across = sizedAxis(start.x, start.width, wayX, dx, limits.minWidth ?? 0, limits.maxWidth ?? Infinity, area?.left, area?.right)
  const down = sizedAxis(start.y, start.height, wayY, dy, limits.minHeight ?? 0, limits.maxHeight ?? Infinity, area?.top, area?.bottom)
  return { x: across.origin, y: down.origin, width: across.extent, height: down.extent }
}

const EDGE_CURSOR: Record<PBResizeEdge, string> = {
  n: 'ns-resize', s: 'ns-resize', e: 'ew-resize', w: 'ew-resize',
  nw: 'nwse-resize', se: 'nwse-resize', ne: 'nesw-resize', sw: 'nesw-resize',
}

/* Follows the pointer until release: one box per animation frame (the last
   position wins; the release applies a pending one first), and a cover over
   the page once the pointer has really moved, so nothing under it — a frame,
   another window — takes the gesture. */
function follow(start: { clientX: number; clientY: number }, gesture: PBGesture, next: (dx: number, dy: number) => PBBox, cursor?: string) {
  const origin = { x: start.clientX, y: start.clientY }
  let pending: PointerEvent | null = null
  let frame = 0
  let cover: HTMLElement | null = null
  let last: PBBox | null = null
  const flush = () => {
    frame = 0
    const event = pending
    pending = null
    if (!event) return
    last = next(event.clientX - origin.x, event.clientY - origin.y)
    gesture.place(last)
  }
  const move = (event: PointerEvent) => {
    if (!cover && (Math.abs(event.clientX - origin.x) > 2 || Math.abs(event.clientY - origin.y) > 2)) {
      cover = document.createElement('div')
      cover.setAttribute('data-pb-gesture-cover', '')
      Object.assign(cover.style, { position: 'fixed', inset: '0', zIndex: '2147483647', touchAction: 'none', userSelect: 'none' })
      if (cursor) cover.style.cursor = cursor
      document.body.append(cover)
    }
    pending = event
    if (!frame) frame = typeof requestAnimationFrame === 'function' ? requestAnimationFrame(flush) : 0
    if (!frame) flush()
  }
  const end = () => {
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', end)
    window.removeEventListener('pointercancel', end)
    if (frame && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(frame)
    flush()
    cover?.remove()
    const { rect } = gesture
    if (last && (last.x !== rect.x || last.y !== rect.y || last.width !== rect.width || last.height !== rect.height)) gesture.commit?.(last)
  }
  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', end)
  window.addEventListener('pointercancel', end)
}

function createOrder(): PBWindowOrder {
  let order: readonly string[] = []
  const listeners = new Set<() => void>()
  const set = (next: readonly string[]) => {
    order = next
    for (const listener of [...listeners]) listener()
  }
  return {
    raise: (id) => { if (order[order.length - 1] !== id) set([...order.filter((other) => other !== id), id]) },
    forget: (id) => { if (order.includes(id)) set(order.filter((other) => other !== id)) },
    list: () => order,
    subscribe: (listener) => { listeners.add(listener); return () => { listeners.delete(listener) } },
  }
}

export const builtInWindowDriver: PBWindowDriver = {
  beginMove: (start, gesture) => follow(start, gesture, (dx, dy) => moved(gesture.rect, dx, dy, gesture.keep)),
  beginResize: (start, edge, gesture) => follow(start, gesture, (dx, dy) => sized(gesture.rect, edge, dx, dy, gesture), EDGE_CURSOR[edge]),
  createOrder,
}

const PBWindowDriverContext = createContext<PBWindowDriver>(builtInWindowDriver)
/** Give every MOIS window under it another driver than the built-in one. */
export const PBWindowDriverProvider = PBWindowDriverContext.Provider
export const usePBWindowDriver = () => useContext(PBWindowDriverContext)
