import { anchoredControl } from './anchored-control'

/** Watch uses a fictional mark, while recorded events retain only its point count. */
export async function drawTrainingStroke(root: HTMLElement, field: string, points: unknown): Promise<number> {
  if (!Array.isArray(points) || points.length < 2 || points.length > 32
    || !points.every(point => Array.isArray(point) && point.length === 2 && point.every(value => typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 1))) {
    throw new Error('A training stroke needs 2–32 normalized points between 0 and 1.')
  }
  const target = anchoredControl(root, `host.mois.field.${field}`)
  if (!(target instanceof SVGElement)) throw new Error('The training ink surface is not on screen.')
  const rect = target.getBoundingClientRect()
  const send = (type: string, point: number[]) => target.dispatchEvent(new PointerEvent(type, {
    pointerId: 1, pointerType: 'pen', isPrimary: true, button: 0, buttons: type === 'pointerup' ? 0 : 1,
    clientX: rect.left + point[0] * (rect.width || 340), clientY: rect.top + point[1] * (rect.height || 120),
    bubbles: true, cancelable: true,
  }))
  send('pointerdown', points[0])
  for (const point of points.slice(1)) {
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()))
    send('pointermove', point)
  }
  send('pointerup', points[points.length - 1])
  return points.length
}
