import { PBRaisedFrom } from './desktop'
import { usePBWindowDriver } from './window-driver'
import type { CSSProperties, ReactNode } from 'react'
import {
  createContext, useCallback, useContext, useMemo, useRef, useState, useSyncExternalStore,
} from 'react'

/* ============================================================================
   pb/mdi — PowerBuilder-style MDI sheet management.

   In PowerBuilder a window like w_encounter is a *class*; `OpenSheet` creates
   an instance of it bound to one record, and several instances can be open at
   once. This models that: a registry of window classes, and a stack of live
   instances each keyed by the record it opened for, so selecting the same
   encounter twice focuses the existing sheet instead of opening a duplicate.

   Instances are draggable by their title bar, come to front on mouse-down,
   and close independently.

   Which sheets exist, where a new one opens and what reopening a record does
   are MOIS's rules and live here. Moving a sheet and the order the sheets
   stack in are the window driver's (pb/window-driver).
   ========================================================================= */

export type PBWindowClass<P = any> = (props: P & { instance: PBInstance }) => ReactNode

export type PBInstance = {
  /** window class name, e.g. 'encounter' */
  kind: string
  /** unique per record — reopening the same key focuses rather than duplicates */
  key: string
  title: string
  props: Record<string, unknown>
  x: number
  y: number
  /** the sheet's z-index: its place in the order the sheets were last focused */
  z: number
  background?: boolean
}

type Ctx = {
  instances: PBInstance[]
  open: (spec: { kind: string; key: string; title: string; props?: Record<string, unknown> }) => void
  close: (key: string) => void
  focus: (key: string) => void
  closeAll: () => void
  background: (key: string) => void
  /** where a drag left a sheet */
  move: (key: string, x: number, y: number) => void
}

const MdiContext = createContext<Ctx | null>(null)

export function useMdi() {
  const ctx = useContext(MdiContext)
  if (!ctx) throw new Error('useMdi must be used inside <PBMdiProvider>')
  return ctx
}

/* new sheets cascade down-right from the frame origin, as MDI children do */
const CASCADE = 24
/* below the frame's title bar (30px) and menu bar (22px) plus its 18px desktop
   inset, so a child's title bar never covers the frame's menus */
const ORIGIN = { x: 140, y: 84 }

/* the back sheet stacks one above the frame's own content, each sheet in
   front of it one more: a sheet's z-index is its place among the open sheets,
   so it stays below the modal layers however often the sheets are focused */
const SHEET_Z = 11

type Sheet = Omit<PBInstance, 'z'>

export function PBMdiProvider({ children }: { children: ReactNode }) {
  const driver = usePBWindowDriver()
  const order = useMemo(() => driver.createOrder(), [driver])
  const stack = useSyncExternalStore(order.subscribe, order.list, order.list)
  const [sheets, setSheets] = useState<Sheet[]>([])
  const live = useRef(sheets)
  live.current = sheets

  const show = (key: string) => (list: Sheet[]) =>
    list.some((i) => i.key === key && i.background) ? list.map((i) => (i.key === key ? { ...i, background: false } : i)) : list

  const focus = useCallback((key: string) => {
    if (!live.current.some((i) => i.key === key)) return
    order.raise(key)
    setSheets(show(key))
  }, [order])

  const open = useCallback<Ctx['open']>((spec) => {
    order.raise(spec.key)
    setSheets((list) => {
      if (list.some((i) => i.key === spec.key)) return show(spec.key)(list)
      const n = list.length
      return [...list, {
        kind: spec.kind,
        key: spec.key,
        title: spec.title,
        props: spec.props ?? {},
        x: ORIGIN.x + (n % 6) * CASCADE,
        y: ORIGIN.y + (n % 6) * CASCADE,
      }]
    })
  }, [order])

  const close = useCallback((key: string) => {
    order.forget(key)
    setSheets((list) => list.filter((i) => i.key !== key))
  }, [order])

  const background = useCallback((key: string) => setSheets(list => list.some(i => i.key === key && !i.background) ? list.map(i => i.key === key ? { ...i, background: true } : i) : list), [])
  const closeAll = useCallback(() => {
    for (const key of [...order.list()]) order.forget(key)
    setSheets([])
  }, [order])
  const move = useCallback((key: string, x: number, y: number) => setSheets((list) => list.map((i) => (i.key === key ? { ...i, x, y } : i))), [])

  const instances = useMemo<PBInstance[]>(
    () => sheets.map((sheet) => ({ ...sheet, z: SHEET_Z + Math.max(0, stack.indexOf(sheet.key)) })),
    [sheets, stack],
  )
  const value = useMemo(
    () => ({ instances, open, close, focus, closeAll, background, move }),
    [instances, open, close, focus, closeAll, background, move],
  )
  return <MdiContext.Provider value={value}>{children}</MdiContext.Provider>
}

/* where a sheet sits: an encounter sheet also keeps inside the frame from
   wherever it stands, so its size follows its place */
function sheetBox(kind: string, x: number, y: number): CSSProperties {
  return {
    left: `${x}px`,
    top: `${y}px`,
    ...(kind === 'encounter' ? {
      width: `min(940px, calc(100% - ${x + 8}px))`,
      height: `min(870px, calc(100% - ${y + 8}px))`,
    } : {}),
  }
}

/* --- PBMdiHost — renders every live sheet ------------------------------- */
export function PBMdiHost({ classes }: { classes: Record<string, PBWindowClass> }) {
  const { instances, close, focus, move } = useMdi()
  const driver = usePBWindowDriver()

  return (
    <>
      {instances.map((inst) => {
        const Klass = classes[inst.kind]
        if (!Klass) return null
        return (
          <div
            key={inst.key}
            className="pb-mdi__sheet"
            style={{ ...sheetBox(inst.kind, inst.x, inst.y), zIndex: inst.z, ...(inst.background ? {display: 'none'} : {}) }}
            onMouseDown={() => focus(inst.key)}
            onPointerDownCapture={(e) => {
              if (e.button !== 0) return
              const bar = (e.target as HTMLElement).closest('.pb-titlebar')
              const btn = (e.target as HTMLElement).closest('.pb-titlebar__btn')
              if (!bar || btn) return
              const sheet = e.currentTarget
              /* a sheet stays below and right of the frame's origin; the frame
                 scrolls to one dragged past its other edges, as MDI does */
              driver.beginMove(e, {
                rect: { x: inst.x, y: inst.y, width: sheet.offsetWidth, height: sheet.offsetHeight },
                keep: { area: { left: 0, top: 0, right: Infinity, bottom: Infinity }, overhangLeft: false },
                place: (box) => Object.assign(sheet.style, sheetBox(inst.kind, box.x, box.y)),
                commit: (box) => move(inst.key, box.x, box.y),
              })
            }}
          >
            <PBRaisedFrom.Provider value={inst.z}>
            <Klass
              {...inst.props}
              instance={inst}
              onClose={() => close(inst.key)}
            />
            </PBRaisedFrom.Provider>
          </div>
        )
      })}
    </>
  )
}
