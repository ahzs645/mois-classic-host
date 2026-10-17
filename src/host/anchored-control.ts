/** Resolve a repeated native control in the foremost window, rather than
 * the chart behind it. IDs are compared as data, never interpolated into CSS. */
export function anchoredControl(root: HTMLElement, id: string): HTMLElement | undefined {
  const layers = [...root.querySelectorAll<HTMLElement>('.pb-modal-layer')]
  const candidates = [...root.querySelectorAll<HTMLElement>('[data-tutorial-id], [data-tutorial-aliases]')]
    .filter((node) => node.getAttribute('data-tutorial-id') === id
      || (node.getAttribute('data-tutorial-aliases') ?? '').split(/\s+/).includes(id))
    .map((node, order) => {
      const layer = node.closest<HTMLElement>('.pb-modal-layer')
      const z = layer ? Number.parseInt(layer.style.zIndex || getComputedStyle(layer).zIndex, 10) || 1 : 0
      return { node, order, z, layerOrder: layer ? layers.indexOf(layer) : -1 }
    })
    // Later sibling windows are in front, but within the same window the
    // primary tab strip precedes a nested strip with the same caption.
    .sort((a, b) => b.z - a.z || b.layerOrder - a.layerOrder || a.order - b.order)
  return candidates[0]?.node
}
