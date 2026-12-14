import { useRef, type ReactNode } from 'react'
import { schedulerStore } from '../../data/schedulerStore'
import { usePBInstrumentation } from '../../pb'

type Props = {
  column: string
  label: ReactNode
  width: number
  active: boolean
  editable: boolean
  select: () => void
  dragging: { current: string | null }
  preview: (width: number | null) => void
  move: (from: string, before: string) => void
  previous?: string
}

/** The label reorders the column. Its right border changes the width. */
export function DaybookColumn({ column, label, width, active, editable, select, move, previous, dragging, preview }: Props) {
  const host = usePBInstrumentation()
  const drag = useRef<{ start: number; width: number; scale: number } | null>(null)
  const resize = (next: number) => {
    const pixels = Math.max(20, Math.min(500, Math.round(next)))
    if (!editable || !Number.isFinite(pixels)) return
    schedulerStore.resizeColumn(column, pixels)
    host?.report('daybookColumn', { column, change: 'resize', width: pixels })
  }
  const heading = 'host.mois.field.daybook-heading-' + column
  if (!editable) return <span data-tutorial-id={heading} style={{ display: 'block' }}>{label}</span>
  return (
    <span style={{ display: 'block', position: 'relative', margin: '0 -3px' }}>
      <span
        data-tutorial-id={heading}
        data-daybook-column={column}
        tabIndex={0}
        draggable
        title="Drag onto another heading to move before it. Alt+Left moves one place left."
        onClick={select}
        onKeyDown={e => {
          if (e.altKey && e.key === 'ArrowLeft' && previous) {
            e.preventDefault()
            e.stopPropagation()
            move(column, previous)
          }
        }}
        onDragStart={e => {
          if (drag.current) { e.preventDefault(); return }
          dragging.current = column
          select()
        }}
        onDragEnd={() => { dragging.current = null }}
        onDragOver={e => e.preventDefault()}
        onDrop={e => {
          e.preventDefault()
          if (dragging.current) move(dragging.current, column)
          dragging.current = null
        }}
        style={{
          display: 'block', padding: '0 3px', cursor: 'move', overflow: 'hidden',
          ...(active ? { background: '#000', color: '#fff' } : {}),
        }}
      >{label}</span>
      <span
        role="separator" aria-orientation="vertical" aria-label={'Resize ' + String(label)}
        aria-valuemin={20} aria-valuemax={500} aria-valuenow={width}
        tabIndex={0} data-tutorial-id={'host.mois.field.daybook-resize-' + column}
        title="Drag the border or use the left and right arrows to resize"
        style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: 7, cursor: 'col-resize', touchAction: 'none', borderRight: '1px solid #577796' }}
        onPointerDown={e => {
          if (e.button !== 0) return
          // Keep the drag on the border. A native heading drag cancels pointer capture.
          e.preventDefault()
          e.stopPropagation()
          e.currentTarget.focus({ preventScroll: true })
          const th = e.currentTarget.closest('th')!
          drag.current = { start: e.clientX, width, scale: th.offsetWidth / (th.getBoundingClientRect().width || 1) || 1 }
          e.currentTarget.setPointerCapture(e.pointerId)
          select()
        }}
        onPointerMove={e => {
          const d = drag.current
          if (d) preview(Math.max(20, Math.min(500, Math.round(d.width + (e.clientX - d.start) * d.scale))))
        }}
        onLostPointerCapture={() => { drag.current = null; preview(null) }}
        onPointerUp={e => {
          const d = drag.current
          drag.current = null
          preview(null)
          if (d && e.clientX !== d.start) resize(d.width + (e.clientX - d.start) * d.scale)
        }}
        onKeyDown={e => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
          e.preventDefault()
          e.stopPropagation()
          resize(width + (e.key === 'ArrowRight' ? 40 : -40))
        }}
      />
    </span>
  )
}
